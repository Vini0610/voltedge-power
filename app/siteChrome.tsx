import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { sanityFetch } from "@/sanity/lib/live";
import { SETTINGS_QUERY } from "@/sanity/lib/queries";
import type { SiteSettings } from "../sanity.types";

interface SiteChromeProps {
    children: React.ReactNode;
}

export default async function SiteChrome({ children }: SiteChromeProps) {
    return <SiteChromeContent>{children}</SiteChromeContent>;
}

async function SiteChromeContent({ children }: SiteChromeProps) {
    'use cache';
    const { data: settings } = await sanityFetch({
        query: SETTINGS_QUERY,
        stega: false,
        perspective: 'published',
    });

    return (
        <>
            <Header settings={settings as SiteSettings | null} />
            {children}
            <Footer settings={settings as SiteSettings | null} />
        </>
    );
}
