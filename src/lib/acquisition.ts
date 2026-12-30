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

export function acquisition(search: string, referrer: string) {
  const params = new URLSearchParams(search);
  const unique = (key: string) => {
    const values = params.getAll(key);
    return values.length === 1 ? values[0].trim().toLowerCase() : "";
  };
  let source: string | undefined;
  if (params.has("utm_source") || params.has("utm_medium")) {
    source = campaigns.find(([key, medium]) => key === unique("utm_source") && medium === unique("utm_medium"))?.[0];
  } else if (params.has("ref")) {
    source = leadChannel(unique("ref"));
  } else if (["gclid", "dclid", "msclkid", "gbraid", "wbraid"].some((key) => params.has(key))) {
    // Never infer organic search for an unclassified advertising click.
    return {};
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
