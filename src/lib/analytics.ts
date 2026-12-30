import { acquisition } from "./acquisition";
import { site } from "./site";

const id = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "";
const canonicalOrigin = "https://www.bytevitals.com";

export function analyticsEnabled() {
  return /^G-[A-Z0-9]{10}$/.test(id) && typeof window !== "undefined" &&
    window.location.origin === canonicalOrigin && window.top === window.self;
}
const preference = "bv_analytics";
type Choice = "accepted" | "declined";
type EventName = "page_view" | "contact_click" | "generate_lead";
type Channel = "email" | "whatsapp" | "phone" | "booking" | "audit" | "contact" | "chat";

let frame: HTMLIFrameElement | undefined;
let lastPath = "";
let campaign: ReturnType<typeof acquisition> = {};
let send: ((...args: unknown[]) => void) | undefined;
let pending: unknown[][] = [];

export function readChoice(): Choice | null {
  try {
    const value = localStorage.getItem(preference);
    return value === "accepted" || value === "declined" ? value : null;
  } catch {
    return null;
  }
}

// Never forward an unknown path or a user-controlled slug.
function safePath() {
  const path = location.pathname;
  if (/^\/(about|blog|careers|contact|free-audit|pricing|privacy|services|terms|tools|white-label|work)?$/.test(path)) return path;
  const section = path.match(/^\/(blog|locations|services|work)\//)?.[1];
  return section ? "/" + section : "/other";
}

function event(name: EventName, channel?: Channel) {
  if (!frame) return;
  const path = safePath();
  if (name === "page_view") {
    if (lastPath === location.pathname) return;
    lastPath = location.pathname;
  }
  const args = ["event", name, {
    send_to: id, page_location: canonicalOrigin + path, page_referrer: "", page_title: path,
    ...(channel && { channel }),
    ...campaign,
  }];
  // Analytics must never interrupt a successful enquiry or a contact link.
  try {
    if (send) send(...args);
    else if (pending.length < 20) pending.push(args);
  } catch { /* An extension may have blocked the tag. */ }
}

export function pageView() {
  if (lastPath !== location.pathname) lastPath = "";
  event("page_view");
}

export function acceptedLead(result: unknown, channel: "audit" | "contact" | "chat") {
  if (result && typeof result === "object" && "ok" in result && result.ok === true && "accepted" in result && result.accepted === true) {
    event("generate_lead", channel);
  }
}

function contactClick(e: MouseEvent) {
  const a = e.target instanceof Element ? e.target.closest("a") : null;
  if (!a) return;
  if (a.protocol === "mailto:") event("contact_click", "email");
  else if (a.protocol === "tel:") event("contact_click", "phone");
  else if (a.hostname === "wa.me") event("contact_click", "whatsapp");
  else if (site.bookingUrl && a.href === site.bookingUrl) event("contact_click", "booking");
}

function start() {
  if (!analyticsEnabled() || frame) return;
  // Read the landing source only after consent, even if the visitor has
  // already followed an internal link. GA maintains its own session attribution.
  const navigation = performance.getEntriesByType("navigation")[0];
  campaign = acquisition(navigation ? new URL(navigation.name).search : location.search, document.referrer);
  const el = document.createElement("iframe");
  frame = el;
  el.hidden = true;
  el.title = "Optional analytics";
  el.referrerPolicy = "no-referrer";
  el.src = "/analytics-frame.html";
  el.onload = () => {
    if (!analyticsEnabled() || frame !== el || !el.contentWindow || !el.contentDocument) return;
    const w = el.contentWindow as Window & { byteVitalsCommand?: (args: unknown[]) => void };
    const command = w.byteVitalsCommand;
    if (!command || send) return;
    send = (...args) => command(args);
    send("consent", "default", {
      analytics_storage: "granted", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied",
    });
    send("set", { send_page_view: false, ...campaign });
    send("js", new Date());
    send("config", id, {
      ...campaign, send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false,
      cookie_domain: "none", cookie_prefix: "bvga", cookie_flags: "SameSite=Lax;Secure",
      page_location: canonicalOrigin + safePath(), page_referrer: "", page_title: safePath(),
      ignore_referrer: true, linker: { domains: [], accept_incoming: false },
    });
    for (const args of pending) send(...args);
    pending = [];
    const script = el.contentDocument.createElement("script");
    script.referrerPolicy = "no-referrer";
    script.src = "https://www.googletagmanager.com/gtag/js?id=" + id;
    el.contentDocument.head.append(script);
  };
  document.body.append(el);
  document.addEventListener("click", contactClick, true);
  pageView();
}

function stop() {
  if (frame?.contentWindow) Reflect.set(frame.contentWindow, "ga-disable-" + id, true);
  frame?.remove();
  frame = undefined;
  send = undefined;
  pending = [];
  campaign = {};
  document.removeEventListener("click", contactClick, true);
}

function clearCookies() {
  try {
    for (const cookie of document.cookie.split(";")) {
      const key = cookie.trim().split("=")[0];
      if (key.startsWith("bvga")) document.cookie = key + "=; Path=/; Max-Age=0; SameSite=Lax; Secure";
    }
  } catch { /* Cookies may be blocked. */ }
}

export function choose(choice: Choice) {
  try {
    if (choice === "declined") localStorage.removeItem(preference);
    localStorage.setItem(preference, choice);
  } catch { /* This page only. */ }
  if (choice === "accepted") start();
  else { stop(); clearCookies(); }
}

export function watchChoice(update: (value: Choice | null) => void) {
  function sync() {
    const choice = readChoice();
    if (choice === "accepted") start();
    else { stop(); clearCookies(); }
    update(choice);
  }
  function changed(e: StorageEvent) {
    if (e.key === preference || e.key === null) sync();
  }
  sync();
  window.addEventListener("storage", changed);
  window.addEventListener("pageshow", sync);
  return () => {
    stop();
    window.removeEventListener("storage", changed);
    window.removeEventListener("pageshow", sync);
  };
}
