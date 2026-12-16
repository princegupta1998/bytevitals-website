# ByteVitals SEO plan

What's already built into the site, what to do after launch, and what to write next.
Search volumes aren't listed here: check them in Google Search Console, Ahrefs, Semrush or Google Keyword Planner before choosing topics.

## 1. Already done in the website

**Technical**
- Fast static pages, Core Web Vitals in the green (LCP about 1s, no layout shift), mobile-first.
- One H1 per page, no skipped heading levels, descriptive link text, alt text on images.
- Unique title (about 60 characters max) and meta description (about 160 characters max) on every page.
- Canonical URL on every page; www and https enforced with permanent redirects.
- XML sitemap with real last-modified dates (blog posts update it automatically).
- robots.txt: blocks /api and /studio, welcomes AI search crawlers (GPTBot, ClaudeBot, PerplexityBot, Google-Extended and others).
- Preview deployments are blocked from Google, so only the live site is indexed.
- Thin pages (sample case studies, one-post categories) are set to noindex.

**Structured data (schema.org)**
- Organization + ProfessionalService (with areas served, topics, contact point).
- WebSite, BreadcrumbList on every inner page.
- Service on each service page (with starting prices) and on each location page (with its own country).
- FAQPage on home, services, pricing, white-label, audit and blog posts with FAQs.
- Blog + BlogPosting with author (Person, with job title and LinkedIn when set), dates, image and section.

**AI search (GEO/AEO)**
- `/llms.txt`: summary of services, pages, work and guides for AI tools.
- `/llms-full.txt`: full text of every guide.
- Blog posts have "Key takeaways" and FAQs, the formats AI answers quote most.
- Author boxes and dates on posts (trust signals, E-E-A-T).

**Sharing**
- Branded share image generated for every page (`/og?title=...`), or the post's cover image.
- RSS feed at `/blog/rss.xml`.

**Internal linking**
- Service pages show guides tagged with that service; posts link back to their services.
- Homepage shows the latest 3 guides. Blog has category pages.

## 2. After launch (do these in the first week)

1. **Google Search Console:** add `https://www.bytevitals.com`, verify, submit `sitemap.xml`. Use URL Inspection → Request indexing for the homepage, services and white-label page.
2. **Bing Webmaster Tools:** import from Search Console and submit the sitemap. ChatGPT search uses Bing's index, so this matters for AI visibility.
3. **Google Business Profile** for the office (needs a real address).
4. **Profiles with identical name, description and URL:** LinkedIn company page, Clutch, GoodFirms, DesignRush, Shopify Partner Directory, Crunchbase. Then add the LinkedIn URL in Vercel (`NEXT_PUBLIC_LINKEDIN_URL`) so it appears in the site's schema.
5. **Reviews:** ask 5 to 10 past clients for Clutch or Google reviews. Never post invented ones.

## 3. Page to keyword map

Each page targets one main search intent. Don't write blog posts that compete with these pages for the same term; link to them instead.

| Page | Main target | Supporting terms |
|---|---|---|
| `/` | Shopify and WordPress agency | web development and SEO agency India |
| `/services/shopify-development` | Shopify development agency | Shopify store design, Shopify experts India, hire Shopify developer |
| `/services/woocommerce-development` | WooCommerce development company | WooCommerce developer, custom WooCommerce store |
| `/services/store-management` | Shopify store management services | ecommerce store management, Shopify virtual assistant |
| `/services/web-development` | website development company | business website development, WordPress development company |
| `/services/seo-ai-search` | SEO services (AEO, GEO) | generative engine optimization services, AI search optimization agency |
| `/services/content-writing` | content writing services | blog writing services, human written content |
| `/services/website-maintenance` | website maintenance services | WordPress maintenance plans, Shopify maintenance |
| `/white-label` | white label web development | white label Shopify development, white label SEO India, outsource web development |
| `/locations/usa` | offshore Shopify development USA | outsource web development to India |
| `/locations/uk` | web development partner UK | offshore WordPress development UK |
| `/locations/uae` | Shopify agency UAE | website development Dubai |

## 4. Next 20 guides to write

Grouped so each group supports a money page. Aim for 2 posts a month, each 1,200 to 2,000 words, written by the person who does the work.

**White-label and agencies (supports /white-label: the highest-value audience)**
1. How to choose a white-label web development partner: 12 questions to ask
2. White-label SEO: what agencies should expect in reports and pricing
3. Outsourcing Shopify development to India: costs, time zones and how to make it work
4. Agency margin math: when white-label beats hiring in-house
5. NDA, ownership and handover: protecting your agency's clients when outsourcing

**Shopify (supports Shopify development and store management)**
6. Shopify Plus vs Shopify: when is upgrading worth it?
7. How to migrate from WooCommerce to Shopify without losing SEO
8. Shopify speed optimization: a practical checklist
9. Best Shopify apps for D2C brands (by stage of growth)
10. Shopify store launch checklist: 40 things to check before going live

**SEO and AI search (supports SEO & AI search)**
11. How to get your brand mentioned by ChatGPT: a practical guide
12. AEO vs SEO: how to optimize for AI Overviews and featured snippets
13. Technical SEO checklist for e-commerce stores
14. How to measure AI search visibility (and what tools to use)
15. Schema markup for online stores: what actually matters

**WordPress and maintenance**
16. WordPress vs Shopify for a business website (not a store)
17. How much does website maintenance cost? (India, US, UK prices)
18. Signs your website needs a redesign

**Location and pricing intent**
19. How much does a website cost in the UK in 2027? (compare UK agency vs offshore)
20. Hiring a web developer in India vs the US: cost, quality and process

## 5. Monthly routine (SEO person)

- Publish 2 guides; update 1 older guide (set "Last meaningful update" in the CMS).
- Check Search Console: pages with impressions but low clicks → improve title and description; queries ranking 8 to 20 → add a section or FAQ answering them.
- Earn 2 to 4 quality links: guest posts on agency and e-commerce blogs, partner directories, client "website by" credits (with permission), podcasts.
- Test AI visibility: ask ChatGPT, Gemini and Perplexity 10 target questions (for example "best white label Shopify agency in India") and log whether ByteVitals is mentioned.
- Keep the same company description everywhere (site, LinkedIn, Clutch, directories).
