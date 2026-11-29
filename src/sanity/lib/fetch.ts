import { QueryParams } from 'next-sanity'
import { client, previewClient } from './client'

export async function sanityFetch<T>({
  query,
  params = {},
  preview = false,
}: {
  query: string
  params?: QueryParams
  preview?: boolean
}): Promise<T> {
  const fetchClient = preview ? previewClient : client
  return fetchClient.fetch<T>(query, params)
}
