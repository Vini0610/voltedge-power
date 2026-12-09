import { parseBody } from 'next-sanity/webhook'
import { NextRequest } from 'next/server'
import { client } from '@/sanity/lib/client'
import { syncLocationToGbp } from '@/lib/gbp-sync'

export async function POST(request: NextRequest) {
  const secret = process.env.SANITY_WEBHOOK_SECRET
  if (!secret) {
    return Response.json({ error: 'Webhook secret not configured' }, { status: 500 })
  }

  // parseBody does not throw on a bad signature; it returns isValidSignature.
  let parsed
  try {
    parsed = await parseBody<{ _id?: string; _type?: string }>(request, secret)
  } catch {
    return Response.json({ error: 'Invalid request body' }, { status: 400 })
  }

  if (!parsed.isValidSignature) {
    return Response.json({ error: 'Invalid webhook signature' }, { status: 401 })
  }

  const doc = parsed.body
  if (!doc?._id) {
    return Response.json({ error: 'Missing location ID' }, { status: 400 })
  }
  if (doc._type && doc._type !== 'location') {
    return Response.json({ ignored: true, reason: 'Not a location' })
  }

  // Always sync the published document, never a draft.
  const locationId = doc._id.replace(/^drafts\./, '')

  try {
    const location = await client.fetch(
      `*[_id == $id][0]{_id, name, phone, hours}`,
      { id: locationId },
    )

    if (!location) {
      return Response.json({ error: 'Location not found' }, { status: 404 })
    }

    const result = await syncLocationToGbp(location)

    return Response.json({
      success: true,
      locationId,
      syncedAt: result.syncedAt,
    })
  } catch (error) {
    console.error('GBP sync error:', error)
    return Response.json(
      { error: error instanceof Error ? error.message : 'Sync failed' },
      { status: 500 },
    )
  }
}