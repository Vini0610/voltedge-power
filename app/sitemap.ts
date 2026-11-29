import { sanityFetch } from "@/sanity/lib/live";
import { ALL_SLUGS_QUERY } from "@/sanity/lib/queries";
import { MetadataRoute } from "next";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { data } = await sanityFetch({
    query: ALL_SLUGS_QUERY,
    perspective: 'published',
    stega: false,
  });

  const slugData = data as any;
  const baseUrl = "https://voltedge-power.vercel.app";

  const routes = [
    {
      url: `${baseUrl}`,
      lastModified: new Date(),
      changeFrequency: "daily" as const,
      priority: 1,
    },
    {
      url: `${baseUrl}/industries`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/services`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/news`,
      lastModified: new Date(),
      changeFrequency: "daily" as const,
      priority: 0.7,
    },
  ];

  if (slugData?.industries) {
    routes.push(
      ...slugData.industries
        .filter((slug: string | null): slug is string => !!slug)
        .map((slug: string) => ({
          url: `${baseUrl}/industries/${slug}`,
          lastModified: new Date(),
          changeFrequency: "weekly" as const,
          priority: 0.6,
        }))
    );
  }

  if (slugData?.services) {
    routes.push(
      ...slugData.services
        .filter((slug: string | null): slug is string => !!slug)
        .map((slug: string) => ({
          url: `${baseUrl}/services/${slug}`,
          lastModified: new Date(),
          changeFrequency: "weekly" as const,
          priority: 0.6,
        }))
    );
  }

  if (slugData?.posts) {
    routes.push(
      ...slugData.posts
        .filter((slug: string | null): slug is string => !!slug)
        .map((slug: string) => ({
          url: `${baseUrl}/news/${slug}`,
          lastModified: new Date(),
          changeFrequency: "weekly" as const,
          priority: 0.5,
        }))
    );
  }

  if (slugData?.locations) {
    routes.push(
      ...slugData.locations
        .filter((slug: string | null): slug is string => !!slug)
        .map((slug: string) => ({
          url: `${baseUrl}/locations/${slug}`,
          lastModified: new Date(),
          changeFrequency: "monthly" as const,
          priority: 0.4,
        }))
    );
  }

  return routes;
}
