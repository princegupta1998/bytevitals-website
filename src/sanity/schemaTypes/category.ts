import { defineField, defineType } from "sanity";

export const category = defineType({
  name: "category",
  title: "Category",
  type: "document",
  fields: [
    defineField({ name: "title", type: "string", title: "Title", validation: (r) => r.required() }),
    defineField({ name: "slug", type: "slug", title: "Slug", options: { source: "title", maxLength: 60 }, validation: (r) => r.required() }),
    defineField({ name: "description", type: "text", rows: 2, title: "Description", description: "Shown on the category page and in Google. 1 to 2 sentences." }),
  ],
});
