import { defineField, defineType } from "sanity";

/** Optional search and social overrides. Leave empty to use the post title and excerpt. */
export const seo = defineType({
  name: "seo",
  title: "SEO",
  type: "object",
  options: { collapsible: true, collapsed: false },
  fields: [
    defineField({
      name: "metaTitle",
      type: "string",
      title: "Meta title",
      description: "Shown in Google results. Aim for 50 to 60 characters, main keyword first. Leave empty to use the post title.",
      validation: (r) => r.max(70).warning("Google usually cuts titles after about 60 characters."),
    }),
    defineField({
      name: "metaDescription",
      type: "text",
      rows: 3,
      title: "Meta description",
      description: "Shown under the title in Google. Aim for 140 to 160 characters. Leave empty to use the excerpt.",
      validation: (r) => r.max(170).warning("Google usually cuts descriptions after about 160 characters."),
    }),
    defineField({ name: "ogImage", type: "image", title: "Social share image (1200 x 630)", description: "Optional. Defaults to the cover image." }),
    defineField({ name: "noindex", type: "boolean", title: "Hide from Google (noindex)", initialValue: false }),
  ],
});
