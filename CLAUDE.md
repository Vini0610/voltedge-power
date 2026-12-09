# VoltEdge Power
Corporate site modelled on ips.co structure (fictional brand, own copy, placeholder images; never copy IPS text/logos/photos).
Goal: demonstrate Sanity end to end. Next.js (App Router, TS, Tailwind) + Sanity Studio (standalone).

## Rules
- Work one phase at a time. Stop at the checkpoint and say how to verify. Be brief.
- Check current docs before using a Sanity API you're unsure of: `npx sanity@latest docs search "<topic>"`. Versions move weekly; don't assume.
- Server Components by default; "use client" only for accordion, mobile menu, forms, search box.
- Reads go through src/sanity/lib/client.ts; queries only in src/sanity/lib/queries.ts using defineQuery.
- Tokens are server-only, never NEXT_PUBLIC. No hard-coded site content.
- Windows machine. If npm fails with EPERM, stop and tell me.
- After each task add one line: "Sanity concept used: <concept> in <file>".

## Existing Sanity setup (reuse, do not recreate)
projectId: 5k5jqw1u, dataset: production, apiVersion: 2025-01-01 (pinned).
Earlier practice Studio at C:\Users\vinisha.ravishankar\voltedge_ips (read-only reference): schemaTypes industryCategory, industry already written there. Copy and extend them.

## .env.local
NEXT_PUBLIC_SANITY_PROJECT_ID, NEXT_PUBLIC_SANITY_DATASET=production, NEXT_PUBLIC_SANITY_API_VERSION=2025-01-01,
NEXT_PUBLIC_SANITY_STUDIO_URL=http://localhost:3333,
SANITY_API_READ_TOKEN, SANITY_API_WRITE_TOKEN, SANITY_REVALIDATE_SECRET (all server-only; leave empty until needed).
SANITY_WEBHOOK_SECRET (server-only; shared secret for verifying Sanity webhooks to /api/gbp/sync). The sync route also uses SANITY_API_WRITE_TOKEN (server-only) to write sync status back.

## Content model
Singletons: siteSettings, homePage.
Objects: seo{metaTitle<=60 warn, metaDescription<=160 warn, ogImage, noIndex}; cta{label, linkType internal|external, internalRef->industry|service|post, externalUrl (conditional on linkType)}; link (same idea); portableText = array of block (h2/h3/blockquote, lists, strong/em/code, link annotation), image (alt required, caption), callout{tone,text}, ctaBlock{cta}.
Documents:
- siteSettings: title, logo, phone, email, social[]{platform,url}, navItems[]{label,link}, footerColumns[]{title,links[]}, defaultSeo
- homePage (groups Hero|Sections|SEO): hero{headline,subline,image,cta}, allInOne{title,text,image,cta}, roadmapSteps[]{title, ref->service}, categories[]->industryCategory, featuredNews[]->post (max 3, unique), contactBand{title,text,cta}, seo
- industryCategory: title, slug, summary, image, order
- industry: title, slug, category->industryCategory (required, strong), summary, heroImage, body(portableText), relatedServices[]->service (unique), featured, seo
- service: title, slug, summary, image, body, seo
- post (groups Content|Meta|SEO): title, slug(unique, source title), publishedAt (initialValue now), mainImage (alt required), excerpt<=200, body, author->author, tags string[], featured, seo
- author: name, role, photo, bio
- location: name, slug, address, city, region, country, geo(geopoint), phone, email, googlePlaceId, gbpSyncStatus (read-only), gbpLastSyncedAt (read-only), services[]->service, hours[]{day,open,close}
- contactSubmission: name, email, company, message, submittedAt, status(new|handled), source (written by site; fields read-only in Studio)
All documents: validation, preview (select/prepare), icon, orderings where useful.

## Google Business Profile (POC)
- location.googlePlaceId (optional string) links a Sanity location to a GBP listing. Mock IDs look like MOCK_MELBOURNE.
- All GBP reads go through src/lib/google-places.ts getGbpData(placeId), which returns { rating, ratingCount, mapsUrl, openNow, hours[], phone, address } or null. Pages never call Google or the mock directly.
- GBP_MODE=mock reads fixtures from src/lib/gbp-mock.ts. GBP_MODE=live calls Places API (New). Both return the same shape.
- Sanity is the source of truth; GBP data only supplements it. If getGbpData returns null the page must still render from Sanity data.
- Server-only and cached. Never expose the Places key to the client.

### GBP sync (Sanity → GBP, mocked)
- Flow: location published in Sanity → webhook → POST /api/gbp/sync (verified with parseBody + SANITY_WEBHOOK_SECRET) → syncLocationToGbp(location) in src/lib/gbp-sync.ts → write gbpSyncStatus and gbpLastSyncedAt back to the location.
- syncLocationToGbp follows GBP_MODE. Mock mode builds the REAL Business Information API payload (title, phoneNumbers.primaryPhone, regularHours.periods, updateMask), logs it and returns { ok, syncedAt, payload }, but sends nothing to Google. Live mode throws "not implemented" (needs OAuth business.manage scope and Google API approval).
- Sanity remains the source of truth. The sync is one-way (Sanity → GBP).
- Loop prevention: writing the status fields must not re-trigger the sync. Skip syncing when only gbpSyncStatus/gbpLastSyncedAt changed, and filter the webhook accordingly.
- The route handler is server-only, never trusts the request body without signature verification, and never returns secrets or tokens in responses or logs.

## Studio structure (structure.ts)
Home page (singleton) · Site settings (singleton) · divider · Industries (grouped by category) · Services · News (All, Featured) · Locations · Authors · Contact submissions (read-only, newest first).
Hide singletons and contactSubmission from "Create" (document.newDocumentOptions); remove delete/duplicate on singletons.Studio runs standalone on :3333 (npm run studio); the app on :3000 (npm run dev).

## Pages
/ (hero, all-in-one, roadmap 01-02-03 big numbers, accordion of categories, latest news x3, contact band), /industries, /industries/[slug], /services, /services/[slug], /news, /news/[slug], /locations (distance search), /search?q=, /contact.
Look: dark hero, white sections, near-black text, accent #FFC20E, Inter, large numerals, thin dividers, arrow links.

## Phases (commit and tag after each)
P0 setup · P1 schema+structure · P2 seed data+GROQ · P3 client+typegen · P4 core pages · G1 schema+env · G2 helper+mock fixtures · G3 location page UI · G4 JSON-LD · G5 hardening. G0 (Google Cloud keys) only needed for live mode. · G6a GBP sync function+webhook route · G6b sync status fields+Studio display · P6 contact form … · P6 contact form (write token, server-only) · P7 live preview + visual editing (defineLive, draft mode, Presentation) · P11 deploy. 
Deferred if time runs out: P5 search/locations, P8 Studio customization, P9 workflows, P10 Functions/AI. 
