import { defineLocations, type PresentationPluginOptions } from 'sanity/presentation'

export const resolve: PresentationPluginOptions['resolve'] = {
  locations: {
    post: defineLocations({
      select: {
        title: 'title',
        slug: 'slug.current',
      },
      resolve: (doc) => ({
        locations: [
          {
            title: doc?.title || 'Untitled',
            href: `/news/${doc?.slug}`,
          },
          { title: 'All news', href: '/news' },
        ],
      }),
    }),
    industry: defineLocations({
      select: {
        title: 'title',
        slug: 'slug.current',
      },
      resolve: (doc) => ({
        locations: [
          {
            title: doc?.title || 'Untitled',
            href: `/industries/${doc?.slug}`,
          },
          { title: 'All industries', href: '/industries' },
        ],
      }),
    }),
    service: defineLocations({
      select: {
        title: 'title',
        slug: 'slug.current',
      },
      resolve: (doc) => ({
        locations: [
          {
            title: doc?.title || 'Untitled',
            href: `/services/${doc?.slug}`,
          },
          { title: 'All services', href: '/services' },
        ],
      }),
    }),
    homePage: defineLocations({
      select: {},
      resolve: () => ({
        locations: [
          {
            title: 'Home',
            href: '/',
          },
        ],
      }),
    }),
  },
}
