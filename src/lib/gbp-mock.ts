export type GbpFixture = {
  rating?: number
  ratingCount?: number
  openNow?: boolean
  mapsUrl: string
  phone?: string
  address: string
  hours: Array<{ day: string; text: string }>
}

export const gbpFixtures: Record<string, GbpFixture> = {
  MOCK_MELBOURNE: {
    rating: 4.8,
    ratingCount: 342,
    openNow: true,
    mapsUrl: 'https://maps.google.com/?cid=MOCK_MELBOURNE',
    phone: '+61 3 9000 0000',
    address: '123 Collins Street, Melbourne VIC 3000, Australia',
    hours: [
      { day: 'Monday', text: '8:00 AM – 6:00 PM' },
      { day: 'Tuesday', text: '8:00 AM – 6:00 PM' },
      { day: 'Wednesday', text: '8:00 AM – 6:00 PM' },
      { day: 'Thursday', text: '8:00 AM – 6:00 PM' },
      { day: 'Friday', text: '8:00 AM – 6:00 PM' },
      { day: 'Saturday', text: '9:00 AM – 2:00 PM' },
      { day: 'Sunday', text: 'Closed' },
    ],
  },
  MOCK_CHICAGO: {
    rating: 4.6,
    ratingCount: 215,
    openNow: false,
    mapsUrl: 'https://maps.google.com/?cid=MOCK_CHICAGO',
    phone: '+1 312 555 0100',
    address: '456 N Michigan Ave, Chicago IL 60611, USA',
    hours: [
      { day: 'Monday', text: '9:00 AM – 5:00 PM' },
      { day: 'Tuesday', text: '9:00 AM – 5:00 PM' },
      { day: 'Wednesday', text: '9:00 AM – 5:00 PM' },
      { day: 'Thursday', text: '9:00 AM – 5:00 PM' },
      { day: 'Friday', text: '9:00 AM – 5:00 PM' },
      { day: 'Saturday', text: 'Closed' },
      { day: 'Sunday', text: 'Closed' },
    ],
  },
  MOCK_SINGAPORE: {
    rating: 4.7,
    ratingCount: 489,
    openNow: true,
    mapsUrl: 'https://maps.google.com/?cid=MOCK_SINGAPORE',
    phone: '+65 6339 1234',
    address: '789 Orchard Road, Singapore 238823',
    hours: [
      { day: 'Monday', text: '10:00 AM – 7:00 PM' },
      { day: 'Tuesday', text: '10:00 AM – 7:00 PM' },
      { day: 'Wednesday', text: '10:00 AM – 7:00 PM' },
      { day: 'Thursday', text: '10:00 AM – 7:00 PM' },
      { day: 'Friday', text: '10:00 AM – 7:00 PM' },
      { day: 'Saturday', text: '10:00 AM – 8:00 PM' },
      { day: 'Sunday', text: '12:00 PM – 6:00 PM' },
    ],
  },
}
