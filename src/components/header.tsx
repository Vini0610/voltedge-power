import Link from "next/link";
import type { SiteSettings } from "../../sanity.types";

export function Header({ settings }: { settings: SiteSettings | null }) {
  const getHref = (link: any) => {
    if (link.linkType === "external") {
      return link.externalUrl || "";
    }
    if (link.internalRef?._type === "industry") {
      return `/industries/${link.label?.toLowerCase().replace(/\s+/g, "-") || ""}`;
    }
    if (link.internalRef?._type === "service") {
      return `/services/${link.label?.toLowerCase().replace(/\s+/g, "-") || ""}`;
    }
    if (link.internalRef?._type === "post") {
      return `/news/${link.label?.toLowerCase().replace(/\s+/g, "-") || ""}`;
    }
    return "/";
  };

  return (
    <header className="border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="font-semibold text-lg">
          {settings?.title || ""}
        </Link>

        <nav className="hidden md:flex gap-8">
          {settings?.navItems?.map((item: any) => (
            <Link
              key={item.label}
              href={getHref(item.link)}
              target={
                item.link.linkType === "external" ? "_blank" : undefined
              }
              rel={
                item.link.linkType === "external"
                  ? "noopener noreferrer"
                  : undefined
              }
              className="text-sm hover:text-accent transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/contact"
          className="bg-black text-white px-4 py-2 rounded text-sm hover:bg-gray-800 transition-colors"
        >
          Contact
        </Link>
      </div>
    </header>
  );
}
