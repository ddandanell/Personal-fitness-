type EnquiryRecord = {
  kind: 'contact' | 'quote' | 'partner' | 'schedule'
  name: string
  email: string
  phone: string
  company: string
  message: string
  page: string
}

function labeled(message: string, labels: string[]): string {
  const lines = message.split('\n')
  for (const label of labels) {
    const prefix = label.toLowerCase() + ':'
    for (const line of lines) {
      const trimmed = line.trim()
      if (trimmed.toLowerCase().startsWith(prefix)) {
        return trimmed.slice(trimmed.indexOf(':') + 1).replace(/\s+/g, ' ').trim()
      }
    }
  }
  return ''
}

function compact(row: Record<string, string>): Record<string, string> {
  const out: Record<string, string> = {}
  for (const [key, value] of Object.entries(row)) {
    const text = value.trim()
    if (text) out[key] = text
  }
  return out
}

export function payloadForEnquiry(enquiry: EnquiryRecord): { table: 'inquiries' | 'partner_signups'; row: Record<string, string> } {
  if (enquiry.kind === 'partner') {
    return {
      table: 'partner_signups',
      row: compact({
        company: enquiry.company,
        contact: enquiry.name,
        email: enquiry.email,
        whatsapp: enquiry.phone || labeled(enquiry.message, ['WhatsApp', 'Whatsapp']),
        message: enquiry.message,
      }),
    }
  }
  const areaContext = labeled(enquiry.message, ['Area / venue context', 'Area', 'Areas', 'Lokasi'])
  const city = labeled(enquiry.message, ['City'])
  const area = areaContext || city
  return {
    table: 'inquiries',
    row: compact({
      name: enquiry.name,
      email: enquiry.email,
      whatsapp: enquiry.phone || labeled(enquiry.message, ['WhatsApp', 'Whatsapp']),
      villa_or_hotel: enquiry.company,
      area,
      service: labeled(enquiry.message, ['Service']),
      preferred_date: labeled(enquiry.message, ['Preferred date / time', 'Preferred date', 'Start date']),
      message: enquiry.message,
      source_page: enquiry.page,
    }),
  }
}

