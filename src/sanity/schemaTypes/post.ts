import { defineArrayMember, defineField, defineType } from "sanity";
import { services } from "../../lib/services";

const serviceOptions = services.map((s) => ({ title: s.name, value: s.slug }));

export const post = defineType({
  name: "post",
  title: "Blog post",
  type: "document",
  groups: [
    { name: "content", title: "Content", default: true },
    { name: "seo", title: "SEO" },
    { name: "settings", title: "Settings" },
  ],
  fields: [
    defineField({
      name: "title",
      type: "string",
      title: "Title (H1)",
      group: "content",
      description: "Clear and specific, with the main keyword. Ideal length: 40 to 65 characters.",
      validation: (r) => [r.required(), r.max(80).warning("Long titles get cut off in Google. Use the SEO tab for a shorter meta title.")],
    }),
    defineField({
      name: "slug",
      type: "slug",
      title: "URL slug",
      group: "content",
      description: "Short, lowercase, keyword-focused. Don't change it after publishing.",
      options: { source: "title", maxLength: 70 },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "excerpt",
      type: "text",
      rows: 3,
      title: "Excerpt",
      group: "content",
      description: "1 to 2 sentences shown on the blog page and used as the Google description. Aim for 140 to 160 characters.",
      validation: (r) => [r.required().min(50), r.max(200).warning("Keep it under about 160 characters for Google.")],
    }),
    defineField({
      name: "coverImage",
      type: "image",
      title: "Cover image",
      group: "content",
      description: "Landscape, at least 1600 x 900. Also used when sharing on social media.",
      options: { hotspot: true },
      fields: [defineField({ name: "alt", type: "string", title: "Alt text", validation: (r) => r.required() })],
    }),
    defineField({
      name: "summary",
      type: "array",
      title: "Key takeaways",
      group: "content",
      description: "3 to 5 short bullet points shown at the top. AI search tools (ChatGPT, Gemini, Perplexity) often quote these.",
      of: [{ type: "string" }],
      validation: (r) => r.max(6),
    }),
    defineField({ name: "body", type: "blockContent", title: "Body", group: "content", description: "Use Heading 2 for main sections; they build the table of contents.", validation: (r) => r.required() }),
    defineField({
      name: "faqs",
      type: "array",
      title: "FAQs",
      group: "content",
      description: "Real questions customers ask. Shown at the end and marked up for Google and AI answers.",
      of: [
        defineArrayMember({
          type: "object",
          name: "faq",
          fields: [
            defineField({ name: "q", type: "string", title: "Question", validation: (r) => r.required() }),
            defineField({ name: "a", type: "text", rows: 3, title: "Answer", validation: (r) => r.required() }),
          ],
          preview: { select: { title: "q", subtitle: "a" } },
        }),
      ],
    }),
    defineField({ name: "category", type: "reference", title: "Category", to: [{ type: "category" }], group: "settings", validation: (r) => r.required() }),
    defineField({ name: "author", type: "reference", title: "Author", to: [{ type: "author" }], group: "settings", validation: (r) => r.required() }),
    defineField({ name: "publishedAt", type: "datetime", title: "Published on", group: "settings", initialValue: () => new Date().toISOString(), validation: (r) => r.required() }),
    defineField({ name: "updatedAt", type: "datetime", title: "Last meaningful update", group: "settings", description: "Set this when you substantially update the post. Google shows fresher content more often." }),
    defineField({
      name: "relatedServices",
      type: "array",
      title: "Related services",
      group: "settings",
      description: "Shown beside the post, linking readers to the services page.",
      of: [{ type: "string" }],
      options: { list: serviceOptions },
      validation: (r) => r.max(3),
    }),
    defineField({ name: "seo", type: "seo", title: "SEO", group: "seo" }),
  ],
  orderings: [{ title: "Newest first", name: "publishedDesc", by: [{ field: "publishedAt", direction: "desc" }] }],
  preview: {
    select: { title: "title", date: "publishedAt", category: "category.title", media: "coverImage" },
    prepare: ({ title, date, category, media }) => ({
      title,
      subtitle: [category, date ? new Date(date).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) : "Not scheduled"].filter(Boolean).join(" · "),
      media,
    }),
  },
});
