import { defineField, defineType } from "sanity";

export const author = defineType({
  name: "author",
  title: "Author",
  type: "document",
  fields: [
    defineField({ name: "name", type: "string", title: "Name", validation: (r) => r.required() }),
    defineField({ name: "slug", type: "slug", title: "Slug", options: { source: "name", maxLength: 60 }, validation: (r) => r.required() }),
    defineField({ name: "role", type: "string", title: "Role", description: "For example: SEO Lead, Shopify Developer, Content Writer." }),
    defineField({ name: "image", type: "image", title: "Photo", options: { hotspot: true }, fields: [defineField({ name: "alt", type: "string", title: "Alt text" })] }),
    defineField({ name: "bio", type: "text", rows: 3, title: "Short bio", description: "2 to 3 sentences on experience. Shown under each post and helps Google trust the content (E-E-A-T)." }),
    defineField({ name: "linkedin", type: "url", title: "LinkedIn URL" }),
  ],
  preview: { select: { title: "name", subtitle: "role", media: "image" } },
});
