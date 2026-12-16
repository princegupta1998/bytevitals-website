import type { Metadata } from "next";
import SiteChrome from "@/components/site/SiteChrome";
import NotFoundContent from "@/components/site/NotFoundContent";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

/** Any URL that doesn't match a page. Includes the full site chrome. */
export default function NotFound() {
  return (
    <SiteChrome>
      <NotFoundContent />
    </SiteChrome>
  );
}
