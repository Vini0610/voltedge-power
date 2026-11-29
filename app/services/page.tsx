import { Suspense } from 'react';
import { sanityFetch } from "@/sanity/lib/live";
import { SERVICES_LIST_QUERY } from "@/sanity/lib/queries";
import { Card } from "@/components/card";

export const metadata = {
  title: "Services",
  description: "Explore our services",
};

export default async function ServicesPage() {
  return (
    <Suspense fallback={<div>Loading Service page...</div>}>
      <ServicesCached />
    </Suspense>
  );
}

async function ServicesCached() {
  'use cache';
  const { data: services } = await sanityFetch({
    query: SERVICES_LIST_QUERY,
    stega: false,
    perspective: 'published',
  });

  return (
    <main className="flex-1">
      <section className="py-12 bg-black text-white">
        <div className="max-w-7xl mx-auto px-6">
          <h1 className="text-4xl font-bold">Services</h1>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services?.map((service: any) => (
              <Card
                key={service._id}
                href={`/services/${service.slug.current}`}
                title={service.title}
                summary={service.summary}
                image={service.image}
              />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
