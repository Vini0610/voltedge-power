// Sends a signed Sanity-style webhook to the local GBP sync route.
// Usage: node scripts/test-gbp-sync.mjs <documentId> [--bad]
//   --bad  sends a wrong signature (should return 401)
import {createHmac} from 'node:crypto'
import {readFileSync} from 'node:fs'

// Minimal .env.local loader (no extra dependency)
function loadEnv(file) {
  try {
    for (const line of readFileSync(file, 'utf8').split(/\r?\n/)) {
      const m = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/)
      if (m && !(m[1] in process.env)) {
        process.env[m[1]] = m[2].replace(/^["']|["']$/g, '')
      }
    }
  } catch {
    /* no .env.local, rely on the real environment */
  }
}
loadEnv('.env.local')

const id = process.argv[2]
const bad = process.argv.includes('--bad')
const secret = process.env.SANITY_WEBHOOK_SECRET
const url = process.env.GBP_SYNC_URL || 'http://localhost:3000/api/gbp/sync'

if (!id) {
  console.error('Usage: node scripts/test-gbp-sync.mjs <documentId> [--bad]')
  process.exit(1)
}
if (!secret) {
  console.error('SANITY_WEBHOOK_SECRET is not set in .env.local')
  process.exit(1)
}

const body = JSON.stringify({
  _id: id,
  _type: 'location',
  id,
  documentId: id,
  locationId: id,
  ids: {created: [], updated: [id], deleted: []},
})
const timestamp = Date.now()
const signature = createHmac('sha256', bad ? 'wrong-secret' : secret)
  .update(`${timestamp}.${body}`)
  .digest('base64url')

const res = await fetch(url, {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'sanity-webhook-signature': `t=${timestamp},v1=${signature}`,
  },
  body,
})

console.log('Status:', res.status)
const text = await res.text()
try {
  console.log(JSON.stringify(JSON.parse(text), null, 2))
} catch {
  console.log(text)
}