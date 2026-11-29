import { sanityFetch } from "@/sanity/lib/fetch";
import { ALL_SLUGS_QUERY } from "@/sanity/lib/queries";
import { MetadataRoute } from "next";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const data = (await sanityFetch({ query: ALL_SLUGS_QUERY })) as any;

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

  if (data?.industries) {
    routes.push(
      ...data.industries.map((slug: string) => ({
        url: `${baseUrl}/industries/${slug}`,
        lastModified: new Date(),
        changeFrequency: "monthly" as const,
        priority: 0.6,
      }))
    );
  }

  if (data?.services) {
    routes.push(
      ...data.services.map((slug: string) => ({
        url: `${baseUrl}/services/${slug}`,
        lastModified: new Date(),
        changeFrequency: "monthly" as const,
        priority: 0.6,
      }))
    );
  }

  if (data?.posts) {
    routes.push(
      ...data.posts.map((slug: string) => ({
        url: `${baseUrl}/news/${slug}`,
        lastModified: new Date(),
        changeFrequency: "weekly" as const,
        priority: 0.5,
      }))
    );
  }

  return routes;
}
