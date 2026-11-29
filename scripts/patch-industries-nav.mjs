import { createClient } from '@sanity/client'

const client = createClient({
  projectId: '5k5jqw1u',
  dataset: 'production',
  apiVersion: '2025-01-01',
  token: process.env.SANITY_API_WRITE_TOKEN,
  useCdn: false,
})

const result = await client
  .patch('siteSettings')
  .set({
    'navItems[_key=="ind"].link': {
      _type: 'link',
      linkType: 'external',
      externalUrl: '/industries',
    },
  })
  .commit()

console.log('Patched navItems:', result.navItems.find(i => i._key === 'ind'))
