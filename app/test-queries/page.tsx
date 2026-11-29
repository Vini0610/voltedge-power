import { Suspense } from 'react'
import { sanityFetch } from '@/sanity/lib/fetch'
import { INDUSTRY_CATEGORIES_WITH_INDUSTRIES_QUERY, SERVICES_LIST_QUERY } from '@/sanity/lib/queries'

export default function TestQueriesPage(){
  return (
    <Suspense fallback={<p>Loading Sanity data...</p>}>
      <TestQueries />
    </Suspense>
  )
}


async function TestQueries() {
  
  const categories = await sanityFetch({
    query: INDUSTRY_CATEGORIES_WITH_INDUSTRIES_QUERY,
  })

  const services = await sanityFetch({
    query: SERVICES_LIST_QUERY,
  })

  return (
    <div style={{ padding: '2rem', fontFamily: 'monospace', whiteSpace: 'pre-wrap' }}>
      <h1>Test Queries</h1>
      <h2>Industry Categories with Industries</h2>
      <pre>{JSON.stringify(categories, null, 2)}</pre>
      <h2>Services List</h2>
      <pre>{JSON.stringify(services, null, 2)}</pre>
    </div>
  )
}
