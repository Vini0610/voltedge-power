import { Suspense } from 'react';
import { sanityFetch } from "@/sanity/lib/live";
import { INDUSTRY_CATEGORIES_WITH_INDUSTRIES_QUERY } from "@/sanity/lib/queries";
import { Card } from "@/components/card";

export const metadata = {
  title: "Industries",
  description: "Explore our industry solutions",
};

export default async function IndustriesPage() {
  return (
    <Suspense fallback={<div>Loading Industries page...</div>}>
      <IndustriesCached />
    </Suspense>
  );
}

async function IndustriesCached() {
  'use cache';
  const { data: categories } = await sanityFetch({
    query: INDUSTRY_CATEGORIES_WITH_INDUSTRIES_QUERY,
    stega: false,
    perspective: 'published',
  });

  return (
    <main className="flex-1">
      <section className="py-12 bg-black text-white">
        <div className="max-w-7xl mx-auto px-6">
          <h1 className="text-4xl font-bold">Industries</h1>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          {categories?.map((category: any) => (
            <div key={category._id} className="mb-20">
              <h2 className="text-3xl font-bold mb-8">{category.title}</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {category.industries?.map((industry: any) => (
                  <Card
                    key={industry._id}
                    href={`/industries/${industry.slug.current}`}
                    title={industry.title}
                    summary={industry.summary}
                    image={industry.heroImage}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
