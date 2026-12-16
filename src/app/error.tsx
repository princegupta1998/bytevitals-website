"use client";

import Link from "next/link";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <section className="nf">
      <div>
        <h1 style={{ fontSize: 32 }}>Something went wrong</h1>
        <p>An unexpected error happened while loading this page. Please try again.</p>
        <div className="hero-cta">
          <button type="button" className="btn b-volt" onClick={() => reset()}><span className="fill" />Try again</button>
          <Link href="/" className="btn b-line" style={{ color: "#fff" }}><span className="fill" />Go to homepage</Link>
        </div>
      </div>
    </section>
  );
}
