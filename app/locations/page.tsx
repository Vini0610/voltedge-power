import Link from "next/link";
import { sanityFetch } from "@/sanity/lib/live";
import { LOCATIONS_LIST_QUERY } from "@/sanity/lib/queries";
import { Suspense } from "react";

export default async function LocationsPage() {
  
    return (
      <Suspense fallback={<div>Loading Industries page...</div>}>
        <LocationCached />
      </Suspense>
    );
  }
  
  async function LocationCached() {
  'use cache';

  const { data: locations } = await sanityFetch({
    query: LOCATIONS_LIST_QUERY,
    stega: true,
    perspective: "published",
  });

  const locationsByCountry = (locations as any[]).reduce(
    (acc: Record<string, any[]>, location) => {
      const country = location.country || "Other";
      if (!acc[country]) acc[country] = [];
      acc[country].push(location);
      return acc;
    },
    {}
  );

  const sortedCountries = Object.keys(locationsByCountry).sort();

  return (
    <main className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <h1 className="text-5xl font-bold mb-4">Locations</h1>
        <p className="text-lg text-gray-600 mb-12">
          Find our offices worldwide
        </p>

        {sortedCountries.map((country) => (
          <div key={country} className="mb-16">
            <h2 className="text-3xl font-semibold mb-8 pb-4 border-b-2 border-gray-200">
              {country}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {locationsByCountry[country].map((location: any) => (
                <div
                  key={location._id}
                  className="p-6 border border-gray-200 rounded-lg hover:shadow-lg transition-shadow"
                >
                  <Link
                    href={`/locations/${location.slug?.current}`}
                    className="text-xl font-semibold mb-2 hover:text-accent transition-colors inline-block"
                  >
                    {location.name}
                  </Link>
                  {location.city && (
                    <p className="text-gray-600 mb-1">{location.city}</p>
                  )}
                  {location.address && (
                    <p className="text-sm text-gray-500 mb-3">{location.address}</p>
                  )}
                  {location.phone && (
                    <p className="text-sm mb-1">
                      <a
                        href={`tel:${location.phone}`}
                        className="text-accent hover:underline"
                      >
                        {location.phone}
                      </a>
                    </p>
                  )}
                  {location.email && (
                    <p className="text-sm mb-3">
                      <a
                        href={`mailto:${location.email}`}
                        className="text-accent hover:underline"
                      >
                        {location.email}
                      </a>
                    </p>
                  )}
                  {location.services && location.services.length > 0 && (
                    <div className="mt-4 pt-4 border-t border-gray-100">
                      <p className="text-xs font-semibold text-gray-500 mb-2">
                        SERVICES
                      </p>
                      <ul className="text-sm text-gray-600 space-y-1">
                        {location.services.map((service: any) => (
                          <li key={service._id}>{service.title}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
