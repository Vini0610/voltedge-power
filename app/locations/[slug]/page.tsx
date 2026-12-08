import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { sanityFetch } from "@/sanity/lib/live";
import { LOCATION_BY_SLUG_QUERY, ALL_SLUGS_QUERY } from "@/sanity/lib/queries";
import { getGbpData, directionsUrl, mapEmbedUrl, type GbpData } from "@/lib/google-places";

type Props = {
  params: Promise<{ slug: string }>;
};

export const instant = false;

export async function generateStaticParams() {
  'use cache'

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

function buildLocalBusinessSchema(loc: any, gbpData: GbpData | null) {
  const schema: Record<string, any> = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: loc.name,
  };

  if (loc.phone) {
    schema.telephone = loc.phone;
  }

  if (loc.email) {
    schema.email = loc.email;
  }

  if (loc.address || loc.city || loc.region || loc.country) {
    const address: Record<string, any> = {
      '@type': 'PostalAddress',
    };
    if (loc.address) address.streetAddress = loc.address;
    if (loc.city) address.addressLocality = loc.city;
    if (loc.region) address.addressRegion = loc.region;
    if (loc.country) address.addressCountry = loc.country;
    schema.address = address;
  }

  if (loc.geo?.lat !== undefined && loc.geo?.lng !== undefined) {
    schema.geo = {
      '@type': 'GeoCoordinates',
      latitude: loc.geo.lat,
      longitude: loc.geo.lng,
    };
  }

  if (gbpData?.mapsUrl) {
    schema.hasMap = gbpData.mapsUrl;
  }

  if (gbpData?.rating !== undefined && gbpData?.ratingCount !== undefined) {
    schema.aggregateRating = {
      '@type': 'AggregateRating',
      ratingValue: gbpData.rating,
      reviewCount: gbpData.ratingCount,
    };
  }

  return schema;
}

export default async function LocationPage({ params }: Props) {
  'use cache'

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
  const gbpData = await getGbpData(loc.googlePlaceId);

  const schema = buildLocalBusinessSchema(loc, gbpData);
  const jsonLdScript = JSON.stringify(schema).replace(/</g, '\\u003c');

  return (
    <main className="min-h-screen bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript }} />
      <div className="bg-[#10222a] text-white py-12">
        <div className="max-w-4xl mx-auto px-6">
          <Link href="/locations" className="text-[#FFC20E] hover:underline mb-6 inline-block">
            ← Back to locations
          </Link>

          <h1 className="text-5xl font-bold mb-4">{loc.name}</h1>

          {loc.services && loc.services.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-6">
              {loc.services.map((service: any) => (
                <Link
                  key={service._id}
                  href={`/services/${service.slug?.current}`}
                  className="inline-block bg-[#FFC20E] text-[#10222a] px-3 py-1 rounded text-sm font-semibold hover:bg-opacity-90"
                >
                  {service.title}
                </Link>
              ))}
            </div>
          )}

          {loc.address && (
            <p className="text-lg mb-2">{loc.address}</p>
          )}

          {loc.phone && (
            <a href={`tel:${loc.phone}`} className="text-[#FFC20E] hover:underline">
              {loc.phone}
            </a>
          )}

          <Suspense fallback={null}>
            <GbpStatus googlePlaceId={loc.googlePlaceId} />
          </Suspense>

          <div className="flex gap-4 mt-8">
            <a
              href={directionsUrl({
                placeId: loc.googlePlaceId,
                lat: loc.geo?.lat,
                lng: loc.geo?.lng,
                address: loc.address,
              })}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#FFC20E] text-[#10222a] px-6 py-2 rounded font-semibold hover:bg-opacity-90"
            >
              Get directions
            </a>
            <a
              href={`/contact?location=${loc.slug?.current}`}
              className="border-2 border-[#FFC20E] text-[#FFC20E] px-6 py-2 rounded font-semibold hover:bg-[#FFC20E] hover:text-[#10222a] transition-colors"
            >
              Contact this location
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-2xl font-semibold mb-6">Hours</h2>
            <Suspense fallback={<HoursFallback sanityHours={loc.hours} />}>
              <HoursTable googlePlaceId={loc.googlePlaceId} sanityHours={loc.hours} />
            </Suspense>
          </div>

          <div>
            <h2 className="text-2xl font-semibold mb-6">Map</h2>
            <Suspense fallback={<MapPlaceholder />}>
              <MapEmbed
                googlePlaceId={loc.googlePlaceId}
                lat={loc.geo?.lat}
                lng={loc.geo?.lng}
                address={loc.address}
              />
            </Suspense>
          </div>
        </div>
      </div>
    </main>
  );
}

