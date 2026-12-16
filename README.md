# ByteVitals website

Production website for ByteVitals, built with **Next.js 16 (App Router)**, **React 19** and **TypeScript**.
Every page is pre-rendered as static HTML for speed and SEO. Only the lead form runs on the server.

---

## 1. What's included

| Area | Details |
|---|---|
| Pages (30 indexable) | Home, Services hub + 9 service pages, For agencies (white label), Work (29 live projects grouped by industry, featured bento, hover previews) + case studies, Pricing, About, Blog + 5 articles, Free audit, Contact, 4 location pages (India, USA, UK, UAE), Careers, Privacy, Terms, custom 404 |
| Design | Pixel "byte" → "vitals" logo system, animated intro, WebGL heartbeat orb (desktop only), smooth scrolling, scroll animations, mega menu |
| SEO | Unique titles and descriptions, canonical URLs, Open Graph and Twitter images, XML sitemap, robots.txt, JSON-LD (Organization, WebSite, Service, FAQ, Breadcrumb, BlogPosting), `llms.txt` for AI tools |
| Security | Strict security headers (CSP, HSTS, X-Frame-Options, Referrer-Policy, Permissions-Policy), validated form API with honeypot, origin check, size limit and rate limit, no secrets in the browser |
| Performance | Static pages, self-hosted fonts, WebGL loaded only on large screens after the page is interactive, reduced-motion support |
| Lead form | Free-audit and contact forms send email through Resend |
| Extras | Currency auto-set to INR for visitors from India (USD elsewhere), Vercel Analytics and Speed Insights |

---

## 2. Run it on your computer

Requirements: **Node.js 20.9 or newer** (22 LTS recommended).

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev                  # http://localhost:3000
```

Check everything before deploying:

```bash
npm run check   # generate route types + type check + lint + production build
```

---

## 3. Deploy to Vercel (recommended, free to start)

1. **Put the code on GitHub.** Create a new private repository and push this folder:
   ```bash
   git init
   git add .
   git commit -m "ByteVitals website"
   git branch -M main
   git remote add origin https://github.com/YOUR-ACCOUNT/bytevitals-site.git
   git push -u origin main
   ```
2. **Import into Vercel.** Go to vercel.com → *Add New → Project* → select the repository. Vercel detects Next.js automatically. Don't change the build settings.
3. **Add environment variables** (Project → Settings → Environment Variables), from `.env.example`. At minimum:
   - `NEXT_PUBLIC_SITE_URL` = `https://www.bytevitals.com`
   - `RESEND_API_KEY`, `LEAD_TO_EMAIL`, `LEAD_FROM_EMAIL` (see step 4)
   - `NEXT_PUBLIC_WHATSAPP` if you want WhatsApp buttons
4. **Set up form emails with Resend.**
   - Sign up at resend.com → *Domains* → add `bytevitals.com` → add the DNS records it shows at your domain registrar → wait until verified.
   - *API Keys* → create a key → paste it as `RESEND_API_KEY` in Vercel.
   - Set `LEAD_FROM_EMAIL` to an address on that domain, e.g. `ByteVitals Website <website@bytevitals.com>`.
5. **Deploy.** Click *Deploy*. After changing environment variables later, use *Deployments → Redeploy*.
6. **Connect your domain.** Project → Settings → Domains → add `bytevitals.com` and `www.bytevitals.com`. Add the DNS records Vercel shows. Set `www.bytevitals.com` as primary (or the other way round, but make it match `NEXT_PUBLIC_SITE_URL`). HTTPS is automatic.
7. **Test the live site:** submit the free-audit form and the contact form and confirm the emails arrive. Switch the pricing currency. Open a page on your phone.

Preview deployments (from branches or pull requests) automatically block search engines, so only the production site is indexed.

### Hosting elsewhere

Any Node.js host works (Render, Railway, a VPS with PM2, etc.):

```bash
npm ci
npm run build
npm start        # serves on port 3000, put it behind HTTPS (Nginx/Caddy)
```

Notes for non-Vercel hosting: Vercel Analytics is skipped automatically, and the INR/USD auto-switch needs the
`x-vercel-ip-country` header, so visitors default to USD (they can still switch manually). The form rate limiter is
per server instance; for many instances, swap it for a shared store such as Upstash Redis.

---

## 4. After going live (SEO setup)

1. **Google Search Console** → add property `https://www.bytevitals.com` → verify (paste the code into `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` and redeploy, or verify by DNS) → *Sitemaps* → submit `sitemap.xml`.
2. **Bing Webmaster Tools** → import from Google Search Console (also covers ChatGPT search, which uses Bing's index).
3. **Google Business Profile** for the head office.
4. Create profiles on **Clutch**, **GoodFirms** and the **Shopify Partner Directory**, using the same company name, description and website everywhere (this helps AI search too).
5. Check performance in Vercel → Speed Insights after a few days of traffic.

---

## 5. Before launch: content to replace

Everything is in `src/lib/` so content can be edited without touching design code.

| File | What to change |
|---|---|
| `src/lib/site.ts` | `legalName` (registered company name), office `address`, and **`stats`** (only real, verifiable numbers) |
| `src/lib/portfolio.ts` | The 29 live projects on the Work page, grouped into 7 industries. Each has a one-line `about`, and `featured: true` puts it in the top bento. To show a real screenshot, save it as `public/work/<id>.jpg` (about 1600x1000) and set `image: "/work/<id>.jpg"`. Use client screenshots only with permission |
| `src/lib/content.ts` → `cases` | Replace the 3 **sample** case studies with real projects. Set `sample: false` on real ones so they're indexed and added to the sitemap |
| `src/lib/content.ts` → `plans` | Final monthly plan prices |
| `src/lib/services.ts` | Starting prices (`price`) for each service, if different |
| `src/app/page.tsx` | Hero chips (`+184%`, `96`) and the AI "monthly report" example are illustrations; keep them labelled as examples or replace with real results |
| `src/lib/content.ts` → `departments` | Department lead names, if you want to show them |
| `src/app/privacy`, `src/app/terms` | Have a lawyer review before launch |

Add real client logos and reviews when you have them (never invented ones).

### Adding a blog post
Add an entry to `src/lib/posts.ts` (copy an existing one). It appears on the blog, in the sitemap and in `llms.txt` automatically.

### Adding a service, location or case study
Add an entry to `services.ts` or `content.ts`. Pages, navigation, sitemap and structured data update automatically.

---

## 6. Project structure

```
src/
  app/                 pages (one folder per URL), API route, sitemap, robots, manifest, llms.txt
    api/lead/route.ts  lead form endpoint
    base.css           approved homepage design system
    pages.css          inner page styles
  components/          Nav, Footer, Logo, Motion (animations), Intro, Orb (WebGL), LeadForm, Plans, Faq...
  lib/                 site config and all page content (services, cases, posts, pricing, locations, SEO helpers)
  proxy.ts             sets the currency cookie from the visitor's country
public/                share image and app icons
next.config.ts         security headers and redirects
```

## 7. Tech notes

- Animations: GSAP (with ScrollTrigger and SplitText) and Lenis. All scroll animations are declared with `data-anim` attributes and created in page order, so pinned sections never throw off later animations.
- Visitors with "reduce motion" enabled get a calm, static version.
- If JavaScript fails to load, all content is still shown after 5 seconds.
# bytevitals-website
