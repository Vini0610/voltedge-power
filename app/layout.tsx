import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { draftMode } from "next/headers";
import { VisualEditing } from "next-sanity/visual-editing";
import "./globals.css";
import { Suspense } from "react";
import SiteChrome from "./siteChrome";
import { SanityLive } from "@/sanity/lib/live";
import { DisableDraftMode } from "@/components/disable-draft-mode";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "VoltEdge Power",
  description: "Corporate solutions for modern challenges",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isEnabled: isDraftMode } = await draftMode();

  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-white text-black">
        <Suspense fallback={<div>Loading website...</div>}>
          <SiteChrome>{children}</SiteChrome>
        </Suspense>
        <SanityLive includeDrafts={isDraftMode} />
        {isDraftMode && (
          <>
            <VisualEditing />
            <DisableDraftMode />
          </>
        )}
      </body>

    </html>
  );
}
