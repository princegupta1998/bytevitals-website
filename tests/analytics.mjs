// Build with NEXT_PUBLIC_GA_MEASUREMENT_ID=G-PG1253DVQ2, run next start -p 3171.
// Run with Node and playwright-core installed. CHROMIUM_PATH selects Chromium.
// Optional GTAG_FILE points at a local copy of the stream's public gtag.js.
// No browser requests pass through to production or to a real collector.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
const { chromium } = createRequire(import.meta.url)("playwright-core");
const origin = "https://www.bytevitals.com";
const local = "http://127.0.0.1:" + Number(process.env.TEST_PORT || 3171);
const real = process.env.GTAG_FILE;
const tag = real
  ? readFileSync(real, "utf8")
  : `
// Contract test only. Emit requests from the frame and inspect them at the
// network boundary. No simulation of Google's session processing.
const queue = window.dataLayer;
function readCommand(args) {
  const [cmd, name, fields] = args;
  if (cmd !== 'event') return;
  const data = new URLSearchParams({en:name,dl:fields.page_location,dt:fields.page_title});
  for (const [key, wire] of Object.entries({campaign_source:'cs',campaign_medium:'cm',channel:'ep.channel',acquisition_channel:'ep.acquisition_channel',page_referrer:'dr'})) {
    if (fields[key]) data.set(wire, fields[key]);
  }
  navigator.sendBeacon('https://www.google-analytics.com/g/collect?' + data);
}
queue.forEach(readCommand);
queue.push = function(args){ readCommand(args); return Array.prototype.push.call(this,args) };
document.cookie='bvga_ga=mock; Path=/; Secure';
`;
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH || "/usr/bin/chromium",
  args: [
    "--host-resolver-rules=MAP * ~NOTFOUND",
    "--disable-background-networking",
  ],
});
try {
  const ctx = await browser.newContext({
    serviceWorkers: "block",
    reducedMotion: "reduce",
  });
  const p = await ctx.newPage();
  p.setDefaultTimeout(9000);
  let outcome = "fake",
    autofilled = 0,
    submitted = 0,
    loads = 0;
  const hits = [],
    violations = [];
  const count = (name) => hits.filter((h) => h.en === name).length;
  // Hydration can take longer than the duplicate-detection window. Wait for
  // the expected hit first, then give late duplicates the full window too.
  const settle = async (expectedViews = 0) => {
    const deadline = Date.now() + 5000;
    while (count("page_view") < expectedViews && Date.now() < deadline) {
      await p.waitForTimeout(50);
    }
    await p.waitForTimeout(real ? 3000 : 400);
  };
  await ctx.route("**/*", async (route) => {
    const req = route.request(),
      u = new URL(req.url());
    if (u.origin === origin) {
      if (u.pathname === "/api/lead") {
        submitted++;
        if (req.postDataJSON().company_site) {
          autofilled++;
          return route.fulfill({ json: { ok: true } });
        }
        if (outcome === "fail") return route.fulfill({ status: 502, json: { message: "mock failure" } });
        if (outcome === "empty") return route.fulfill({ status: 204 });
        if (outcome === "invalid") return route.fulfill({ status: 200, body: "not JSON" });
        if (outcome === "partial") return route.fulfill({ json: { accepted: true } });
        if (outcome === "string") return route.fulfill({ json: { ok: true, accepted: "true" } });
        return route.fulfill({ json: outcome === "fake" ? { ok: true } : { ok: true, accepted: true } });
      }
      if (req.method() !== "GET" || u.pathname.startsWith("/api/"))
        return route.abort();
      const headers = req.headers();
      delete headers.host;
      const response = await ctx.request.get(local + u.pathname + u.search, {
        headers,
        maxRedirects: 0,
      });
      return route.fulfill({ response });
    }
    if (req.headers().referer) violations.push("HTTP referrer");
    if (u.href === "https://www.googletagmanager.com/gtag/js?id=G-PG1253DVQ2") {
      loads++;
      return route.fulfill({
        contentType: "application/javascript",
        body: tag,
      });
    }
    if (
      ["www.google-analytics.com", "region1.google-analytics.com"].includes(
        u.hostname,
      ) &&
      u.pathname === "/g/collect"
    ) {
      for (const row of (req.postData() || "").split("\n")) {
        const hit = {
          ...Object.fromEntries(u.searchParams),
          ...Object.fromEntries(new URLSearchParams(row)),
        };
        if (
          hit.dr ||
          hit.uid ||
          hit.dl?.includes("?") ||
          /private-test|123456789|mailto:|wa\.me|@|analytics-frame|ByteVitals analytics/i.test(
            JSON.stringify(hit),
          )
        )
          violations.push("unsafe payload");
        if (hit.en) hits.push(hit);
      }
      return route.fulfill({ status: 204 });
    }
    violations.push("unexpected external host " + u.hostname);
    return route.abort();
  });
  const click = (name, page = p) =>
    page.getByRole("button", { name, exact: true }).click();
  const views = () => hits.filter((h) => h.en === "page_view").map((h) => h.dl);
  const path =
    "/free-audit?ref=instagram&email=private-test%40example.org#private-test";
  await p.goto(origin + path);
  await click("Decline");
  await p.reload();
  await settle();
  assert.equal(loads, 0);
  assert.equal(hits.length, 0);
  assert.equal(
    (await ctx.cookies()).some((c) => c.name.startsWith("bvga")),
    false,
  );
  await click("Privacy settings");
  await click("Accept");
  await p.waitForSelector('iframe[title="Optional analytics"]', {
    state: "attached",
  });
  await settle(1);
  assert.deepEqual(views(), [origin + "/free-audit"]);
  assert.equal(hits.find((h) => h.en === "page_view").cs, "instagram");
  assert.equal(hits.find((h) => h.en === "page_view").cm, "social");
  const frame = p
    .frames()
    .find((f) => f.url().endsWith("/analytics-frame.html"));
  assert.ok(
    await frame.evaluate(() => {
      const config = window.dataLayer.find((a) => a[0] === "config")?.[2];
      const consent = window.dataLayer.find((a) => a[0] === "consent")?.[2];
      return (
        window.dataLayer instanceof Array &&
        config instanceof Object &&
        config.send_page_view === false &&
        !config.allow_google_signals &&
        !config.allow_ad_personalization_signals &&
        consent.analytics_storage === "granted" &&
        ["ad_storage", "ad_user_data", "ad_personalization"].every(
          (key) => consent[key] === "denied",
        )
      );
    }),
  );
  await p.reload();
  await settle(2);
  assert.equal(views().length, 2);
  console.log("consent, refresh, isolated queue and campaign passed");
  await p.locator("form.lead-form button[type=submit]").click();
  assert.equal(submitted, 0);
  for (outcome of ["fail", "fake", "empty", "invalid", "partial", "string"]) {
    await p.fill(".lead-form [name=email]", "private-test@example.org");
    await p.fill(".lead-form [name=website]", "private-test.example.org");
    await Promise.all([
      p.waitForResponse(origin + "/api/lead"),
      p.locator(".lead-form button[type=submit]").click(),
    ]);
    await settle();
    await p.locator('form.lead-form [role="alert"] a[href^="mailto:"]').waitFor();
    assert.equal(await p.locator(".lead-done").count(), 0);
    assert.equal(await p.inputValue(".lead-form [name=website]"), "private-test.example.org");
  }
  assert.equal(count("generate_lead"), 0);
  await p.evaluate(() => {
    const a = document.createElement("a");
    a.href = "mailto:private-test@example.org?body=private-test";
    a.onclick = (e) => e.preventDefault();
    document.body.append(a);
    a.click();
  });
  await p.locator('footer a[href="/contact"]').first().click();
  await p.waitForURL("**/contact");
  await settle(3);
  assert.equal(count("contact_click"), 1);
  assert.equal(count("generate_lead"), 0);
  assert.deepEqual(views(), [
    origin + "/free-audit",
    origin + "/free-audit",
    origin + "/contact",
  ]);
  outcome = "accepted";
  async function simulateAutofill(selector, expectedLeads) {
    const form = p.locator(selector);
    const hidden = form.locator('[name="company_site"]');
    await hidden.evaluate((input) => { input.value = "private-test"; });
    const attempts = submitted;
    await form.locator('button[type="submit"]').click();
    await form.getByRole("alert").waitFor();
    await settle();
    assert.equal(submitted, attempts + 1);
    assert.equal(autofilled, expectedLeads + 1);
    assert.equal(count("generate_lead"), expectedLeads);
    assert.equal(await hidden.inputValue(), "");
    assert.equal(await form.locator("[name=email]").inputValue(), "private-test@example.org");
    assert.equal(await form.locator('a[href^="mailto:"]').count(), 1);
    assert.doesNotMatch(await form.getByRole("alert").innerText(), /spam|honeypot|company_site/i);
    assert.equal(await p.getByText(/Thanks! The team will reply/).count(), 0);
  }
  await p.fill("form.lead-form [name=name]", "private-test");
  await p.fill("form.lead-form [name=email]", "private-test@example.org");
  await p.fill("form.lead-form [name=message]", "private-test 123456789");
  await simulateAutofill("form.lead-form", 0);
  await p.locator("form.lead-form button[type=submit]").click();
  await p.locator(".lead-done").waitFor();
  await settle();
  await click("Ask a question");
  await p.fill("#chat-q", "Talk to a person");
  await p.press("#chat-q", "Enter");
  await p.fill("#cl-name", "private-test");
  await p.fill("#cl-email", "private-test@example.org");
  await simulateAutofill("form.bvc-lead", 1);
  await p.locator("form.bvc-lead button[type=submit]").click();
  await p.getByText(/Thanks! The team will reply/).waitFor();
  await settle();
  assert.deepEqual(
    hits.filter((h) => h.en === "generate_lead").map((h) => h["ep.channel"]),
    ["contact", "chat"],
  );
  console.log(
    "SPA, validation, failure, ignored honeypot, contact and confirmed leads passed",
  );
  await p.keyboard.press("Escape");
  const other = await ctx.newPage();
  await other.goto(origin + "/about");
  await settle(4);
  assert.equal(views().length, 4);
  await click("Privacy settings", other);
  await click("Withdraw consent", other);
  await settle();
  for (const page of [p, other])
    assert.equal(
      await page.locator('iframe[title="Optional analytics"]').count(),
      0,
    );
  assert.ok(!(await ctx.cookies()).some((c) => c.name.startsWith("bvga")));
  const before = hits.length;
  await p.reload();
  await settle();
  assert.equal(hits.length, before);
  await click("Privacy settings");
  await click("Accept");
  await settle(5);
  assert.equal(views().length, 5); // Only the refreshed page is new.
  await other.close();
  console.log("cross-tab consent, withdrawal and re-accept passed");
  // Same document and same visit: toggling consent must not count a second view.
  const initial = views();
  const documentStart = await p.evaluate(() => performance.timeOrigin);
  const toggle = async (choice) => {
    await click("Privacy settings");
    await click(choice);
    await settle();
  };
  await toggle("Withdraw consent");
  const framesLoaded = loads;
  await toggle("Accept");
  assert.equal(loads, framesLoaded + 1);
  assert.deepEqual(views(), initial);
  assert.equal(await p.evaluate(() => performance.timeOrigin), documentStart);

  // A fresh visit to A counts once, even if both SPA transitions were declined.
  await toggle("Withdraw consent");
  const idle = [loads, hits.length];
  for (const path of ["/about", "/contact"]) {
    await p.locator(`footer a[href="${path}"]`).first().click();
    await p.waitForURL(origin + path);
    await settle();
    assert.equal(await p.evaluate(() => performance.timeOrigin), documentStart);
    assert.deepEqual([loads, hits.length], idle);
  }
  await toggle("Accept");
  assert.deepEqual(views(), [...initial, origin + "/contact"]);
  console.log("same-page reaccept and declined A → B → A passed");

  for (const [search, referer, source, medium] of [
    ["?ref=google-business", undefined, "google-business", "organic"],
    ["?ref=adsthumb-uae-1", undefined, "poster", "offline"],
    [
      "?utm_source=instagram&utm_medium=social&utm_campaign=private-test",
      undefined,
      "instagram",
      "social",
    ],
    ["", "https://www.google.com/search?q=private-test", "google", "organic"],
    ["", "https://www.google.com.example.org/private-test"],
    ["?gclid=private-test", "https://www.google.com/"],
    ["?ref=instagram&ref=private-test"],
    ["?ref=instagram&ref=instagram"],
    ["?ref=instagram&REF=google-business"],
    ["?ref=instagram&utm_source=google&utm_medium=organic"],
    ["?utm_source=instagram&utm_medium=social&ref=google-business"],
    ["?ref=instagram&utm_campaign=private-test"],
    ["?utm_source=instagram&utm_source=google&utm_medium=social"],
    ["?utm_source=google&utm_medium=organic&UTM_MEDIUM=cpc"],
    ["?utm_source=google&utm_medium=organic&gclid=private-test"],
    ["?ref=google-business&msclkid=private-test"],
    ["?GCLID=private-test&ref=instagram", "https://www.google.com/"],
    ["?wbraid=&utm_source=google&utm_medium=organic"],
    ["?fbclid=private-test", "https://www.instagram.com/"],
    ["?utm_medium=cpc", "https://www.google.com/"],
    ["?utm_source=private-test&utm_medium=social"],
    ["?ref=private-test"],
    [""],
  ]) {
    const previous = views().length;
    await p.goto(origin + "/about" + search, { referer });
    await settle(previous + 1);
    assert.equal(views().length, previous + 1);
    const hit = hits.filter((h) => h.en === "page_view").at(-1);
    assert.equal(hit.cs, source);
    assert.equal(hit.cm, medium);
    assert.equal(hit["ep.acquisition_channel"], source);
    assert.equal(hit.dl, origin + "/about");
  }
  assert.equal(count("generate_lead"), 2);
  assert.equal(count("contact_click"), 1);
  assert.deepEqual(violations, []);
  console.log(
    "sanitization and source cases passed:",
    views().length,
    "page views;",
    real ? "offline Google library" : "contract mock",
  );
} finally {
  await browser.close();
}
