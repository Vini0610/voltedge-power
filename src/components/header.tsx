import Link from "next/link";
import { AppLink } from "./app-link";
import type { SiteSettings } from "../../sanity.types";

export function Header({ settings }: { settings: SiteSettings | null }) {
  return (
    <header className="border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="font-semibold text-lg">
          {settings?.title || ""}
        </Link>

        <nav className="hidden md:flex gap-8">
          {settings?.navItems?.map((item: any) => (
            <AppLink
              key={item.label}
              link={item.link}
              className="text-sm hover:text-accent transition-colors"
            >
              {item.label}
            </AppLink>
          ))}
        </nav>


      </div>
    </header>
  );
}
