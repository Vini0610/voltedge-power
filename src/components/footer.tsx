import Link from "next/link";
import type { SiteSettings } from "../../sanity.types";

export function Footer({ settings }: { settings: SiteSettings | null }) {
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
    <footer className="border-t border-gray-200 bg-black text-white mt-20">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {settings?.footerColumns?.map((column: any) => (
            <div key={column.title}>
              <h3 className="font-semibold mb-4">{column.title}</h3>
              <ul className="space-y-2">
                {column.links?.map((link: any) => (
                  <li key={link.label}>
                    <Link
                      href={getHref(link)}
                      target={
                        link.linkType === "external" ? "_blank" : undefined
                      }
                      rel={
                        link.linkType === "external"
                          ? "noopener noreferrer"
                          : undefined
                      }
                      className="text-sm text-gray-400 hover:text-accent transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-sm text-gray-400">
            {settings?.email && (
              <div>
                <a
                  href={`mailto:${settings.email}`}
                  className="hover:text-accent transition-colors"
                >
                  {settings.email}
                </a>
              </div>
            )}
            {settings?.phone && (
              <div>
                <a
                  href={`tel:${settings.phone}`}
                  className="hover:text-accent transition-colors"
                >
                  {settings.phone}
                </a>
              </div>
            )}
          </div>

          <div className="flex gap-4">
            {settings?.social?.map((link: any) => (
              <a
                key={link.platform}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-accent transition-colors"
                aria-label={link.platform}
              >
                {link.platform}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
