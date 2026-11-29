import Link from "next/link";
import { SanityImage } from "./sanity-image";

interface CardProps {
  href: string;
  title: string;
  summary: string;
  image?: any;
}

export function Card({ href, title, summary, image }: CardProps) {
  return (
    <Link href={href} className="group">
      <div className="mb-4 h-48 rounded overflow-hidden">
        <SanityImage
          src={image}
          width={400}
          height={240}
          alt={image?.alt || title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform"
        />
      </div>
      <h3 className="text-lg font-semibold group-hover:text-accent transition-colors">
        {title}
      </h3>
      <p className="text-gray-600 mt-2 line-clamp-2">{summary}</p>
    </Link>
  );
}
