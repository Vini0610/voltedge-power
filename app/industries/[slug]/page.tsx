import { notFound } from "next/navigation";
import { sanityFetch } from "@/sanity/lib/live";
import { client } from "@/sanity/lib/client";
import { INDUSTRY_BY_SLUG_QUERY, ALL_SLUGS_QUERY } from "@/sanity/lib/queries";
import { PortableTextRenderer } from "@/components/portable-text";
import { Card } from "@/components/card";
import { Suspense } from "react";

export async function generateStaticParams() {
  const data = await client.fetch(ALL_SLUGS_QUERY, {}, { perspective: 'published' });
  const slugs = data?.industries?.filter((slug: string | null): slug is string => !!slug).map((slug: string) => ({ slug })) || [];

  if (slugs.length === 0) {
    return [{ slug: 'example-industry' }];
  }

  return slugs;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  'use cache';
  const { slug } = await params;

  const { data: industry } = await sanityFetch({
    query: INDUSTRY_BY_SLUG_QUERY,
    params: { slug },
    stega: false,
    perspective: 'published',
  });

  if (!industry) return { title: "Not found" };

  return {
    title: (industry as any)?.seo?.metaTitle || (industry as any)?.title,
    description: (industry as any)?.seo?.metaDescription || (industry as any)?.summary,
  };
}

export default async function IndustryDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={<div>Loading Industries page...</div>}>
      <IndustryDynamic params={params} />
    </Suspense>
  );
}

async function IndustryDynamic({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <IndustryCached slug={slug} />;
}

async function IndustryCached({ slug }: { slug: string }) {
  'use cache';
  const { data: industry } = await sanityFetch({
    query: INDUSTRY_BY_SLUG_QUERY,
    params: { slug },
    stega: true,
    perspective: 'published',
  });

  if (!industry) {
    notFound();
  }

  const typedIndustry = industry as any;

  return (
    <main className="flex-1">
      <section className="py-12 bg-black text-white">
        <div className="max-w-7xl mx-auto px-6">
          <nav className="text-sm text-gray-400 mb-6">
            <a href="/industries" className="hover:text-accent">
              Industries
            </a>
            {typedIndustry.category && (
              <>
                <span className="mx-2">/</span>
                <span>{typedIndustry.category.title}</span>
                <span className="mx-2">/</span>
              </>
            )}
          </nav>
          <h1 className="text-4xl font-bold">{typedIndustry.title}</h1>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 py-24 grid grid-cols-1 md:grid-cols-3 gap-12">
        <div className="md:col-span-2">
          <div className="mb-8 h-96 bg-gray-300 rounded"></div>
          {typedIndustry.body && <PortableTextRenderer content={typedIndustry.body} />}
        </div>

        {typedIndustry.relatedServices && typedIndustry.relatedServices.length > 0 && (
          <div>
            <h3 className="text-xl font-bold mb-6">Related Services</h3>
            <div className="space-y-6">
              {typedIndustry.relatedServices.map((service: any) => (
                <Card
                  key={service._id}
                  href={`/services/${service.slug.current}`}
                  title={service.title}
                  summary={service.summary}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
