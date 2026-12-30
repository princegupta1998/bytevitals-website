import { leadChannel } from "./site";

// Map only known landing tags or exact public hosts. Never copy a parameter
// or referrer into a tag command. Unknown or ambiguous tags stay unattributed.
const campaigns = [
  ["instagram", "social", "instagram"],
  ["google-business", "organic", "google-business"],
  ["adsthumb-uae-1", "offline", "poster"],
  ["google", "organic", "google"],
  ["bing", "organic", "bing"],
  ["facebook", "social", "facebook"],
  ["linkedin", "social", "linkedin"],
] as const;

const hosts = new Map([
  ["google.com", "google"], ["www.google.com", "google"],
  ["google.co.in", "google"], ["www.google.co.in", "google"],
  ["bing.com", "bing"], ["www.bing.com", "bing"],
  ["instagram.com", "instagram"], ["www.instagram.com", "instagram"], ["l.instagram.com", "instagram"],
  ["facebook.com", "facebook"], ["www.facebook.com", "facebook"], ["m.facebook.com", "facebook"],
  ["linkedin.com", "linkedin"], ["www.linkedin.com", "linkedin"],
]);

const clickIds = new Set([
  "gclid", "dclid", "msclkid", "gbraid", "wbraid", "gclsrc", "gad_source", "gad_campaignid",
  "fbclid", "ttclid", "twclid", "li_fat_id", "sccid", "yclid", "epik", "rdt_cid", "click_id",
]);

export function acquisition(search: string, referrer: string) {
  // Reject ambiguous tags before choosing any source, including the referrer.
  const tags = new Map<string, string>();
  for (const [name, value] of new URLSearchParams(search)) {
    const key = name.toLowerCase();
    if (clickIds.has(key)) return {};
    if (key !== "ref" && !key.startsWith("utm_")) continue;
    if (tags.has(key)) return {};
    tags.set(key, value.trim().toLowerCase());
  }
  let source: string | undefined;
  if (tags.has("ref")) {
    if (tags.size !== 1) return {};
    source = leadChannel(tags.get("ref")!);
  } else if (tags.size) {
    source = campaigns.find(([key, medium]) =>
      key === tags.get("utm_source") && medium === tags.get("utm_medium")
    )?.[0];
  } else if (referrer) {
    try {
      const url = new URL(referrer);
      if (url.protocol === "https:" && !url.port) source = hosts.get(url.hostname);
    } catch { /* A missing or malformed referrer supplies no campaign. */ }
  }
  const match = campaigns.find(([key]) => key === source);
  if (!match) return {};
  const [, campaign_medium, campaign_source] = match;
  return { campaign_source, campaign_medium, acquisition_channel: campaign_source };
}
