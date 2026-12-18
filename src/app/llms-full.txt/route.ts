import { site } from "@/lib/site";
import { getPost, getPosts, ptText } from "@/lib/blog";
import type { Block } from "@/lib/posts";
import { toolById } from "@/lib/tools";

// Full text of every guide in Markdown, for AI assistants (llmstxt.org convention).
export const revalidate = 3600;

const localMd = (b: Block) => {
  switch (b.t) {
    case "h2": return `## ${b.text}`;
    case "h3": return `### ${b.text}`;
    case "ul": return b.items.map((i) => `- ${i}`).join("\n");
    case "ol": return b.items.map((i, n) => `${n + 1}. ${i}`).join("\n");
    case "note": return `> ${b.text}`;
    case "table": return [`| ${b.head.join(" | ")} |`, `| ${b.head.map(() => "---").join(" | ")} |`, ...b.rows.map((r) => `| ${r.join(" | ")} |`)].join("\n");
    case "tool": {
      const t = toolById(b.id);
      return t ? `> Recommended: ${t.name}. ${t.why}` : "";
    }
    default: return b.text;
  }
};

type PTNode = { _type: string; style?: string; listItem?: string; text?: string; head?: string[]; rows?: { cells?: string[] }[]; code?: string; alt?: string };

const ptMd = (b: PTNode) => {
  if (b._type === "block") {
    const t = ptText(b as Parameters<typeof ptText>[0]);
    if (b.listItem) return `${b.listItem === "number" ? "1." : "-"} ${t}`;
    if (b.style === "h2") return `## ${t}`;
    if (b.style === "h3") return `### ${t}`;
    if (b.style === "h4") return `#### ${t}`;
    if (b.style === "blockquote") return `> ${t}`;
    return t;
  }
  if (b._type === "callout") return `> ${b.text || ""}`;
  if (b._type === "table") return [`| ${(b.head || []).join(" | ")} |`, `| ${(b.head || []).map(() => "---").join(" | ")} |`, ...(b.rows || []).map((r) => `| ${(r.cells || []).join(" | ")} |`)].join("\n");
  if (b._type === "codeBlock") return "```\n" + (b.code || "") + "\n```";
  if (b._type === "image") return b.alt ? `[Image: ${b.alt}]` : "";
  return "";
};

export async function GET() {
  const list = (await getPosts()).filter((p) => !p.noindex);
  const full = await Promise.all(list.map((p) => getPost(p.slug)));
  const parts = [`# ${site.name} guides (full text)`, "", `> ${site.description}`, ""];
  for (const p of full) {
    if (!p) continue;
    parts.push(`# ${p.title}`, "", `URL: ${site.url}/blog/${p.slug}`, `Published: ${p.date.slice(0, 10)}${p.updated ? ` · Updated: ${p.updated.slice(0, 10)}` : ""}`, `Author: ${p.author.name}`, "", p.description, "");
    if (p.summary?.length) parts.push("Key takeaways:", ...p.summary.map((s) => `- ${s}`), "");
    const body = p.body.kind === "local" ? p.body.blocks.map(localMd) : (p.body.value as unknown as PTNode[]).map(ptMd);
    parts.push(body.filter(Boolean).join("\n\n"), "");
    if (p.faqs?.length) parts.push("## Frequently asked questions", "", ...p.faqs.flatMap((f) => [`**${f.q}**`, f.a, ""]));
    parts.push("---", "");
  }
  return new Response(parts.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}
