'use client'

import {Studio} from 'sanity'
import {config} from '@/src/sanity/config'

export default function StudioPage() {
  return <Studio config={config} />
}
