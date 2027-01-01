import Link from "next/link";
import { PortableText, type PortableTextComponents } from "next-sanity";
import type { Block } from "@/lib/posts";
import { headingIds, slugify, type BlogPostFull } from "@/lib/blog";
import { site } from "@/lib/site";
import type { SanityImage } from "@/sanity/image";
import SanityImg from "./SanityImg";
import ToolCard from "@/components/ToolCard";
import { toolById } from "@/lib/tools";

/* ---------- built-in posts ---------- */

function LocalBlock({ b }: { b: Block }) {
  switch (b.t) {
    case "p": return <p>{b.text}{b.link && <> <Link href={b.link.href}>{b.link.label}</Link>.</>}</p>;
    case "h2": return <h2 id={slugify(b.text)}>{b.text}</h2>;
    case "h3": return <h3>{b.text}</h3>;
    case "ul": return <ul>{b.items.map((i) => <li key={i}>{i}</li>)}</ul>;
    case "ol": return <ol>{b.items.map((i) => <li key={i}>{i}</li>)}</ol>;
    case "note": return <aside className="callout tip"><p>{b.text}</p></aside>;
    case "table": return <Table head={b.head} rows={b.rows} />;
    case "tool": {
      const tool = toolById(b.id);
      return tool ? <ToolCard t={tool} compact /> : null;
    }
  }
}

function Table({ head, rows, caption }: { head: string[]; rows: string[][]; caption?: string }) {
  return (
    <div className="table-wrap" role="region" aria-label={caption || "Table"} tabIndex={0}>
      <table>
        {caption && <caption>{caption}</caption>}
        <thead><tr>{head.map((h, i) => <th key={i} scope="col">{h}</th>)}</tr></thead>
        <tbody>{rows.map((r, i) => <tr key={i}>{r.map((c, j) => (j === 0 ? <th key={j} scope="row">{c}</th> : <td key={j}>{c}</td>))}</tr>)}</tbody>
      </table>
    </div>
  );
}

/* ---------- Sanity posts ---------- */

const isInternal = (href: string) => href.startsWith("/") || href.startsWith(site.url) || href.startsWith("#");

function components(ids: Map<string, string>): PortableTextComponents {
  const idOf = (key?: string) => (key ? ids.get(key) : undefined);
  return {
    block: {
      normal: ({ children }) => <p>{children}</p>,
      h2: ({ children, value }) => <h2 id={idOf(value._key)}>{children}</h2>,
      h3: ({ children, value }) => <h3 id={idOf(value._key)}>{children}</h3>,
      h4: ({ children }) => <h4>{children}</h4>,
      blockquote: ({ children }) => <blockquote>{children}</blockquote>,
    },
    list: {
      bullet: ({ children }) => <ul>{children}</ul>,
      number: ({ children }) => <ol>{children}</ol>,
    },
    marks: {
      link: ({ children, value }) => {
        const href: string = value?.href || "#";
        const path = href.replace(site.url, "");
        // Affiliate redirects (/go/...) are outbound and sponsored.
        if (path.startsWith("/go/")) return <a href={path} target="_blank" rel="sponsored nofollow noopener">{children}<span className="sr-only"> (opens in a new tab)</span></a>;
        if (isInternal(href)) return <Link href={path || "/"}>{children}</Link>;
        const rel = ["noopener", "noreferrer", value?.nofollow ? "sponsored nofollow" : ""].filter(Boolean).join(" ");
        return <a href={href} target="_blank" rel={rel}>{children}<span className="sr-only"> (opens in a new tab)</span></a>;
      },
      code: ({ children }) => <code>{children}</code>,
    },
    types: {
      image: ({ value }: { value: SanityImage }) => (
        <figure className="post-fig">
          <SanityImg image={value} alt={value.alt} />
          {value.caption && <figcaption>{value.caption}</figcaption>}
        </figure>
      ),
      callout: ({ value }: { value: { tone?: string; text?: string } }) => (
        <aside className={`callout ${value.tone || "tip"}`}><p>{value.text}</p></aside>
      ),
      table: ({ value }: { value: { caption?: string; head?: string[]; rows?: { cells?: string[] }[] } }) => (
        <Table caption={value.caption} head={value.head || []} rows={(value.rows || []).map((r) => r.cells || [])} />
      ),
      toolCard: ({ value }: { value: { tool?: string } }) => {
        const tool = value.tool ? toolById(value.tool) : undefined;
        return tool ? <ToolCard t={tool} compact /> : null;
      },
      codeBlock: ({ value }: { value: { language?: string; code?: string } }) => (
        <pre className="code" data-lang={value.language}><code>{value.code}</code></pre>
      ),
    },
  };
}

export default function PostBody({ post }: { post: BlogPostFull }) {
  if (post.body.kind === "local") return <>{post.body.blocks.map((b, i) => <LocalBlock key={i} b={b} />)}</>;
  return <PortableText value={post.body.value} components={components(headingIds(post.body.value))} />;
}
