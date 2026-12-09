export type SyncPayload = {
  title: string
  phoneNumbers: { primaryPhone: string }
  regularHours: { periods: Array<{ day: string; startTime: string; endTime: string }> }
  updateMask: { paths: string[] }
}

export type SyncResult = {
  ok: boolean
  syncedAt: Date
  payload: SyncPayload
}

export type Location = {
  _id: string
  name: string
  phone?: string
  hours?: Array<{ day: string; open: string; close: string }>
}

export async function syncLocationToGbp(location: Location): Promise<SyncResult> {
  const gbpMode = process.env.GBP_MODE || 'mock'

  const payload: SyncPayload = {
    title: location.name,
    phoneNumbers: {
      primaryPhone: location.phone || '',
    },
    regularHours: {
      periods: buildPeriods(location.hours || []),
    },
    updateMask: {
      paths: ['title', 'phoneNumbers.primaryPhone', 'regularHours.periods'],
    },
  }

  if (gbpMode === 'mock') {
    console.log('GBP Sync (mock mode)', {
      locationId: location._id,
      payload,
    })
    return {
      ok: true,
      syncedAt: new Date(),
      payload,
    }
  }

  throw new Error('Live mode GBP sync not implemented')
}

function buildPeriods(
  hours: Array<{ day: string; open: string; close: string }>
): Array<{ day: string; startTime: string; endTime: string }> {
  return hours.map((h) => ({
    day: h.day,
    startTime: h.open,
    endTime: h.close,
  }))
}
