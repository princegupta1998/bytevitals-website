import Link from "next/link";
import type { Metadata } from "next";
import Icon from "@/components/Icon";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="nf" data-theme="dark">
      <div>
        <div className="px404" aria-hidden="true">404</div>
        <h1 style={{ fontSize: 32, marginTop: 10 }}>This page has lost its pulse</h1>
        <p>The page you&apos;re looking for doesn&apos;t exist or has moved. Try one of these instead.</p>
        <div className="hero-cta">
          <Link href="/" className="btn b-volt"><span className="fill" />Go to homepage<Icon name="arrow" /></Link>
          <Link href="/services" className="btn b-line" style={{ color: "#fff" }}><span className="fill" />View services</Link>
        </div>
      </div>
    </section>
  );
}
