import { notFound } from "next/navigation";
import Link from "next/link";
import { sanityFetch } from "@/sanity/lib/live";
import { client } from "@/sanity/lib/client";
import { POST_BY_SLUG_QUERY, ALL_SLUGS_QUERY, POSTS_LIST_QUERY } from "@/sanity/lib/queries";
import { PortableTextRenderer } from "@/components/portable-text";
import { Card } from "@/components/card";
import { Suspense } from "react";

export async function generateStaticParams() {
  const data = await client.fetch(ALL_SLUGS_QUERY, {}, { perspective: 'published' });
  const slugs = data?.posts?.filter((slug: string | null): slug is string => !!slug).map((slug: string) => ({ slug })) || [];

  if (slugs.length === 0) {
    return [{ slug: 'example-post' }];
  }

  return slugs;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  'use cache';
  const { slug } = await params;
  const { data: post } = await sanityFetch({
    query: POST_BY_SLUG_QUERY,
    params: { slug },
    stega: false,
    perspective: 'published',
  });

  if (!post) return { title: "Not found" };

  return {
    title: post.seo?.metaTitle || post.title,
    description: post.seo?.metaDescription || post.excerpt,
  };
}

export default async function PostDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={<div>Loading Post Details page...</div>}>
      <PostDynamic params={params} />
    </Suspense>
  );
}

async function PostDynamic({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <PostCached slug={slug} />;
}

async function PostCached({ slug }: { slug: string }) {
  'use cache';
  const { data: post } = await sanityFetch({
    query: POST_BY_SLUG_QUERY,
    params: { slug },
    stega: true,
    perspective: 'published',
  });

  if (!post) {
    notFound();
  }

  const { data: allPosts } = await sanityFetch({
    query: POSTS_LIST_QUERY,
    stega: true,
    perspective: 'published',
  });

  const relatedPosts = allPosts
    ?.filter((p: any) => p._id !== post._id)
    .slice(0, 3) || [];

  return (
    <main className="flex-1">
      <section className="py-12 bg-black text-white">
        <div className="max-w-7xl mx-auto px-6">
          <nav className="text-sm text-gray-400 mb-6">
            <Link href="/news" className="hover:text-accent">
              News
            </Link>
          </nav>
          <h1 className="text-4xl font-bold mb-4">{post.title}</h1>
          <div className="text-gray-400">
            {post.publishedAt && (
              <p>{new Date(post.publishedAt).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}</p>
            )}
            {post.author && <p className="mt-2">{post.author.name}</p>}
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 py-24">
        <div className="mb-8 h-96 bg-gray-300 rounded"></div>
        {post.body && <PortableTextRenderer content={post.body} />}
      </div>

      {relatedPosts.length > 0 && (
        <section className="py-24 bg-gray-50">
          <div className="max-w-7xl mx-auto px-6">
            <h3 className="text-3xl font-bold mb-12">Related Posts</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {relatedPosts.map((p: any) => (
                <Card
                  key={p._id}
                  href={`/news/${p.slug.current}`}
                  title={p.title}
                  summary={p.excerpt || ""}
                />
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
