import { z } from "zod";

export const LEAD_TYPES = ["Business or store owner", "Agency looking for a partner", "Startup founder", "Other"] as const;
export const LEAD_SERVICES = [
  "Not sure yet",
  "Shopify development",
  "WooCommerce development",
  "Store management",
  "Web development",
  "SEO & AI search",
  "Content writing",
  "Design & branding",
  "AI & automation",
  "Website maintenance",
  "White-label partnership",
] as const;

const urlLike = z
  .string()
  .trim()
  .max(200)
  .regex(/^(https?:\/\/)?[^\s/$.?#][^\s]*\.[^\s]{2,}$/i, "Enter a website address, like yourstore.com");

export const leadSchema = z.object({
  kind: z.enum(["audit", "contact"]),
  name: z.string().trim().max(100).optional().default(""),
  email: z.string().trim().max(200).email("Enter a valid email address"),
  website: z.union([urlLike, z.literal("")]).optional().default(""),
  type: z.enum(LEAD_TYPES).optional().default("Business or store owner"),
  service: z.enum(LEAD_SERVICES).optional().default("Not sure yet"),
  budget: z.string().trim().max(60).optional().default(""),
  message: z.string().trim().max(3000).optional().default(""),
  page: z.string().trim().max(200).optional().default(""),
  /** Honeypot: real people never fill this hidden field. */
  company_site: z.string().max(0).optional().default(""),
}).superRefine((v, ctx) => {
  if (v.kind === "audit" && !v.website) ctx.addIssue({ code: "custom", path: ["website"], message: "Enter your website address" });
  if (v.kind === "contact" && !v.name) ctx.addIssue({ code: "custom", path: ["name"], message: "Enter your name" });
});

export type Lead = z.infer<typeof leadSchema>;
