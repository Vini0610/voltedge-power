import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { sanityFetch } from "@/sanity/lib/fetch";
import { SETTINGS_QUERY } from "@/sanity/lib/queries";
import type { SiteSettings } from "../sanity.types";


export default async function SiteChrome({
    children,
}: {
    children: React.ReactNode;
}) {
    const settings = (await sanityFetch({
        query: SETTINGS_QUERY,
    })) as SiteSettings | null;

    return (
        <>
            <Header settings={settings} />
            {children}
            <Footer settings={settings} />
        </>
    );
}
