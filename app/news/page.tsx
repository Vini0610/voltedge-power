import { Suspense } from 'react';
import { sanityFetch } from "@/sanity/lib/live";
import { POSTS_LIST_QUERY } from "@/sanity/lib/queries";
import Link from "next/link";

export const metadata = {
  title: "News",
  description: "Latest news and articles",
};

export default async function NewsPage() {
  return (
    <Suspense fallback={<div>Loading News page...</div>}>
      <NewsCached />
    </Suspense>
  );
}

async function NewsCached() {
  'use cache';
  const { data: posts } = await sanityFetch({
    query: POSTS_LIST_QUERY,
    stega: true,
    perspective: 'published',
  });

  return (
    <main className="flex-1">
      <section className="py-12 bg-black text-white">
        <div className="max-w-7xl mx-auto px-6">
          <h1 className="text-4xl font-bold">News</h1>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="space-y-8">
            {posts?.map((post: any) => (
              <Link
                key={post._id}
                href={`/news/${post.slug.current}`}
                className="block group border-b border-gray-200 pb-8 hover:pb-6 transition-all"
              >
                <div className="mb-4 h-48 bg-gray-300 rounded group-hover:bg-gray-400 transition-colors"></div>
                <h3 className="text-2xl font-semibold group-hover:text-accent transition-colors">
                  {post.title}
                </h3>
                {post.excerpt && <p className="text-gray-600 mt-2">{post.excerpt}</p>}
                <p className="text-sm text-gray-500 mt-4">
                  {post.publishedAt && new Date(post.publishedAt).toLocaleDateString()}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
