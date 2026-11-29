import { notFound } from "next/navigation";
import { sanityFetch } from "@/sanity/lib/live";
import { client } from "@/sanity/lib/client";
import { SERVICE_BY_SLUG_QUERY, ALL_SLUGS_QUERY } from "@/sanity/lib/queries";
import { PortableTextRenderer } from "@/components/portable-text";
import { Card } from "@/components/card";
import { Suspense } from "react";

export async function generateStaticParams() {
  const data = await client.fetch(ALL_SLUGS_QUERY, {}, { perspective: 'published' });
  const slugs = data?.services?.filter((slug: string | null): slug is string => !!slug).map((slug: string) => ({ slug })) || [];

  if (slugs.length === 0) {
    return [{ slug: 'example-service' }];
  }

  return slugs;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  'use cache';
  const { slug } = await params;
  const { data: service } = await sanityFetch({
    query: SERVICE_BY_SLUG_QUERY,
    params: { slug },
    stega: false,
    perspective: 'published',
  });

  if (!service) return { title: "Not found" };

  return {
    title: service.seo?.metaTitle || service.title,
    description: service.seo?.metaDescription || service.summary,
  };
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={<div>Loading Post Details page...</div>}>
      <ServiceDynamic params={params} />
    </Suspense>
  );
}

async function ServiceDynamic({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <ServiceCached slug={slug} />;
}

async function ServiceCached({ slug }: { slug: string }) {
  'use cache';
  const { data: service } = await sanityFetch({
    query: SERVICE_BY_SLUG_QUERY,
    params: { slug },
    stega: true,
    perspective: 'published',
  });

  if (!service) {
    notFound();
  }

  return (
    <main className="flex-1">
      <section className="py-12 bg-black text-white">
        <div className="max-w-7xl mx-auto px-6">
          <nav className="text-sm text-gray-400 mb-6">
            <a href="/services" className="hover:text-accent">
              Services
            </a>
          </nav>
          <h1 className="text-4xl font-bold">{service.title}</h1>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 py-24 grid grid-cols-1 md:grid-cols-3 gap-12">
        <div className="md:col-span-2">
          <div className="mb-8 h-96 bg-gray-300 rounded"></div>
          {service.body && <PortableTextRenderer content={service.body} />}
        </div>

        {service.usedBy && service.usedBy.length > 0 && (
          <div>
            <h3 className="text-xl font-bold mb-6">Used By</h3>
            <div className="space-y-6">
              {service.usedBy.map((industry: any) => (
                <Card
                  key={industry._id}
                  href={`/industries/${industry.slug.current}`}
                  title={industry.title}
                  summary={industry.summary}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
