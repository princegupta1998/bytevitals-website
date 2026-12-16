import type { Metadata } from "next";
import NotFoundContent from "@/components/site/NotFoundContent";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

/** 404 inside the site (for example an unknown blog post); the site layout provides the chrome. */
export default function SiteNotFound() {
  return <NotFoundContent />;
}
