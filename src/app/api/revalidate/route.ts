import { revalidateTag } from "next/cache";
import type { NextRequest } from "next/server";
import { parseBody } from "next-sanity/webhook";
import { SANITY_TAG } from "@/sanity/client";

/**
 * Sanity webhook: called when a post, author or category is published, updated or deleted.
 * Verifies the signature with SANITY_REVALIDATE_SECRET, then refreshes the blog cache,
 * so changes go live within seconds instead of waiting for the hourly refresh.
 */
export async function POST(req: NextRequest) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  if (!secret) return Response.json({ message: "Webhook secret not configured" }, { status: 503 });
  try {
    const { isValidSignature, body } = await parseBody<{ _type?: string; slug?: string }>(req, secret, true);
    if (!isValidSignature) return Response.json({ message: "Invalid signature" }, { status: 401 });
    if (!body?._type) return Response.json({ message: "Bad request" }, { status: 400 });
    revalidateTag(SANITY_TAG, { expire: 0 });
    return Response.json({ revalidated: true, type: body._type, slug: body.slug ?? null, now: Date.now() });
  } catch {
    return Response.json({ message: "Error" }, { status: 500 });
  }
}

export function GET() {
  return Response.json({ message: "Method not allowed" }, { status: 405, headers: { Allow: "POST" } });
}
