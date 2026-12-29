import assert from 'node:assert/strict'
import fs from 'node:fs/promises'
import net from 'node:net'
import path from 'node:path'
import { createServer } from 'vite'

const root = process.cwd()
const company = await fs.readFile(new URL('../src/data/company.ts', import.meta.url), 'utf8')
const email = company.match(/COMPANY_EMAIL = '([^']+)'/)?.[1]
assert.equal(email, 'hello@personalfitness.id')

const skipDirs = new Set(['node_modules', 'dist', '.git'])
const emailRe = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g
const textFile = (name) => /\.(ts|tsx|js|mjs|jsx|json|md|txt|html|css|yml|yaml|example)$/.test(name) || name === '.env.example'

async function walk(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true })
  for (const entry of entries) {
    if (skipDirs.has(entry.name) || entry.name === 'package-lock.json' || entry.name === 'check-enquiry.mjs') continue
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) await walk(full)
    else if (textFile(entry.name)) {
      const text = await fs.readFile(full, 'utf8')
      for (const found of text.match(emailRe) || []) {
        assert.equal(found.toLowerCase(), email, full + ' uses ' + found)
      }
    }
  }
}
await walk(root)

const vite = await createServer({
  server: { middlewareMode: true },
  appType: 'custom',
  logLevel: 'error',
  optimizeDeps: { noDiscovery: true },
})
try {
  const enquiry = await vite.ssrLoadModule('/src/server/enquiry.ts')
  const smtp = await vite.ssrLoadModule('/src/server/smtp.ts')
  const valid = {
    kind: 'quote',
    name: 'Ada',
    email: 'ada@example.com',
    phone: '',
    company: '',
    message: 'Private Strength Training in Canggu tomorrow morning for one person.',
    page: '/contact',
  }

  enquiry.resetEnquiryLimits()
  const missing = await enquiry.handleEnquiry({}, { env: {}, ip: '203.0.113.10' })
  assert.equal(missing.status, 400)
  assert.equal(missing.body.code, 'invalid_kind')

  let sent = null
  const honeypot = await enquiry.handleEnquiry({ ...valid, website: 'https://spam.test' }, {
    env: {},
    ip: '203.0.113.11',
    send: async () => { sent = true },
  })
  assert.equal(honeypot.status, 200)
  assert.equal(honeypot.body.ok, true)
  assert.equal(sent, null)

  const delivered = await enquiry.handleEnquiry(valid, {
    env: { RESEND_API_KEY: 're_test_secret' },
    ip: '203.0.113.12',
    origin: 'https://www.personalfitness.id',
    send: async (mail) => { sent = mail },
  })
  assert.equal(delivered.status, 200)
  assert.equal(sent.replyTo, 'ada@example.com')
  assert.equal(sent.to, email)
  assert.equal(sent.from.includes(email), true)
  assert.equal(JSON.stringify(sent).includes('re_test_secret'), false)

  const unconfigured = await enquiry.handleEnquiry(valid, { env: {}, ip: '203.0.113.13', origin: 'https://www.personalfitness.id' })
  assert.equal(unconfigured.status, 503)
  assert.equal(unconfigured.body.code, 'unavailable')
  assert.equal(unconfigured.body.error.includes(email), true)

  const injected = await enquiry.handleEnquiry({ ...valid, email: 'ada@example.com\nBcc: bad@evil.test' }, {
    env: { RESEND_API_KEY: 'x' },
    ip: '203.0.113.14',
    send: async () => { throw new Error('should not send') },
  })
  assert.equal(injected.status, 400)

  const partnerPhone = await enquiry.handleEnquiry({
    kind: 'partner',
    name: 'Sari',
    email: 'sari@example.com',
    phone: '+62 812-3456-7890',
    message: 'Hi PersonalFitness.id, I manage villas in Canggu.\nWhatsApp: +62 812-3456-7890\nCompany: Sari Villas',
    page: '/villa-hotel-partners',
  }, {
    env: {},
    ip: '203.0.113.60',
    origin: 'https://personalfitness-git-example.vercel.app',
    send: async () => {},
  })
  assert.equal(partnerPhone.status, 200)
  const card = await enquiry.handleEnquiry({
    ...valid,
    message: 'Please use card 4111 1111 1111 1111 for the session tomorrow morning.',
  }, { env: {}, ip: '203.0.113.61', origin: 'https://www.personalfitness.id' })
  assert.equal(card.status, 400)
  assert.equal(card.body.code, 'invalid')
  const preview = await enquiry.handleEnquiry(valid, { env: {}, ip: '203.0.113.62', origin: 'https://personalfitness-preview.vercel.app' })
  assert.equal(preview.status, 503)

  const cross = await enquiry.handleEnquiry(valid, {
    env: {},
    ip: '203.0.113.15',
    origin: 'https://evil.example',
    send: async () => { throw new Error('should not send') },
  })
  assert.equal(cross.status, 403)
  assert.equal(cross.body.error.includes(email), true)

  const failed = await enquiry.handleEnquiry(valid, {
    env: { RESEND_API_KEY: 're_secret_value' },
    ip: '203.0.113.16',
    send: async () => { throw new Error('resend') },
  })
  assert.equal(failed.status, 502)
  assert.equal(failed.body.error.includes(email), true)
  assert.equal(JSON.stringify(failed.body).includes('re_secret_value'), false)

  enquiry.resetEnquiryLimits()
  const stored = []
  const storedOk = await enquiry.handleEnquiry(valid, {
    env: { RESEND_API_KEY: 'x' },
    ip: '203.0.113.70',
    origin: 'https://www.personalfitness.id',
    send: async () => {},
    store: async (row) => { stored.push(row) },
  })
  assert.equal(storedOk.status, 200)
  assert.equal(stored.length, 1)
  assert.equal(stored[0].kind, 'quote')

  const storeFailed = await enquiry.handleEnquiry(valid, {
    env: { RESEND_API_KEY: 'x' },
    ip: '203.0.113.71',
    origin: 'https://www.personalfitness.id',
    send: async () => {},
    store: async () => { throw new Error('blob') },
  })
  assert.equal(storeFailed.status, 200)

  const phoneOnly = await enquiry.handleEnquiry({
    kind: 'quote',
    name: 'Ada',
    email: '',
    phone: '+62 812-3456-7890',
    message: 'Hi PersonalFitness.id, I would like a written quote for morning yoga in Canggu.',
    page: '/contact',
  }, {
    env: { RESEND_API_KEY: 'x' },
    ip: '203.0.113.80',
    origin: 'https://www.personalfitness.id',
    send: async (mail) => { sent = mail },
  })
  assert.equal(phoneOnly.status, 200)
  assert.equal(sent.replyTo, email)
  assert.equal(sent.text.includes('+62 812-3456-7890'), true)

  const missingContact = await enquiry.handleEnquiry({ ...valid, email: '', phone: '' }, {
    env: {},
    ip: '203.0.113.81',
    origin: 'https://www.personalfitness.id',
  })
  assert.equal(missingContact.status, 400)
  assert.equal(missingContact.body.code, 'missing_contact')

  const savedNoMail = await enquiry.handleEnquiry(valid, {
    env: {},
    ip: '203.0.113.74',
    origin: 'https://www.personalfitness.id',
    store: async () => {},
  })
  assert.equal(savedNoMail.status, 200)
  assert.equal(savedNoMail.body.ok, true)

  const savedMailFailed = await enquiry.handleEnquiry(valid, {
    env: { RESEND_API_KEY: 'x' },
    ip: '203.0.113.75',
    origin: 'https://www.personalfitness.id',
    send: async () => { throw new Error('resend') },
    store: async () => {},
  })
  assert.equal(savedMailFailed.status, 200)

  const lostNoMail = await enquiry.handleEnquiry(valid, {
    env: {},
    ip: '203.0.113.76',
    origin: 'https://www.personalfitness.id',
    store: async () => { throw new Error('blob') },
  })
  assert.equal(lostNoMail.status, 503)
  assert.equal(lostNoMail.body.code, 'unavailable')

  let honeypotStored = false
  const honeypotSkip = await enquiry.handleEnquiry({ ...valid, website: 'https://spam.test' }, {
    env: { RESEND_API_KEY: 'x' },
    ip: '203.0.113.73',
    send: async () => {},
    store: async () => { honeypotStored = true },
  })
  assert.equal(honeypotSkip.status, 200)
  assert.equal(honeypotStored, false)

  const storeMod = await vite.ssrLoadModule('/src/server/enquiryRecord.ts')
  const inquiryPayload = storeMod.payloadForEnquiry({
    kind: 'contact',
    name: 'Ada',
    email: 'ada@example.com',
    phone: '',
    company: '',
    message: 'Hello\nService: Private Yoga\nCity: Bali\nArea / venue context: Canggu, private villa\nPreferred date / time: next week\n',
    page: '/contact',
  })
  assert.equal(inquiryPayload.table, 'inquiries')
  assert.equal(inquiryPayload.row.service, 'Private Yoga')
  assert.equal(inquiryPayload.row.area, 'Canggu, private villa')
  assert.equal(inquiryPayload.row.preferred_date, 'next week')
  assert.equal(inquiryPayload.row.source_page, '/contact')
  const partnerPayload = storeMod.payloadForEnquiry({
    kind: 'partner',
    name: 'Sari',
    email: 'sari@example.com',
    phone: '+62 812-3456-7890',
    company: 'Sari Villas',
    message: 'Hi PersonalFitness.id, I manage villas in Canggu.',
    page: '/villa-hotel-partners',
  })
  assert.equal(partnerPayload.table, 'partner_signups')
  assert.equal(partnerPayload.row.contact, 'Sari')
  assert.equal(partnerPayload.row.company, 'Sari Villas')
  assert.equal(partnerPayload.row.whatsapp, '+62 812-3456-7890')
  const blobMod = await vite.ssrLoadModule('/src/server/blobStore.ts')
  const uploads = []
  const upload = async (pathname, body, options) => {
    uploads.push({ pathname, body: JSON.parse(body), options })
    return { pathname }
  }
  assert.deepEqual(await blobMod.storeEnquiry({}, valid, upload), { stored: false })
  assert.equal(uploads.length, 0)
  for (const kind of ['contact', 'quote', 'partner', 'schedule']) {
    const row = { ...valid, kind }
    assert.deepEqual(await blobMod.storeEnquiry({ BLOB_STORE_ID: 'store_test' }, row, upload), { stored: true })
    const saved = uploads.at(-1)
    assert.match(saved.pathname, /^enquiries\/\d{4}-\d{2}-\d{2}\/[0-9a-f-]+\.json$/)
    assert.equal(saved.pathname.includes(row.name), false)
    assert.equal(saved.body.kind, kind)
    assert.equal(saved.body.message, valid.message)
    assert.equal(saved.body.page, valid.page)
    assert.equal(saved.body.name, valid.name)
    assert.equal(saved.body.version, 1)
    assert.equal(saved.body.table, kind === 'partner' ? 'partner_signups' : 'inquiries')
    assert.equal(saved.options.access, 'private')
    assert.equal(saved.options.contentType, 'application/json')
    assert.equal(saved.options.allowOverwrite, false)
    assert.equal(saved.options.storeId, 'store_test')
    assert.equal('token' in saved.options, false)
    assert.equal('oidcToken' in saved.options, false)
    assert.equal(Number.isNaN(Date.parse(saved.body.createdAt)), false)
  }
  assert.equal(new Set(uploads.map((item) => item.pathname)).size, 4)
  assert.deepEqual(await blobMod.storeEnquiry({ BLOB_STORE_ID: 'store_test' }, valid, async () => { throw new Error('private error') }), { stored: false })
  await blobMod.storeEnquiry({ BLOB_READ_WRITE_TOKEN: 'local-test-token' }, valid, upload)
  assert.equal(uploads.at(-1).options.token, 'local-test-token')
  await blobMod.storeEnquiry({ BLOB_STORE_ID: 'store_test', BLOB_READ_WRITE_TOKEN: 'unused' }, valid, upload)
  assert.equal('token' in uploads.at(-1).options, false)

  // Credentials left over from the old connection must never cause a request.
  const previousFetch = globalThis.fetch
  let oldStoreCalls = 0
  try {
    globalThis.fetch = async () => { oldStoreCalls++; throw new Error('unexpected old database request') }
    enquiry.resetEnquiryLimits()
    const oldEnv = { SUPABASE_URL: 'https://example.supabase.co', SUPABASE_PUBLISHABLE_KEY: 'pub' }
    const oldOnly = await enquiry.handleEnquiry(valid, { env: oldEnv, ip: '203.0.113.100' })
    assert.equal(oldOnly.status, 503)
    const emailOnly = await enquiry.handleEnquiry(valid, { env: oldEnv, ip: '203.0.113.101', send: async () => {} })
    assert.equal(emailOnly.status, 200)
    assert.equal(oldStoreCalls, 0)
  } finally {
    globalThis.fetch = previousFetch
  }

  // Exercise the real SDK transport, with all network requests intercepted.
  const blobCalls = []
  const blobEnv = { BLOB_READ_WRITE_TOKEN: 'vercel_blob_rw_teststore_testcredential' }
  try {
    globalThis.fetch = async (url, init) => {
      blobCalls.push({ url: String(url), init })
      assert.equal(String(url).includes('/rest/v1/'), false)
      const pathname = new URL(String(url)).searchParams.get('pathname')
      return new Response(JSON.stringify({ pathname, url: 'https://teststore.private.blob.vercel-storage.com/' + pathname, contentType: 'application/json' }), {
        status: 200, headers: { 'Content-Type': 'application/json' },
      })
    }
    enquiry.resetEnquiryLimits()
    for (const kind of ['contact', 'quote', 'partner', 'schedule']) {
      const saved = await enquiry.handleEnquiry({ ...valid, kind }, { env: blobEnv, ip: '203.0.113.102' })
      assert.equal(saved.status, 200)
      assert.equal(saved.body.ok, true)
    }
    assert.equal(blobCalls.length, 4)
    for (const call of blobCalls) {
      assert.equal(call.init.method, 'PUT')
      assert.equal(new Headers(call.init.headers).get('x-vercel-blob-access'), 'private')
      assert.equal(new Headers(call.init.headers).get('x-allow-overwrite'), '0')
      assert.equal(JSON.parse(call.init.body).name, valid.name)
    }
    globalThis.fetch = async () => new Response(JSON.stringify({ error: { code: 'forbidden', message: 'test denied' } }), {
      status: 403, headers: { 'Content-Type': 'application/json' },
    })
    const denied = await enquiry.handleEnquiry(valid, { env: blobEnv, ip: '203.0.113.103' })
    assert.equal(denied.status, 503)
    const emailFallback = await enquiry.handleEnquiry(valid, { env: blobEnv, ip: '203.0.113.104', send: async () => {} })
    assert.equal(emailFallback.status, 200)
  } finally {
    globalThis.fetch = previousFetch
  }

  // Google Sheets storage through the Apps Script webhook.
  const sheetsMod = await vite.ssrLoadModule('/src/server/sheetsStore.ts')
  const sheetRow = sheetsMod.sheetRowForEnquiry({
    kind: 'contact',
    name: 'Ada',
    email: 'ada@example.com',
    phone: '',
    company: '',
    message: 'Hello\nService: Private Yoga\nCity: Bali\nArea / venue context: Canggu, private villa\nPreferred date / time: next week\n',
    page: '/contact',
  }, new Date('2026-12-28T13:00:00Z'))
  assert.equal(sheetRow.table, 'inquiries')
  assert.deepEqual(Object.keys(sheetRow.row), ['timestamp', 'kind', 'name', 'email', 'whatsapp', 'villa_or_hotel', 'area', 'service', 'preferred_date', 'message', 'source_page'])
  assert.equal(sheetRow.row.timestamp, '2026-12-28T21:00:00+08:00')
  assert.equal(sheetRow.row.kind, 'contact')
  assert.equal(sheetRow.row.service, 'Private Yoga')
  assert.equal(sheetRow.row.source_page, '/contact')
  const partnerRow = sheetsMod.sheetRowForEnquiry({
    kind: 'partner',
    name: 'Sari',
    email: 'sari@example.com',
    phone: '+62 812-3456-7890',
    company: 'Sari Villas',
    message: '=HYPERLINK("https://evil.test")',
    page: '/villa-hotel-partners',
  })
  assert.equal(partnerRow.table, 'partner_signups')
  assert.deepEqual(Object.keys(partnerRow.row), ['timestamp', 'company', 'contact', 'email', 'whatsapp', 'message', 'source_page'])
  assert.equal(partnerRow.row.contact, 'Sari')
  assert.equal(partnerRow.row.source_page, '/villa-hotel-partners')
  assert.equal(partnerRow.row.message.startsWith("'="), true)
  assert.equal(sheetsMod.safeCell('+62 812'), "'+62 812")
  assert.equal(sheetsMod.safeCell('Canggu'), 'Canggu')
  assert.equal(sheetsMod.sheetsWebhook({}), null)
  assert.equal(sheetsMod.sheetsWebhook({ ENQUIRY_SHEET_WEBHOOK_URL: 'https://script.google.com/macros/s/x/exec' }), null)
  assert.equal(sheetsMod.sheetsWebhook({ ENQUIRY_SHEET_WEBHOOK_URL: 'https://evil.test/exec', ENQUIRY_SHEET_SECRET: 's' }), null)

  const realFetch = globalThis.fetch
  const sheetEnv = { ENQUIRY_SHEET_WEBHOOK_URL: 'https://script.google.com/macros/s/test/exec', ENQUIRY_SHEET_SECRET: 'sheet-secret-value' }
  const calls = []
  const mockFetch = (status, body) => async (url, init) => {
    calls.push({ url: String(url), init })
    return new Response(body, { status, headers: { 'Content-Type': 'application/json' } })
  }
  try {
    globalThis.fetch = mockFetch(200, JSON.stringify({ ok: true }))
    enquiry.resetEnquiryLimits()
    const sheetSaved = await enquiry.handleEnquiry(valid, { env: sheetEnv, ip: '203.0.113.90', origin: 'https://www.personalfitness.id' })
    assert.equal(sheetSaved.status, 200)
    assert.equal(sheetSaved.body.ok, true)
    assert.equal(calls.length, 1)
    assert.equal(calls[0].init.method, 'POST')
    assert.equal(calls[0].init.redirect, 'follow')
    const posted = JSON.parse(calls[0].init.body)
    assert.equal(posted.secret, 'sheet-secret-value')
    assert.equal(posted.table, 'inquiries')
    assert.equal(posted.row.name, 'Ada')
    assert.equal(typeof posted.row.timestamp, 'string')

    calls.length = 0
    globalThis.fetch = mockFetch(200, '<!DOCTYPE html><html><body>Sign in</body></html>')
    const htmlPage = await enquiry.handleEnquiry(valid, { env: sheetEnv, ip: '203.0.113.91', origin: 'https://www.personalfitness.id' })
    assert.equal(htmlPage.status, 503)
    assert.equal(calls.length, 1)

    globalThis.fetch = mockFetch(200, JSON.stringify({ ok: false, error: 'unauthorized' }))
    const rejected = await enquiry.handleEnquiry(valid, { env: sheetEnv, ip: '203.0.113.92', origin: 'https://www.personalfitness.id' })
    assert.equal(rejected.status, 503)
    assert.equal(JSON.stringify(rejected.body).includes('sheet-secret-value'), false)

    globalThis.fetch = mockFetch(500, JSON.stringify({ ok: true }))
    const serverError = await enquiry.handleEnquiry(valid, { env: sheetEnv, ip: '203.0.113.93', origin: 'https://www.personalfitness.id' })
    assert.equal(serverError.status, 503)

    calls.length = 0
    globalThis.fetch = mockFetch(200, JSON.stringify({ ok: true }))
    const noSecret = await enquiry.handleEnquiry(valid, {
      env: { ENQUIRY_SHEET_WEBHOOK_URL: sheetEnv.ENQUIRY_SHEET_WEBHOOK_URL },
      ip: '203.0.113.94',
      origin: 'https://www.personalfitness.id',
    })
    assert.equal(noSecret.status, 503)
    assert.equal(calls.length, 0)

    globalThis.fetch = async () => { throw new Error('network') }
    const sheetDownSupabaseOff = await enquiry.handleEnquiry(valid, { env: sheetEnv, ip: '203.0.113.95', origin: 'https://www.personalfitness.id' })
    assert.equal(sheetDownSupabaseOff.status, 503)

    globalThis.fetch = mockFetch(200, JSON.stringify({ ok: true }))
    const sheetAndMailFail = await enquiry.handleEnquiry(valid, {
      env: { ...sheetEnv, RESEND_API_KEY: 'x' },
      ip: '203.0.113.96',
      origin: 'https://www.personalfitness.id',
      send: async () => { throw new Error('resend') },
    })
    assert.equal(sheetAndMailFail.status, 200)
  } finally {
    globalThis.fetch = realFetch
  }

  enquiry.resetEnquiryLimits()
  for (let index = 0; index < 8; index += 1) {
    const result = await enquiry.handleEnquiry(valid, { env: {}, ip: '203.0.113.50', send: async () => {} })
    assert.equal(result.status, 200)
  }
  const blocked = await enquiry.handleEnquiry(valid, { env: {}, ip: '203.0.113.50', send: async () => {} })
  assert.equal(blocked.status, 429)
  assert.equal(blocked.body.error.includes(email), true)

  const raw = smtp.buildRfc822({
    from: `PersonalFitness.id <${email}>`,
    to: email,
    replyTo: 'ada@example.com',
    subject: 'Hello\r\nBcc: bad@evil.test',
    text: 'Line one\n.hidden command\n',
  })
  const headers = raw.split('\r\n\r\n')[0]
  assert.equal(headers.split('\r\n').some((line) => line.toLowerCase().startsWith('bcc:')), false)
  assert.equal(headers.includes('Reply-To: ada@example.com'), true)
  assert.equal(raw.includes('\r\n..hidden command'), true)
  assert.equal(enquiry.mailProvider({}), 'none')
  assert.equal(enquiry.mailProvider({ RESEND_API_KEY: 'x', SMTP_HOST: 'smtp.gmail.com', SMTP_USER: 'a', SMTP_PASS: 'b' }), 'resend')
  assert.equal(enquiry.mailProvider({ SMTP_HOST: 'smtp.gmail.com', SMTP_USER: 'a', SMTP_PASS: 'b' }), 'smtp')

  const captured = []
  const server = net.createServer((socket) => {
    socket.write('220 localhost ESMTP\r\n')
    let mode = 'command'
    let auth = 0
    let buf = ''
    socket.on('data', (chunk) => {
      buf += chunk.toString('utf8')
      if (mode === 'data') {
        if (buf.includes('\r\n.\r\n')) {
          captured.push(buf)
          socket.write('250 Queued\r\n')
          mode = 'command'
          buf = ''
        }
        return
      }
      while (buf.includes('\r\n')) {
        const index = buf.indexOf('\r\n')
        const line = buf.slice(0, index)
        buf = buf.slice(index + 2)
        const upper = line.toUpperCase()
        if (upper.startsWith('EHLO') || upper.startsWith('HELO')) socket.write('250-localhost\r\n250 AUTH LOGIN\r\n')
        else if (upper === 'AUTH LOGIN') { auth = 1; socket.write('334 VXNlcm5hbWU6\r\n') }
        else if (auth === 1) { auth = 2; socket.write('334 UGFzc3dvcmQ6\r\n') }
        else if (auth === 2) { auth = 0; socket.write('235 OK\r\n') }
        else if (upper.startsWith('MAIL FROM')) socket.write('250 OK\r\n')
        else if (upper.startsWith('RCPT TO')) socket.write('250 OK\r\n')
        else if (upper === 'DATA') { mode = 'data'; buf = ''; socket.write('354 Go\r\n') }
        else if (upper === 'QUIT') { socket.write('221 Bye\r\n'); socket.end() }
        else socket.write('250 OK\r\n')
      }
    })
  })
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve))
  const address = server.address()
  await smtp.smtpSend({
    host: '127.0.0.1',
    port: address.port,
    mode: 'plain',
    user: email,
    pass: 'app-password',
    mail: {
      from: `PersonalFitness.id <${email}>`,
      to: email,
      replyTo: 'ada@example.com',
      subject: 'Quote enquiry',
      text: 'Private Strength Training in Canggu.',
    },
  })
  assert.equal(captured.length, 1)
  assert.equal(captured[0].includes('Reply-To: ada@example.com'), true)
  assert.equal(captured[0].includes('RCPT TO:<hello@personalfitness.id>'), false)
  assert.equal(captured[0].includes('app-password'), false)
  await new Promise((resolve) => server.close(resolve))
} finally {
  await vite.close()
}

console.log('enquiry checks passed')
