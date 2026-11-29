"use client";

import { useState } from "react";
import Link from "next/link";
import { SanityImage } from "./sanity-image";

interface Industry {
  _id: string;
  _type: string;
  title: string;
  slug: { current: string };
  summary: string;
  heroImage: unknown;
  featured: boolean;
}

interface Category {
  _id: string;
  _type: string;
  title: string;
  slug: { current: string };
  summary: string;
  image: unknown;
  order: number;
  industries: Industry[];
}

export function CategoriesAccordion({
  categories,
}: {
  categories: Category[];
}) {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <div className="space-y-4">
      {categories.map((category) => (
        <div key={category._id} className="border border-gray-200">
          <button
            onClick={() =>
              setOpenId(openId === category._id ? null : category._id)
            }
            className="w-full px-6 py-4 flex justify-between items-center hover:bg-gray-50 transition-colors text-left"
          >
            <h3 className="font-semibold text-lg">{category.title}</h3>
            <span className="text-2xl text-accent">
              {openId === category._id ? "−" : "+"}
            </span>
          </button>

          {openId === category._id && (
            <div className="border-t border-gray-200 px-6 py-4 bg-gray-50">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {category.industries.map((industry) => (
                  <Link
                    key={industry._id}
                    href={`/industries/${industry.slug.current}`}
                    className="group"
                  >
                    <div className="mb-2 h-32 rounded overflow-hidden">
                      <SanityImage
                        src={industry.heroImage}
                        width={400}
                        height={128}
                        alt={industry.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                      />
                    </div>
                    <h4 className="font-semibold group-hover:text-accent transition-colors">
                      {industry.title}
                    </h4>
                    <p className="text-sm text-gray-600 mt-1">
                      {industry.summary}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
