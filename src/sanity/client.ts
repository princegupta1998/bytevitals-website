import { createClient, type QueryParams } from "next-sanity";
import { apiVersion, dataset, projectId, sanityConfigured } from "./env";

/** Cache tag used for every Sanity query; the publish webhook clears it. */
export const SANITY_TAG = "sanity";

export const client = sanityConfigured
  ? createClient({ projectId, dataset, apiVersion, useCdn: false, perspective: "published" })
  : null;

/**
 * Fetch from Sanity with Next.js caching: results are cached and refreshed
 * every hour, or instantly when the /api/revalidate webhook fires on publish.
 * Returns null (instead of throwing) if Sanity is not set up or unreachable,
 * so a CMS outage never takes the website down.
 */
export async function sanityFetch<T>(query: string, params: QueryParams = {}): Promise<T | null> {
  if (!client) return null;
  try {
    return await client.fetch<T>(query, params, { next: { revalidate: 3600, tags: [SANITY_TAG] } });
  } catch (e) {
    console.error("[sanity] fetch failed:", e instanceof Error ? e.message : e);
    return null;
  }
}
