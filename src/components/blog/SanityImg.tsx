import { hasImage, urlFor, type SanityImage } from "@/sanity/image";

/**
 * Responsive image from Sanity's CDN: sized srcset, modern formats (auto WebP/AVIF),
 * correct width/height (no layout shift) and a blurred placeholder while loading.
 */
export default function SanityImg({
  image,
  alt,
  sizes = "(max-width: 900px) 100vw, 760px",
  aspect,
  priority = false,
  className,
}: {
  image?: SanityImage | null;
  alt?: string;
  sizes?: string;
  aspect?: number; // width / height, crops to the hotspot when set
  priority?: boolean;
  className?: string;
}) {
  if (!hasImage(image)) return null;
  const dim = image.asset?.metadata?.dimensions;
  const ratio = aspect || dim?.aspectRatio || (dim ? dim.width / dim.height : 16 / 9);
  const widths = [480, 768, 1080, 1440, 1920].filter((w) => !dim || w <= dim.width * 1.1);
  if (!widths.length) widths.push(dim?.width || 800);
  const src = (w: number) => {
    const b = urlFor(image).width(w);
    return (aspect ? b.height(Math.round(w / aspect)).fit("crop") : b).url();
  };
  const base = widths[Math.min(2, widths.length - 1)];
  const lqip = image.asset?.metadata?.lqip;
  return (
    // eslint-disable-next-line @next/next/no-img-element -- Sanity's CDN already resizes and converts images
    <img
      className={className}
      src={src(base)}
      srcSet={widths.map((w) => `${src(w)} ${w}w`).join(", ")}
      sizes={sizes}
      width={base}
      height={Math.round(base / ratio)}
      alt={alt ?? image.alt ?? ""}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      style={lqip ? { backgroundImage: `url(${lqip})`, backgroundSize: "cover" } : undefined}
    />
  );
}
