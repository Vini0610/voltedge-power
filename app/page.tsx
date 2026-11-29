import Link from "next/link";
import { draftMode } from "next/headers";
import { Suspense } from 'react';
import { sanityFetch , getDynamicFetchOptions, type DynamicFetchOptions} from "@/sanity/lib/live";
import { HOME_PAGE_QUERY, INDUSTRY_CATEGORIES_WITH_INDUSTRIES_QUERY } from "@/sanity/lib/queries";
import { CategoriesAccordion } from "@/components/categories-accordion";
import { AppLink } from "@/components/app-link";
import { SanityImage } from "@/components/sanity-image";

export default async function Home() {
  const { isEnabled: isDraftMode } = await draftMode();
 
  // Draft mode: resolve request-specific settings
  if (isDraftMode) {
    return (
      <Suspense fallback={<div>Loading Home page...</div>}>
        <DynamicHome />
      </Suspense>
    );
  }
 
  // Normal published website
  return (
    <HomeCached perspective="published" stega={false} />
  );
}
 
async function DynamicHome() {
  const { perspective, stega } = await getDynamicFetchOptions();
 
  return (
    <HomeCached
      perspective={perspective}
      stega={stega}
    />
  );
}
 
async function HomeCached({
  perspective,
  stega,
}: DynamicFetchOptions) {
  "use cache";

  const { data: homePage } = await sanityFetch({
    query: HOME_PAGE_QUERY,
    perspective,
    stega,
  });

  const { data: categories } = await sanityFetch({
    query: INDUSTRY_CATEGORIES_WITH_INDUSTRIES_QUERY,
    perspective,
    stega,
  });

  console.log("Home page data:", homePage);


  if (!homePage) {
    return <div>No home page content</div>;
  }

  const page = homePage as any;

  return (
    <main className="flex-1" key="home-main">
      {/* Hero */}
      {page.hero && (
        <section className="bg-black text-white py-24">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
                  {page.hero.headline}
                </h1>
                {page.hero.subline && (
                  <p className="text-xl text-gray-300 mb-8">
                    {page.hero.subline}
                  </p>
                )}
                {page.hero.cta && (
                  <AppLink
                    link={page.hero.cta}
                    className="inline-block bg-accent text-black px-8 py-3 font-semibold hover:bg-yellow-500 transition-colors"
                  >
                    {page.hero.cta.label}
                  </AppLink>
                )}
              </div>
              {page.hero.image ? (
                <div className="relative h-96 rounded overflow-hidden">
                  <SanityImage
                    src={page.hero.image}
                    width={600}
                    height={400}
                    alt={page.hero.image.alt || 'Hero'}
                    className="w-full h-full object-cover"
                  />
                </div>
              ) : (
                <div className="h-96 bg-gray-700 rounded"></div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* All In One */}
      {page.allInOne && (
        <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              {page.allInOne.image ? (
                <div className="relative h-96 rounded overflow-hidden">
                  <SanityImage
                    src={page.allInOne.image}
                    width={600}
                    height={400}
                    alt={page.allInOne.image.alt || 'All in One'}
                    className="w-full h-full object-cover"
                  />
                </div>
              ) : (
                <div className="h-96 bg-gray-300 rounded"></div>
              )}
              <div>
                <h2 className="text-4xl font-bold mb-6">
                  {page.allInOne.title}
                </h2>
                {page.allInOne.text && (
                  <p className="text-lg text-gray-700 mb-8">
                    {page.allInOne.text}
                  </p>
                )}
                {page.allInOne.cta && (
                  <AppLink
                    link={page.allInOne.cta}
                    className="inline-block bg-black text-white px-8 py-3 font-semibold hover:bg-gray-800 transition-colors"
                  >
                    {page.allInOne.cta.label}
                  </AppLink>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Roadmap */}
      {page.roadmapSteps && page.roadmapSteps.length > 0 && (
        <section className="py-24 bg-gray-50">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {page.roadmapSteps.map((step: any, index: number) => (
                <div key={step._key || index} className="text-center">
                  <div className="text-6xl font-bold text-accent mb-4">
                    {String(index + 1).padStart(2, "0")}
                  </div>
                  <h3 className="text-xl font-semibold">{step.title}</h3>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Categories Accordion */}
      {categories && categories.length > 0 && (
        <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="text-4xl font-bold mb-12">Featured Categories</h2>
            <CategoriesAccordion categories={categories as any} />
          </div>
        </section>
      )}

      {/* Featured News */}
      {page.featuredNews && page.featuredNews.length > 0 && (
        <section className="py-24 bg-gray-50">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="text-4xl font-bold mb-12">Latest News</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {page.featuredNews.map((post: any) => (
                <Link
                  key={post._id}
                  href={`/news/${post.slug?.current}`}
                  className="group"
                >
                  {post.mainImage ? (
                    <div className="relative h-48 rounded mb-4 overflow-hidden">
                      <SanityImage
                        src={post.mainImage}
                        width={400}
                        height={240}
                        alt={post.mainImage.alt || post.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                      />
                    </div>
                  ) : (
                    <div className="h-48 bg-gray-300 rounded mb-4 group-hover:bg-gray-400 transition-colors"></div>
                  )}
                  <h3 className="text-xl font-semibold mb-2 group-hover:text-accent transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-gray-600 mb-4">{post.excerpt}</p>
                  <p className="text-sm text-gray-500">
                    {post.publishedAt && new Date(post.publishedAt).toLocaleDateString()}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Contact Band */}
      {page.contactBand && (
        <section className="py-24 bg-black text-white">
          <div className="max-w-7xl mx-auto px-6 text-center">
            {page.contactBand.title && (
              <h2 className="text-4xl font-bold mb-6">
                {page.contactBand.title}
              </h2>
            )}
            {page.contactBand.text && (
              <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                {page.contactBand.text}
              </p>
            )}
            {page.contactBand.cta && (
              <AppLink
                link={page.contactBand.cta}
                className="inline-block bg-accent text-black px-8 py-3 font-semibold hover:bg-yellow-500 transition-colors"
              >
                {page.contactBand.cta.label}
              </AppLink>
            )}
          </div>
        </section>
      )}
    </main>
  );
}
