import { NextResponse, type NextRequest } from "next/server";

/**
 * Sets a currency preference cookie on the first visit, based on the visitor's
 * country (provided by Vercel). India sees INR, the UK sees GBP, everyone else USD.
 * Pages stay static; the pricing component reads the cookie in the browser.
 */
export function proxy(request: NextRequest) {
  const res = NextResponse.next();
  if (!request.cookies.has("bv_cur")) {
    const country = request.headers.get("x-vercel-ip-country") || "";
    res.cookies.set("bv_cur", country === "IN" ? "inr" : country === "GB" ? "gbp" : "usd", { path: "/", maxAge: 60 * 60 * 24 * 365, sameSite: "lax", secure: true });
  }
  return res;
}

export const config = {
  matcher: [
    {
      source: "/((?!api|_next/static|_next/image|favicon.ico|icon|apple-icon|og|studio|go/|blog/rss.xml|llms-full.txt|icon-|robots.txt|sitemap.xml|llms.txt|manifest.webmanifest).*)",
      missing: [
        { type: "header", key: "next-router-prefetch" },
        { type: "header", key: "purpose", value: "prefetch" },
      ],
    },
  ],
};
