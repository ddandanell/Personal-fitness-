import { randomUUID } from 'node:crypto'
import { put } from '@vercel/blob'
import { payloadForEnquiry } from './enquiryRecord.js'

type EnquiryRecord = Parameters<typeof payloadForEnquiry>[0]
type StoreEnv = NodeJS.ProcessEnv

export async function storeEnquiry(
  env: StoreEnv,
  enquiry: EnquiryRecord,
  upload: typeof put = put,
): Promise<{ stored: boolean }> {
  const storeId = env.BLOB_STORE_ID?.trim()
  const token = env.BLOB_READ_WRITE_TOKEN?.trim()
  if (!storeId && !token) return { stored: false }

  const createdAt = new Date().toISOString()
  const id = randomUUID()
  const { table, row } = payloadForEnquiry(enquiry)
  try {
    await upload(`enquiries/${createdAt.slice(0, 10)}/${id}.json`, JSON.stringify({
      version: 1,
      id,
      createdAt,
      ...enquiry,
      table,
      row,
    }), {
      access: 'private',
      contentType: 'application/json',
      addRandomSuffix: false,
      allowOverwrite: false,
      // Let the SDK manage and refresh OIDC credentials on Vercel. A static
      // token is only selected explicitly when no store ID is configured.
      ...(storeId ? { storeId } : { token }),
      abortSignal: AbortSignal.timeout(8000),
    })
    return { stored: true }
  } catch {
    // SDK errors may contain credentials or visitor details. Do not log them.
    console.error('enquiry blob store failed')
    return { stored: false }
  }
}
