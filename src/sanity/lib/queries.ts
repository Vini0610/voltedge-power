import { defineQuery } from 'next-sanity'

export const SETTINGS_QUERY = defineQuery(`
  *[_type == "siteSettings"][0]
`)

export const HOME_PAGE_QUERY = defineQuery(`
  *[_type == "homePage"][0] {
    ...,
    hero {
      ...,
      cta {
        ...,
        internalRef {
          _type,
          _id
        }
      }
    },
    allInOne {
      ...,
      cta {
        ...,
        internalRef {
          _type,
          _id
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
      slug
    },
    featuredNews[] -> {
      _id,
      title,
      slug,
      mainImage,
      excerpt,
      publishedAt
    },
    contactBand {
      ...,
      cta {
        ...,
        internalRef {
          _type,
          _id
        }
      }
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
    image,
    order,
    "industries": *[_type == "industry" && category._ref == ^._id] | order(title asc) {
      _id,
      _type,
      title,
      slug,
      summary,
      heroImage,
      featured
    }
  }
`)

export const INDUSTRY_BY_SLUG_QUERY = defineQuery(`
  *[_type == "industry" && slug.current == $slug][0] {
    ...,
    category -> {
      _id,
      title,
      slug
    },
    relatedServices[] -> {
      _id,
      title,
      slug
    }
  }
`, { slug: 'string' })

export const SERVICES_LIST_QUERY = defineQuery(`
  *[_type == "service"] | order(title asc) {
    _id,
    _type,
    title,
    slug,
    summary,
    image
  }
`)

export const SERVICE_BY_SLUG_QUERY = defineQuery(`
  *[_type == "service" && slug.current == $slug][0] {
    ...,
    "usedBy": *[_type == "industry" && references(^._id)] {
      _id,
      title,
      slug
    }
  }
`, { slug: 'string' })

export const POSTS_LIST_QUERY = defineQuery(`
  *[_type == "post"] | order(publishedAt desc) {
    _id,
    _type,
    title,
    slug,
    excerpt,
    publishedAt,
    mainImage,
    featured
  }
`)

export const POST_BY_SLUG_QUERY = defineQuery(`
  *[_type == "post" && slug.current == $slug][0] {
    ...,
    author -> {
      _id,
      name,
      role,
      photo,
      bio
    }
  }
`, { slug: 'string' })

export const ALL_SLUGS_QUERY = defineQuery(`
  {
    "industries": *[_type == "industry"].slug.current,
    "services": *[_type == "service"].slug.current,
    "posts": *[_type == "post"].slug.current,
    "industryCategories": *[_type == "industryCategory"].slug.current
  }
`)
