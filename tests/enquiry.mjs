// Run against a local production build with playwright-core and Chromium installed.
// TEST_PORT=3000 node tests/enquiry.mjs. Never forward form requests to a server.
import assert from "node:assert/strict";
import { createRequire } from "node:module";
const { chromium } = createRequire(import.meta.url)("playwright-core");
const origin = "http://127.0.0.1:" + Number(process.env.TEST_PORT || 3000);
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || "/usr/bin/chromium" });
try {
  for (const width of [320, 375, 390, 1440]) {
    const page = await browser.newPage({
      viewport: { width, height: 812 }, isMobile: width < 600, hasTouch: width < 600,
      reducedMotion: width === 320 ? "reduce" : "no-preference", serviceWorkers: "block",
    });
    page.setDefaultTimeout(10000);
    const requests = [];
    await page.route("**/*", (route) => {
      const req = route.request();
      if (req.url() === origin + "/api/lead" && req.method() === "POST") {
        requests.push(req.postDataJSON());
        return requests.length === 1
          ? route.fulfill({ status: 502, json: { message: "Delivery failed" } })
          : route.fulfill({ json: { ok: true, accepted: true } });
      }
      return req.url().startsWith(origin + "/") && req.method() === "GET" ? route.continue() : route.abort();
    });

    const article = "/blog/shopify-vs-woocommerce";
    const path = width === 390 ? article : width === 375 ? "/free-audit" : "/";
    await page.goto(origin + path + "?ref=instagram");
    if (path === article) {
      assert.equal(await page.locator('link[rel="canonical"]').getAttribute("href"), "https://www.bytevitals.com" + article);
      const prose = page.locator("article.prose");
      await prose.getByRole("heading", { name: /Instagram or WhatsApp/ }).waitFor();
      assert.equal(await prose.locator("table").first().locator("tbody tr").count(), 4);
      for (const slug of ["shopify-development", "woocommerce-development"]) {
        assert.equal(await prose.locator(`a[href="/services/${slug}"]`).count(), 1);
      }
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    }
    const form = page.locator("form.lead-form");
    const submit = form.locator('button[type="submit"]');
    if (width === 375) {
      await submit.click();
      await page.waitForSelector('input[name="website"]:required:focus[aria-invalid="true"]');
    }
    await page.locator('a[href="/contact?topic=first-store#enquiry"]').first().click();
    await page.waitForURL("**/contact?topic=first-store#enquiry");
    await page.waitForFunction(() => document.querySelector('textarea[name="message"]')?.value.includes("first online store"));
    // Allow the desktop route animation to finish before checking anchor position.
    await page.waitForTimeout(1200);
    const { y } = await form.boundingBox();
    assert.ok(y >= 80 && y < 250, "Form must open below the fixed header");
    assert.equal(await form.locator('[name="website"]').evaluate((el) => el.required), false);
    await submit.click();
    await page.waitForSelector('input[name="name"]:focus[aria-invalid="true"]');
    const error = await page.locator("#name-err").boundingBox();
    assert.ok(error.y > 80 && error.y + error.height < 812);
    assert.equal(requests.length, 0);

    await form.locator('[name="name"]').fill("Example store");
    await form.locator('[name="email"]').fill("shop@example.org");
    await submit.click();
    await form.locator('[role="alert"] a[href^="mailto:"]').waitFor();
    await submit.click();
    await page.getByRole("heading", { name: "Message sent" }).waitFor();
    assert.equal(requests.length, 2);
    assert.deepEqual(requests[0], requests[1]);
    assert.equal(requests[1].source, "instagram");
    assert.equal(requests[1].kind, "contact");
    assert.equal(requests[1].website, "");
    assert.match(requests[1].message, /first online store/);
    console.log(width, "First-store link, focus, fallback and retry passed");
    await page.close();
  }
} finally {
  await browser.close();
}
