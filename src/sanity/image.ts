import { createImageUrlBuilder } from "@sanity/image-url";
import { dataset, projectId } from "./env";

export type SanityImage = {
  asset?: { _id?: string; url?: string; metadata?: { dimensions?: { width: number; height: number; aspectRatio?: number }; lqip?: string } };
  alt?: string;
  caption?: string;
  hotspot?: { x: number; y: number; width: number; height: number };
  crop?: { top: number; bottom: number; left: number; right: number };
};

const builder = createImageUrlBuilder({ projectId: projectId || "missing", dataset });

/** Image URL builder (Sanity's CDN resizes, crops to the hotspot and serves WebP/AVIF). */
export const urlFor = (source: SanityImage) => builder.image(source as Parameters<typeof builder.image>[0]).auto("format").fit("max");

export const hasImage = (img?: SanityImage | null): img is SanityImage => !!img?.asset?._id;
