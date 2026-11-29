import { notFound } from "next/navigation";
import { sanityFetch } from "@/sanity/lib/fetch";
import { INDUSTRY_BY_SLUG_QUERY, ALL_SLUGS_QUERY } from "@/sanity/lib/queries";
import { PortableTextRenderer } from "@/components/portable-text";
import { Card } from "@/components/card";
import { Suspense } from "react";

export async function generateStaticParams() {
  const data = (await sanityFetch({ query: ALL_SLUGS_QUERY })) as any;
  return data?.industries?.map((slug: string) => ({ slug })) || [];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  'use cache';
  const { slug } = await params;

  const industry = (await sanityFetch({
    query: INDUSTRY_BY_SLUG_QUERY,
    params: { slug },
  })) as any;

  if (!industry) return { title: "Not found" };

  return {
    title: industry.seo?.metaTitle || industry.title,
    description: industry.seo?.metaDescription || industry.summary,
  };
}

export default async function IndustryDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={<div>Loading Industries page...</div>}>
      <IndustryContent params={params} />
    </Suspense>
  )
}

async function IndustryContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  const industry = (await sanityFetch({
    query: INDUSTRY_BY_SLUG_QUERY,
    params: { slug },
  })) as any;

  if (!industry) {
    notFound();
  }

  return (
    <main className="flex-1">
      <section className="py-12 bg-black text-white">
        <div className="max-w-7xl mx-auto px-6">
          <nav className="text-sm text-gray-400 mb-6">
            <a href="/industries" className="hover:text-accent">
              Industries
            </a>
            {industry.category && (
              <>
                <span className="mx-2">/</span>
                <span>{industry.category.title}</span>
                <span className="mx-2">/</span>
              </>
            )}
          </nav>
          <h1 className="text-4xl font-bold">{industry.title}</h1>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 py-24 grid grid-cols-1 md:grid-cols-3 gap-12">
        <div className="md:col-span-2">
          <div className="mb-8 h-96 bg-gray-300 rounded"></div>
          {industry.body && <PortableTextRenderer content={industry.body} />}
        </div>

        {industry.relatedServices && industry.relatedServices.length > 0 && (
          <div>
            <h3 className="text-xl font-bold mb-6">Related Services</h3>
            <div className="space-y-6">
              {industry.relatedServices.map((service: any) => (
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