async function GbpStatus({ googlePlaceId }: { googlePlaceId?: string }) {
  'use cache'
  const gbpData = await getGbpData(googlePlaceId);

  if (!gbpData || gbpData.rating === undefined) {
    return null;
  }

  return (
    <div className="mt-6 flex items-center gap-4">
      {gbpData.openNow !== undefined && (
        <span className={gbpData.openNow ? "text-green-400" : "text-red-400"}>
          {gbpData.openNow ? "Open now" : "Closed now"}
        </span>
      )}
      {gbpData.rating && gbpData.ratingCount !== undefined && (
        <span className="text-white">
          ★ {gbpData.rating} ({gbpData.ratingCount} reviews)
        </span>
      )}
    </div>
  );
}

async function HoursTable({
  googlePlaceId,
  sanityHours,
}: {
  googlePlaceId?: string;
  sanityHours?: any[];
}) {
  'use cache'
  const gbpData = await getGbpData(googlePlaceId);
  const hours = gbpData?.hours || [];
  const isFromGbp = hours.length > 0;

  const displayHours = isFromGbp
    ? hours
    : (sanityHours || []).map((h: any) => ({
        day: h.day?.[0]?.toUpperCase() + h.day?.slice(1) || "Unknown",
        text: h.open && h.close ? `${h.open} – ${h.close}` : "Closed",
      }));

  const daysOfWeek = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
  const hoursMap = new Map(displayHours.map((h: any) => [h.day.toLowerCase(), h]));

  return (
    <div>
      <table className="w-full text-sm">
        <tbody>
          {daysOfWeek.map((day) => {
            const dayHours = hoursMap.get(day.toLowerCase());
            return (
              <tr key={day} className="border-b border-gray-200">
                <td className="py-2 font-semibold text-gray-700">{day}</td>
                <td className="py-2 text-gray-600">{dayHours?.text || "Closed"}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <p className="text-xs text-gray-500 mt-4">
        Hours from {isFromGbp ? "Google Business Profile" : "Sanity"}
      </p>
    </div>
  );
}

function HoursFallback({ sanityHours }: { sanityHours?: any[] }) {
  const daysOfWeek = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
  const hoursMap = new Map(
    (sanityHours || []).map((h: any) => [h.day?.toLowerCase() || "", h])
  );

  return (
    <div>
      <table className="w-full text-sm">
        <tbody>
          {daysOfWeek.map((day) => {
            const dayHours = hoursMap.get(day.toLowerCase());
            return (
              <tr key={day} className="border-b border-gray-200">
                <td className="py-2 font-semibold text-gray-700">{day}</td>
                <td className="py-2 text-gray-600">
                  {dayHours?.open && dayHours?.close ? `${dayHours.open} – ${dayHours.close}` : "Closed"}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <p className="text-xs text-gray-500 mt-4">Hours from Sanity</p>
    </div>
  );
}

async function MapEmbed({
  googlePlaceId,
  lat,
  lng,
  address,
}: {
  googlePlaceId?: string;
  lat?: number;
  lng?: number;
  address?: string;
}) {
  'use cache'
  const embedUrl = mapEmbedUrl({ placeId: googlePlaceId, lat, lng, address });

  if (!embedUrl) {
    return <MapPlaceholder />;
  }

  return (
    <iframe
      width="100%"
      height="400"
      style={{ border: 0 }}
      loading="lazy"
      src={embedUrl}
      title="Location map"
    />
  );
}

function MapPlaceholder() {
  return (
    <div className="w-full h-96 bg-gray-200 rounded flex items-center justify-center text-gray-500">
      Map unavailable
    </div>
  );
}
