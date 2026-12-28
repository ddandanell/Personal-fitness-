import { payloadForEnquiry } from './supabaseStore.js'

type EnquiryRecord = Parameters<typeof payloadForEnquiry>[0]
type StoreEnv = NodeJS.ProcessEnv

export const INQUIRY_COLUMNS = ['timestamp', 'kind', 'name', 'email', 'whatsapp', 'villa_or_hotel', 'area', 'service', 'preferred_date', 'message', 'source_page'] as const
export const PARTNER_COLUMNS = ['timestamp', 'company', 'contact', 'email', 'whatsapp', 'message', 'source_page'] as const

// Asia/Makassar is UTC+8 all year (no daylight saving).
export function makassarTimestamp(date = new Date()): string {
  return new Date(date.getTime() + 8 * 60 * 60 * 1000).toISOString().replace(/\.\d{3}Z$/, '+08:00')
}

// Keep visitor text from being evaluated as a spreadsheet formula.
export function safeCell(value: string): string {
  return /^[=+\-@\t\r]/.test(value) ? "'" + value : value
}

export function sheetRowForEnquiry(enquiry: EnquiryRecord, now = new Date()): { table: 'inquiries' | 'partner_signups'; row: Record<string, string> } {
  const { table, row } = payloadForEnquiry(enquiry)
  const columns: readonly string[] = table === 'partner_signups' ? PARTNER_COLUMNS : INQUIRY_COLUMNS
  const merged: Record<string, string> = {
    ...row,
    timestamp: makassarTimestamp(now),
    source_page: row.source_page || enquiry.page,
  }
  if (table === 'inquiries') merged.kind = enquiry.kind
  const out: Record<string, string> = {}
  for (const column of columns) out[column] = safeCell((merged[column] || '').trim())
  return { table, row: out }
}

export function sheetsWebhook(env: StoreEnv): { url: string; secret: string } | null {
  const url = (env.ENQUIRY_SHEET_WEBHOOK_URL || '').trim()
  const secret = (env.ENQUIRY_SHEET_SECRET || '').trim()
  if (!/^https:\/\/script\.google\.com\//.test(url) || !secret) return null
  return { url, secret }
}

export async function storeEnquiryInSheet(env: StoreEnv, enquiry: EnquiryRecord): Promise<{ stored: boolean; status?: number }> {
  const webhook = sheetsWebhook(env)
  if (!webhook) return { stored: false }
  const { table, row } = sheetRowForEnquiry(enquiry)
  try {
    const response = await fetch(webhook.url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ secret: webhook.secret, table, row }),
      redirect: 'follow',
      signal: AbortSignal.timeout(15000),
    })
    const text = await response.text().catch(() => '')
    // Apps Script answers a rejected or signed-out request with an HTML page, sometimes with status 200.
    // Only a JSON body with ok === true counts as saved.
    let ok = false
    try {
      const payload = JSON.parse(text) as { ok?: unknown }
      ok = Boolean(payload) && typeof payload === 'object' && payload.ok === true
    } catch { ok = false }
    if (!response.ok || !ok) {
      console.error('enquiry sheet store failed', table, response.status)
      return { stored: false, status: response.status }
    }
    return { stored: true, status: response.status }
  } catch (error) {
    const name = error instanceof Error ? error.name : 'fetch'
    console.error('enquiry sheet store failed', table, name)
    return { stored: false }
  }
}
