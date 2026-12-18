import { defineArrayMember, defineField, defineType } from "sanity";
import { tools } from "../../lib/tools";

const TOOL_OPTIONS = tools.map((t) => ({ title: t.name, value: t.id }));

/** Rich text for blog posts: headings, lists, links, images, callouts, tables and code. */
export const blockContent = defineType({
  name: "blockContent",
  title: "Body",
  type: "array",
  of: [
    defineArrayMember({
      type: "block",
      styles: [
        { title: "Paragraph", value: "normal" },
        { title: "Heading 2", value: "h2" },
        { title: "Heading 3", value: "h3" },
        { title: "Heading 4", value: "h4" },
        { title: "Quote", value: "blockquote" },
      ],
      lists: [
        { title: "Bullet list", value: "bullet" },
        { title: "Numbered list", value: "number" },
      ],
      marks: {
        decorators: [
          { title: "Bold", value: "strong" },
          { title: "Italic", value: "em" },
          { title: "Code", value: "code" },
        ],
        annotations: [
          defineArrayMember({
            name: "link",
            type: "object",
            title: "Link",
            fields: [
              defineField({
                name: "href",
                type: "url",
                title: "URL",
                description: "Full URL (https://...) or a page on this site starting with / (for example /services/shopify-development).",
                validation: (r) => r.required().uri({ allowRelative: true, scheme: ["http", "https", "mailto", "tel"] }),
              }),
              defineField({ name: "nofollow", type: "boolean", title: "Add nofollow (sponsored or untrusted link)", initialValue: false }),
            ],
          }),
        ],
      },
    }),
    defineArrayMember({
      type: "image",
      title: "Image",
      options: { hotspot: true },
      fields: [
        defineField({ name: "alt", type: "string", title: "Alt text", description: "Describe the image for Google and screen readers.", validation: (r) => r.required().max(140) }),
        defineField({ name: "caption", type: "string", title: "Caption (optional)" }),
      ],
    }),
    defineArrayMember({ type: "callout" }),
    defineArrayMember({ type: "table" }),
    defineArrayMember({ type: "codeBlock" }),
    defineArrayMember({ type: "toolCard" }),
  ],
});

/** Embeds a recommended tool card (from src/lib/tools.ts). Affiliate links are labelled and marked sponsored automatically. */
export const toolCard = defineType({
  name: "toolCard",
  title: "Recommended tool",
  type: "object",
  fields: [
    defineField({
      name: "tool",
      type: "string",
      title: "Tool",
      description: "Tools are managed in src/lib/tools.ts. Add a new tool there first, then type its id here.",
      initialValue: "hostinger",
      options: { list: TOOL_OPTIONS },
      validation: (r) => r.required(),
    }),
  ],
  preview: { select: { title: "tool" }, prepare: ({ title }) => ({ title: `Tool card: ${title}` }) },
});

export const callout = defineType({
  name: "callout",
  title: "Callout box",
  type: "object",
  fields: [
    defineField({ name: "tone", type: "string", title: "Type", initialValue: "tip", options: { list: [{ title: "Tip", value: "tip" }, { title: "Note", value: "note" }, { title: "Warning", value: "warning" }], layout: "radio", direction: "horizontal" } }),
    defineField({ name: "text", type: "text", rows: 3, title: "Text", validation: (r) => r.required() }),
  ],
  preview: { select: { title: "text", subtitle: "tone" }, prepare: ({ title, subtitle }) => ({ title, subtitle: `Callout: ${subtitle || "tip"}` }) },
});

export const table = defineType({
  name: "table",
  title: "Table",
  type: "object",
  fields: [
    defineField({ name: "caption", type: "string", title: "Caption (optional)" }),
    defineField({ name: "head", type: "array", title: "Header row", of: [{ type: "string" }], validation: (r) => r.required().min(2) }),
    defineField({
      name: "rows",
      type: "array",
      title: "Rows",
      of: [defineArrayMember({ type: "object", name: "row", fields: [defineField({ name: "cells", type: "array", title: "Cells", of: [{ type: "string" }] })], preview: { select: { cells: "cells" }, prepare: ({ cells }) => ({ title: (cells || []).join(" | ") }) } })],
      validation: (r) => r.required().min(1),
    }),
  ],
  preview: { select: { head: "head", caption: "caption" }, prepare: ({ head, caption }) => ({ title: caption || (head || []).join(" | "), subtitle: "Table" }) },
});

export const codeBlock = defineType({
  name: "codeBlock",
  title: "Code",
  type: "object",
  fields: [
    defineField({ name: "language", type: "string", title: "Language", options: { list: ["html", "css", "javascript", "typescript", "json", "liquid", "php", "bash", "text"] }, initialValue: "text" }),
    defineField({ name: "code", type: "text", rows: 8, title: "Code", validation: (r) => r.required() }),
  ],
  preview: { select: { title: "code", subtitle: "language" } },
});
