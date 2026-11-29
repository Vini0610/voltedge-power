import Link from "next/link";
import { notFound } from "next/navigation";
import { sanityFetch } from "@/sanity/lib/live";
import { LOCATION_BY_SLUG_QUERY, ALL_SLUGS_QUERY } from "@/sanity/lib/queries";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const { data: slugs } = await sanityFetch({
    query: ALL_SLUGS_QUERY,
    stega: false,
    perspective: "published",
  });

  return (
    (slugs as any)?.locations?.map((slug: string) => ({
      slug,
    })) ?? []
  );
}

export default async function LocationPage({ params }: Props) {
  const { slug } = await params;
  const { data: location } = await sanityFetch({
    query: LOCATION_BY_SLUG_QUERY,
    params: { slug },
    stega: true,
    perspective: "published",
  });

  if (!location) {
    notFound();
  }

  const loc = location as any;

  return (
    <main className="min-h-screen bg-white">
      <div className="max-w-4xl mx-auto px-6 py-16">
        <Link href="/locations" className="text-accent hover:underline mb-8 inline-block">
          Back to locations
        </Link>

        <h1 className="text-5xl font-bold mb-2">{loc.name}</h1>

        {loc.city && (
          <p className="text-xl text-gray-600 mb-8">
            {loc.city}
            {loc.country && `, ${loc.country}`}
          </p>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
          <div>
            <h2 className="text-2xl font-semibold mb-6">Contact Information</h2>
            {loc.address && (
              <div className="mb-6">
                <p className="text-gray-600 text-sm uppercase tracking-wide mb-2">
                  Address
                </p>
                <p className="text-lg">{loc.address}</p>
              </div>
            )}
            {loc.phone && (
              <div className="mb-6">
                <p className="text-gray-600 text-sm uppercase tracking-wide mb-2">
                  Phone
                </p>
                <a
                  href={`tel:${loc.phone}`}
                  className="text-lg text-accent hover:underline"
                >
                  {loc.phone}
                </a>
              </div>
            )}
            {loc.email && (
              <div className="mb-6">
                <p className="text-gray-600 text-sm uppercase tracking-wide mb-2">
                  Email
                </p>
                <a
                  href={`mailto:${loc.email}`}
                  className="text-lg text-accent hover:underline"
                >
                  {loc.email}
                </a>
              </div>
            )}
          </div>

          {loc.services && loc.services.length > 0 && (
            <div>
              <h2 className="text-2xl font-semibold mb-6">Services</h2>
              <ul className="space-y-3">
                {loc.services.map((service: any) => (
                  <li key={service._id}>
                    <Link
                      href={`/services/${service.slug?.current}`}
                      className="text-lg text-accent hover:underline"
                    >
                      {service.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
