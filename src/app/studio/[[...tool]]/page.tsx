import type { Metadata } from "next";
import { NextStudio } from "next-sanity/studio";
import config from "../../../../sanity.config";
import { sanityConfigured } from "@/sanity/env";

/** The blog CMS. Static shell; all data loads after the writer signs in. */
export const dynamic = "force-static";
export { viewport } from "next-sanity/studio";
export const metadata: Metadata = { title: "ByteVitals CMS", robots: { index: false, follow: false }, referrer: "same-origin" };

export default function StudioPage() {
  if (!sanityConfigured) {
    return (
      <div style={{ fontFamily: "system-ui, sans-serif", maxWidth: 560, margin: "15vh auto", padding: 24, lineHeight: 1.6 }}>
        <h1 style={{ fontSize: 24 }}>The CMS isn&apos;t connected yet</h1>
        <p>Add <code>NEXT_PUBLIC_SANITY_PROJECT_ID</code> and <code>NEXT_PUBLIC_SANITY_DATASET</code> in Vercel (and in <code>.env.local</code> for local work), then redeploy. See the README section &ldquo;Blog CMS (Sanity)&rdquo;.</p>
      </div>
    );
  }
  return <NextStudio config={config} />;
}
