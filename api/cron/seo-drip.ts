import fs from 'node:fs'
import path from 'node:path'

type HeaderValue = string | string[] | undefined

type CronRequest = {
  method?: string
  headers: Record<string, HeaderValue>
}

type CronResponse = {
  status: (code: number) => CronResponse
  json: (body: unknown) => void
  setHeader: (name: string, value: string) => void
}

type GovernanceEntry = {
  path: string
  seo_status: 'draft' | 'queued' | 'indexable' | 'noindex_parked' | 'redirected' | 'retired_410'
  redirect_to: string | null
  publish_priority: number
  created_at?: string
  reason?: string
}

type GovernanceFile = {
  version: number
  updatedAt: string
  routes: GovernanceEntry[]
}

const MAX_DRIP_BATCH = 4
const REPO_OWNER = 'ddandanell'
const REPO_NAME = 'Personal-fitness-'
const GOVERNANCE_REPO_PATH = 'src/data/seo/seo-governance.json'

function getHeader(headers: CronRequest['headers'], name: string): string {
  const raw = headers[name] ?? headers[name.toLowerCase()]
  return Array.isArray(raw) ? raw[0] ?? '' : raw ?? ''
}

function isAuthorized(req: CronRequest): boolean {
  const secret = process.env.CRON_SECRET
  if (!secret) return false
  const auth = getHeader(req.headers, 'authorization')
  return auth === `Bearer ${secret}`
}

export default async function handler(req: CronRequest, res: CronResponse) {
  if (req.method && req.method !== 'GET' && req.method !== 'POST' && req.method !== 'HEAD') {
    res.setHeader('Allow', 'GET, POST, HEAD')
    res.status(405).json({ ok: false, error: 'Method not allowed' })
    return
  }
  if (!isAuthorized(req)) {
    res.status(401).json({ ok: false, error: 'Unauthorized' })
    return
  }

  const localPath = path.join(process.cwd(), GOVERNANCE_REPO_PATH)
  const governance: GovernanceFile = JSON.parse(fs.readFileSync(localPath, 'utf8'))

  const queued = governance.routes
    .filter((entry) => entry.seo_status === 'queued')
    .sort((a, b) => {
      const prioDiff = (a.publish_priority ?? 100) - (b.publish_priority ?? 100)
      if (prioDiff !== 0) return prioDiff
      return (a.created_at ?? '').localeCompare(b.created_at ?? '') || a.path.localeCompare(b.path)
    })

  if (queued.length === 0) {
    res.status(200).json({
      ok: true,
      promoted: [],
      queuedRemaining: 0,
      checkedAt: new Date().toISOString(),
    })
    return
  }

  const batch = queued.slice(0, MAX_DRIP_BATCH)
  const batchPaths = new Set(batch.map((entry) => entry.path))
  const today = new Date().toISOString().slice(0, 10)

  const githubToken = process.env.GITHUB_TOKEN
  if (!githubToken) {
    res.status(200).json({
      ok: true,
      mode: 'dry-run',
      promoted: batch.map((e) => e.path),
      queuedRemaining: queued.length - batch.length,
      note: 'Set GITHUB_TOKEN in Vercel env to auto-commit promotions to main.',
      checkedAt: new Date().toISOString(),
    })
    return
  }

  const apiUrl = `https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}/contents/${GOVERNANCE_REPO_PATH}?ref=main`
  const getRes = await fetch(apiUrl, {
    headers: {
      Authorization: `Bearer ${githubToken}`,
      Accept: 'application/vnd.github+json',
    },
  })
  if (!getRes.ok) {
    res.status(502).json({ ok: false, error: `GitHub read failed: ${getRes.status}` })
    return
  }
  const fileMeta = (await getRes.json()) as { sha: string; content: string }
  const remoteGov: GovernanceFile = JSON.parse(Buffer.from(fileMeta.content, 'base64').toString('utf8'))

  const promotedPaths: string[] = []
  for (const entry of remoteGov.routes) {
    if (entry.seo_status === 'queued' && batchPaths.has(entry.path)) {
      entry.seo_status = 'indexable'
      promotedPaths.push(entry.path)
    }
  }
  remoteGov.updatedAt = today

  const putUrl = `https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}/contents/${GOVERNANCE_REPO_PATH}`
  const putRes = await fetch(putUrl, {
    method: 'PUT',
    headers: {
      Authorization: `Bearer ${githubToken}`,
      Accept: 'application/vnd.github+json',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      message: `chore(seo-drip): promote ${promotedPaths.length} queued route(s) to indexable`,
      content: Buffer.from(JSON.stringify(remoteGov, null, 2) + '\n', 'utf8').toString('base64'),
      sha: fileMeta.sha,
      branch: 'main',
    }),
  })
  if (!putRes.ok) {
    res.status(502).json({ ok: false, error: `GitHub commit failed: ${putRes.status}` })
    return
  }

  res.status(200).json({
    ok: true,
    mode: 'committed',
    promoted: promotedPaths,
    queuedRemaining: Math.max(0, queued.length - promotedPaths.length),
    checkedAt: new Date().toISOString(),
  })
}
