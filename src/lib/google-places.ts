import { cacheLife } from 'next/cache'
import { gbpFixtures } from './gbp-mock'

export type GbpData = {
  rating?: number
  ratingCount?: number
  mapsUrl?: string
  openNow?: boolean
  hours: Array<{ day: string; text: string }>
  phone?: string
  address?: string
}

export async function getGbpData(placeId?: string | null): Promise<GbpData | null> {
  'use cache'
  cacheLife('hours')

  if (!placeId) {
    return null
  }

  const gbpMode = process.env.GBP_MODE || 'mock'

  if (gbpMode === 'mock') {
    const fixture = gbpFixtures[placeId as keyof typeof gbpFixtures]
    if (!fixture) {
      return null
    }
    return {
      rating: fixture.rating,
      ratingCount: fixture.ratingCount,
      mapsUrl: fixture.mapsUrl,
      openNow: fixture.openNow,
      hours: fixture.hours,
      phone: fixture.phone,
      address: fixture.address,
    }
  }

  // Live mode: call Places API (New)
  try {
    const apiKey = process.env.GOOGLE_PLACES_API_KEY
    if (!apiKey) {
      return null
    }

    const url = new URL(`https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}`)
    url.searchParams.set('key', apiKey)

    const response = await fetch(url.toString(), {
      method: 'GET',
      headers: {
        'X-Goog-FieldMask':
          'formattedAddress,nationalPhoneNumber,rating,userRatingCount,googleMapsUri,regularOpeningHours.weekdayDescriptions,regularOpeningHours.openNow',
      },
    })

    if (!response.ok) {
      return null
    }

    const data = await response.json() as {
      formattedAddress?: string
      nationalPhoneNumber?: string
      rating?: number
      userRatingCount?: number
      googleMapsUri?: string
      regularOpeningHours?: {
        weekdayDescriptions?: string[]
        openNow?: boolean
      }
    }

    const hours = parseGoogleHours(data.regularOpeningHours?.weekdayDescriptions)

    return {
      rating: data.rating,
      ratingCount: data.userRatingCount,
      mapsUrl: data.googleMapsUri,
      openNow: data.regularOpeningHours?.openNow,
      hours,
      phone: data.nationalPhoneNumber,
      address: data.formattedAddress,
    }
  } catch {
    return null
  }
}

function parseGoogleHours(weekdayDescriptions?: string[]): Array<{ day: string; text: string }> {
  if (!weekdayDescriptions || weekdayDescriptions.length === 0) {
    return []
  }

  return weekdayDescriptions.map((desc) => {
    const [day, ...timeParts] = desc.split(': ')
    return {
      day: day.trim(),
      text: timeParts.join(': ').trim(),
    }
  })
}

export function directionsUrl(options: {
  placeId?: string
  lat?: number
  lng?: number
  address?: string
}): string {
  const { placeId, lat, lng, address } = options

  if (placeId?.startsWith('MOCK_')) {
    return gbpFixtures[placeId as keyof typeof gbpFixtures]?.mapsUrl || ''
  }

  if (placeId) {
    return `https://www.google.com/maps/search/?api=1&query=Google&query_place_id=${encodeURIComponent(placeId)}`
  }

  if (lat !== undefined && lng !== undefined) {
    return `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`
  }

  if (address) {
    return `https://www.google.com/maps/search/${encodeURIComponent(address)}`
  }

  return ''
}

export function mapEmbedUrl(options: {
  placeId?: string
  lat?: number
  lng?: number
  address?: string
}): string {
  const { placeId, lat, lng, address } = options

  // Mock mode always uses simple embed
  if (placeId?.startsWith('MOCK_')) {
    if (lat !== undefined && lng !== undefined) {
      return `https://www.google.com/maps?q=${lat},${lng}&output=embed`
    }
    return ''
  }

  // Live mode with place ID
  if (placeId) {
    const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_KEY
    if (!apiKey) {
      if (lat !== undefined && lng !== undefined) {
        return `https://www.google.com/maps?q=${lat},${lng}&output=embed`
      }
      return ''
    }
    return `https://www.google.com/maps/embed/v1/place?key=${apiKey}&q=place_id:${encodeURIComponent(placeId)}`
  }

  // Fallback to coordinates
  if (lat !== undefined && lng !== undefined) {
    return `https://www.google.com/maps?q=${lat},${lng}&output=embed`
  }

  return ''
}
