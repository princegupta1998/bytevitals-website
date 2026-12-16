import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { LOGO_DOT, LOGO_PIXELS, LOGO_VIEWBOX, LOGO_VITALS } from "@/components/logo-data";

/**
 * Branded 1200x630 share image for any page: /og?title=...&kicker=...
 * Used for Google Discover, LinkedIn, WhatsApp, X and Slack previews.
 */
const logoSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${LOGO_VIEWBOX}"><path fill="#8F89FF" fill-rule="evenodd" d="${LOGO_PIXELS}"/><path fill="#FFFFFF" fill-rule="evenodd" d="${LOGO_VITALS}"/><path fill="#FF4F7B" d="${LOGO_DOT}"/></svg>`;
const logoSrc = `data:image/svg+xml;base64,${Buffer.from(logoSvg).toString("base64")}`;
const [vbW, vbH] = LOGO_VIEWBOX.split(" ").slice(2).map(Number);

let fonts: Promise<[Buffer, Buffer]> | null = null;
const loadFonts = () =>
  (fonts ??= Promise.all([
    readFile(join(process.cwd(), "src/app/og/geist-500.ttf")),
    readFile(join(process.cwd(), "src/app/og/geist-600.ttf")),
  ]));

const clean = (s: string | null, max: number) => (s || "").replace(/\s+/g, " ").trim().slice(0, max);

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const title = clean(searchParams.get("title"), 110) || "Websites, stores and SEO that keep your business growing";
  const kicker = clean(searchParams.get("kicker"), 40);
  const size = title.length > 70 ? 58 : title.length > 40 ? 68 : 80;
  const [medium, semibold] = await loadFonts();

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "64px 72px", background: "#05061A", position: "relative", fontFamily: "Geist" }}>
        <div style={{ position: "absolute", top: -260, right: -180, width: 760, height: 760, borderRadius: 760, background: "radial-gradient(circle, rgba(61,75,255,.55), rgba(5,6,26,0) 68%)", display: "flex" }} />
        <div style={{ position: "absolute", bottom: -300, right: 200, width: 620, height: 620, borderRadius: 620, background: "radial-gradient(circle, rgba(255,79,123,.28), rgba(5,6,26,0) 70%)", display: "flex" }} />
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logoSrc} width={300} height={Math.round((300 * vbH) / vbW)} alt="" />
          {kicker ? (
            <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 26, fontWeight: 500, color: "#C3BEFF" }}>
              <div style={{ width: 12, height: 12, borderRadius: 3, background: "#FF4F7B", display: "flex" }} />
              {kicker}
            </div>
          ) : null}
        </div>
        <div style={{ display: "flex", fontSize: size, fontWeight: 600, lineHeight: 1.08, letterSpacing: "-0.035em", color: "#FFFFFF", maxWidth: 1000 }}>{title}</div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 24, fontWeight: 500, color: "#8E93B8" }}>
          <div style={{ display: "flex" }}>Shopify · WordPress · SEO & AI search</div>
          <div style={{ display: "flex", color: "#FFFFFF" }}>bytevitals.com</div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: "Geist", data: medium, weight: 500, style: "normal" },
        { name: "Geist", data: semibold, weight: 600, style: "normal" },
      ],
      headers: { "Cache-Control": "public, max-age=86400, s-maxage=31536000, stale-while-revalidate=86400" },
    },
  );
}
