import Link from "next/link";

interface CardProps {
  href: string;
  title: string;
  summary: string;
  image?: any;
}

export function Card({ href, title, summary, image }: CardProps) {
  return (
    <Link href={href} className="group">
      <div className="mb-4 h-48 bg-gray-300 rounded group-hover:bg-gray-400 transition-colors"></div>
      <h3 className="text-lg font-semibold group-hover:text-accent transition-colors">
        {title}
      </h3>
      <p className="text-gray-600 mt-2 line-clamp-2">{summary}</p>
    </Link>
  );
}
