interface ResolvedLink {
  href: string
  external: boolean
}

interface LinkInput {
  linkType?: 'internal' | 'external'
  externalUrl?: string
  internalRef?: {
    _type?: 'homePage' | 'industry' | 'industryCategory' | 'service' | 'post'
    slug?: string
  }
}

export function resolveLink(link: LinkInput | null | undefined): ResolvedLink | null {
  if (!link) return null

  if (link.linkType === 'external') {
    if (!link.externalUrl) return null
    const url = link.externalUrl.trim()
    if (url.startsWith('/') || url.startsWith('#')) {
      return { href: url, external: false }
    }
    if (url.startsWith('mailto:') || url.startsWith('tel:')) {
      return { href: url, external: false }
    }
    if (/^https?:/.test(url)) {
      return { href: url, external: true }
    }
    return null
  }

  if (link.linkType === 'internal') {
    const ref = link.internalRef
    if (!ref?._type) return null

    if (ref._type === 'homePage') {
      return { href: '/', external: false }
    }

    if (!ref.slug) return null

    const routes: Record<string, string> = {
      industry: '/industries',
      industryCategory: '/industries',
      service: '/services',
      post: '/news',
    }

    const base = routes[ref._type]
    if (!base) return null

    return {
      href: `${base}/${ref.slug}`,
      external: false,
    }
  }

  return null
}
