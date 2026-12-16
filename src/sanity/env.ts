/**
 * Sanity settings, read from environment variables (see .env.example).
 * When NEXT_PUBLIC_SANITY_PROJECT_ID is not set, the blog falls back to the
 * built-in posts in src/lib/posts.ts, so the site always builds and works.
 */
export const projectId = (process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "").trim();
export const dataset = (process.env.NEXT_PUBLIC_SANITY_DATASET || "production").trim();
export const apiVersion = "2025-10-01";
export const sanityConfigured = /^[a-z0-9][a-z0-9-]*$/.test(projectId);
