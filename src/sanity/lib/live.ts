import {
  defineLive,
  resolvePerspectiveFromCookies,
  type LivePerspective,
} from "next-sanity/live";
 
import { cookies, draftMode } from "next/headers";
import { client } from "./client";
 
// Read the existing Sanity token
const token = process.env.SANITY_API_READ_TOKEN;
 
if (!token) {
  throw new Error("Missing SANITY_API_READ_TOKEN");
}
 
// Configure Sanity Live
export const { sanityFetch, SanityLive } = defineLive({
  client,
  serverToken: token,
  browserToken: token,
  strict: true,
});
 
// Options passed from dynamic components
// into cached components
export interface DynamicFetchOptions {
  perspective: LivePerspective;
  stega: boolean;
}
 
// Resolve request-specific settings OUTSIDE
// the "use cache" boundary
export async function getDynamicFetchOptions(): Promise<DynamicFetchOptions> {
  const { isEnabled: isDraftMode } = await draftMode();
 
  // Normal published website
  if (!isDraftMode) {
    return {
      perspective: "published",
      stega: false,
    };
  }
 
  // Draft / preview mode
  const jar = await cookies();
 
  const perspective = await resolvePerspectiveFromCookies({
    cookies: jar,
  });
 
  return {
    perspective: perspective ?? "drafts",
    stega: true,
  };
}