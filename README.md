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
| `src/app/(site)/page.tsx` | The AI "monthly report" example is an illustration; keep it labelled as an example or replace it with a real result |
| `src/lib/content.ts` → `departments` | Department lead names, if you want to show them |
| `src/app/(site)/privacy`, `src/app/(site)/terms` | Have a lawyer review before launch |

Add real client logos and reviews when you have them (never invented ones).

### Project screenshots and logos
- Screenshots live in `public/work/<project-id>.webp` (full page, 1200px wide) and `<project-id>-mobile.webp` (phone). Logos live in `public/clients/<project-id>.webp`. Sizes and logo tile colours are listed in `src/lib/work-media.ts`.
- Six sites were offline when the screenshots were taken (NYK Clothing, Kidopazl, RANA Canada, Vote For Bihar, Paula Frassinetti, Mass For Awareness). They show designed previews, marked `concept: true` in `work-media.ts` and left out of the image sitemap. When a site is back, replace its two image files with real screenshots and remove `concept: true`.
- To add a project: add it to `src/lib/portfolio.ts`, put its screenshots and logo in the folders above, and add a line to `work-media.ts`.

### Adding a blog post
Use the CMS at **/studio** (see "Blog CMS" below). Posts appear on the blog, category pages, related service pages, the sitemap, RSS and `llms.txt` automatically.

### Adding a service, location or case study
Add an entry to `services.ts` or `content.ts`. Pages, navigation, sitemap and structured data update automatically.

---

## Blog CMS (Sanity)

Writers manage posts at **https://www.bytevitals.com/studio**: a visual editor with title, cover image, key takeaways, rich text, tables, callouts, FAQs, author, category and an SEO tab. Posts appear at `/blog`. Until Sanity is connected, the blog shows the 5 built-in guides from `src/lib/posts.ts`.

### One-time setup (about 15 minutes)

1. **Create the project.** Sign up free at [sanity.io](https://www.sanity.io), then go to **sanity.io/manage → Create project** (name it "ByteVitals", dataset `production`, **public** visibility). Copy the **Project ID**.
2. **Allow the website to use it.** In the project, open **API → CORS origins → Add**:
   - `https://www.bytevitals.com` and tick **Allow credentials**
   - `http://localhost:3000` and tick **Allow credentials** (for local work)
3. **Add settings to Vercel** (Project → Settings → Environment Variables) and to your `.env.local`:
   ```
   NEXT_PUBLIC_SANITY_PROJECT_ID=your-project-id
   NEXT_PUBLIC_SANITY_DATASET=production
   SANITY_REVALIDATE_SECRET=any-long-random-string
   ```
   Then redeploy.
4. **Instant publishing.** In sanity.io/manage → **API → Webhooks → Create webhook**:
   - URL: `https://www.bytevitals.com/api/revalidate`
   - Dataset: `production` · Trigger on: Create, Update, Delete
   - Filter: `_type in ["post", "author", "category"]`
   - Projection: `{_type, "slug": slug.current}`
   - HTTP method: POST · Secret: the same value as `SANITY_REVALIDATE_SECRET`

   Without the webhook, changes still go live within an hour.
5. **Import the 5 existing guides** (from your project folder, with `.env.local` filled in):
   ```bash
   npm run cms:login      # opens the browser to sign in to Sanity
   npm run cms:migrate    # copies the guides, categories and a team author into Sanity
   ```
   Safe to run again: it never overwrites posts you've edited.
6. **Invite the team.** sanity.io/manage → **Members → Invite** (writers as Editor). They sign in at `/studio`.

### Writing guidelines for the team
- **Title:** 40 to 65 characters, main keyword near the start. Use the SEO tab for a shorter Google title if needed.
- **Excerpt:** 140 to 160 characters; it becomes the Google description.
- **Key takeaways:** 3 to 5 bullets. AI tools often quote these.
- **Headings:** Heading 2 for main sections (they build the table of contents), Heading 3 inside them. Never skip levels.
- **Images:** always fill in alt text. Landscape covers at least 1600 x 900.
- **Links:** link to 1 to 3 relevant service pages (for example `/services/shopify-development`) and other guides.
- **FAQs:** 3 to 5 real customer questions with direct answers.
- **Related services:** pick 1 to 3 so the post appears on those service pages.
- **Updates:** when you substantially improve a post, set "Last meaningful update".

---

## 6. Project structure

```
src/
  app/
    (site)/            every public page (one folder per URL) with the site layout (nav, footer, motion)
    studio/            the blog CMS (Sanity Studio), with its own security policy
    api/lead/          lead form endpoint
    api/revalidate/    Sanity publish webhook
    og/                generated share images (/og?title=...)
    sitemap.ts, robots.ts, llms.txt, llms-full.txt, manifest.ts
    base.css           approved homepage design system
    pages.css          inner page styles
  components/          Nav, Footer, Logo, Motion, Intro, Orb, LeadForm, Plans, Faq, blog/ (cards, post body, images)
  lib/                 site config and page content (services, cases, pricing, locations), blog.ts (data layer), seo.ts
  sanity/              CMS settings, client and content schemas (post, author, category, SEO)
  proxy.ts             sets the currency cookie from the visitor's country
sanity.config.ts       Studio configuration
scripts/migrate-posts.ts  one-time import of the built-in guides
public/                share image and app icons
next.config.ts         security headers and redirects
```

## 7. Tech notes

- Animations: GSAP (with ScrollTrigger and SplitText) and Lenis. All scroll animations are declared with `data-anim` attributes and created in page order, so pinned sections never throw off later animations.
- Visitors with "reduce motion" enabled get a calm, static version.
- If JavaScript fails to load, all content is still shown after 5 seconds.

### Website assistant (chat)
A free chat assistant (no AI API, no running cost) answers from the site's own content:
services, prices, plans, hosting and FAQs in `src/lib/`. When you change a price or FAQ, its answers update too.
- Teach it something new: add an entry to `EXTRA` in `src/lib/chat-kb.ts`.
- If it isn't sure, it says so and offers a contact form that emails the lead (same as the contact form), plus WhatsApp and email.
- It loads only when someone clicks "Ask us", so it doesn't slow pages down.
- Any link or button with `data-open-chat` opens it.

### Recommended tools and Hostinger referral
- All tools live in `src/lib/tools.ts` and appear on `/tools`, in blog guides (block `{ t: "tool", id: "hostinger" }`, or "Recommended tool" in Sanity) and in the chat.
- Referral/affiliate links go through `/go/<id>` (e.g. `/go/hostinger`), are marked `rel="sponsored nofollow"` and are kept out of Google.
- To change the Hostinger link, edit `affiliateUrl` in `src/lib/tools.ts`, or set `HOSTINGER_AFFILIATE_URL` in Vercel.
- Never buy through your own referral link: that breaks Hostinger's terms.

### Website hosting plan
The yearly hosting plan (₹1,500 / $25 / £20) is `hostingPlan` in `src/lib/content.ts`. Edit the feature list there to match exactly what you provide.
