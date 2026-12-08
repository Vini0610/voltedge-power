import { defineQuery } from 'next-sanity'

const IMAGE_FRAGMENT = `{
  crop,
  hotspot,
  alt,
  asset->{_id, url, metadata{lqip, dimensions}}
}`

export const SETTINGS_QUERY = defineQuery(`
  *[_type == "siteSettings"][0] {
    ...,
    logo ${IMAGE_FRAGMENT},
    navItems[] {
      ...,
      link {
        ...,
        internalRef-> {
          _type,
          "slug": slug.current
        }
      }
    },
    footerColumns[] {
      ...,
      links[] {
        ...,
        internalRef-> {
          _type,
          "slug": slug.current
        }
      }
    },
    defaultSeo {
      ...,
      ogImage ${IMAGE_FRAGMENT}
    }
  }
`)

export const HOME_PAGE_QUERY = defineQuery(`
  *[_type == "homePage"][0] {
    ...,
    hero {
      headline,
      subline,
      image ${IMAGE_FRAGMENT},
      cta {
        linkType,
        label,
        externalUrl,
        internalRef-> {
          _type,
          "slug": slug.current
        }
      }
    },
    allInOne {
      title,
      text,
      image ${IMAGE_FRAGMENT},
      cta {
        linkType,
        label,
        externalUrl,
        internalRef-> {
          _type,
          "slug": slug.current
        }
      }
    },
    roadmapSteps[] {
      ...,
      "ref": ref->
    },
    categories[] -> {
      _id,
      title,
      slug,
      image ${IMAGE_FRAGMENT}
    },
    featuredNews[] -> {
      _id,
      title,
      slug,
      mainImage ${IMAGE_FRAGMENT},
      excerpt,
      publishedAt
    },
    contactBand {
      ...,
      cta {
        linkType,
        label,
        externalUrl,
        internalRef-> {
          _type,
          "slug": slug.current
        }
      }
    },
    seo {
      ...,
      ogImage ${IMAGE_FRAGMENT}
    }
  }
`)

export const INDUSTRY_CATEGORIES_WITH_INDUSTRIES_QUERY = defineQuery(`
  *[_type == "industryCategory"] | order(order asc) {
    _id,
    _type,
    title,
    slug,
    summary,
    image ${IMAGE_FRAGMENT},
    order,
    "industries": *[_type == "industry" && category._ref == ^._id] | order(title asc) {
      _id,
      _type,
      title,
      slug,
      summary,
      heroImage ${IMAGE_FRAGMENT},
      featured
    }
  }
`)

export const INDUSTRY_BY_SLUG_QUERY = defineQuery(`
  *[_type == "industry" && slug.current == $slug][0] {
    ...,
    heroImage ${IMAGE_FRAGMENT},
    category -> {
      _id,
      title,
      slug
    },
    relatedServices[] -> {
      _id,
      title,
      slug,
      image ${IMAGE_FRAGMENT}
    },
    seo {
      ...,
      ogImage ${IMAGE_FRAGMENT}
    }
  }`)

export const SERVICES_LIST_QUERY = defineQuery(`
  *[_type == "service"] | order(title asc) {
    _id,
    _type,
    title,
    slug,
    summary,
    image ${IMAGE_FRAGMENT}
  }
`)

export const SERVICE_BY_SLUG_QUERY = defineQuery(`
  *[_type == "service" && slug.current == $slug][0] {
    ...,
    image ${IMAGE_FRAGMENT},
    "usedBy": *[_type == "industry" && references(^._id)] {
      _id,
      title,
      slug
    },
    seo {
      ...,
      ogImage ${IMAGE_FRAGMENT}
    }
  }
`)

export const POSTS_LIST_QUERY = defineQuery(`
  *[_type == "post"] | order(publishedAt desc) {
    _id,
    _type,
    title,
    slug,
    excerpt,
    publishedAt,
    mainImage ${IMAGE_FRAGMENT},
    featured
  }
`)

export const POST_BY_SLUG_QUERY = defineQuery(`
  *[_type == "post" && slug.current == $slug][0] {
    ...,
    mainImage ${IMAGE_FRAGMENT},
    author -> {
      _id,
      name,
      role,
      photo ${IMAGE_FRAGMENT},
      bio
    },
    seo {
      ...,
      ogImage ${IMAGE_FRAGMENT}
    }
  }
`)

export const LOCATIONS_LIST_QUERY = defineQuery(`
  *[_type == "location"] | order(country asc, city asc) {
    _id,
    _type,
    name,
    slug,
    address,
    city,
    country,
    phone,
    email,
    services[] -> {
      _id,
      title
    }
  }
`)

export const LOCATION_BY_SLUG_QUERY = defineQuery(`
  *[_type == "location" && slug.current == $slug][0] {
    ...,
    geo,
    googlePlaceId,
    services[] -> {
      _id,
      title,
      slug
    }
  }
`)

export const ALL_SLUGS_QUERY = defineQuery(`
  {
    "industries": *[_type == "industry"].slug.current,
    "services": *[_type == "service"].slug.current,
    "posts": *[_type == "post"].slug.current,
    "industryCategories": *[_type == "industryCategory"].slug.current,
    "locations": *[_type == "location"].slug.current
  }
`)
