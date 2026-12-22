# CloudCore website — open items

Everything below needs an owner decision or a fact only CloudCore can supply.
Nothing here was invented; placeholders are marked `TODO` in the HTML
(visible yellow `[TODO: …]` tags on the legal pages, HTML comments elsewhere).

## Blocking before going live

| # | Item | Where |
|---|------|-------|
| 1 | ~~Web3Forms access key~~ — done. Send a test submission from the live site and confirm it arrives. Consider enabling Web3Forms' own spam filtering/captcha in its dashboard if spam gets through. | `index.html` (contact form) |
| 2 | **Legal entity name** (e.g. "CloudCore USA LLC"?). | Privacy, Terms, footer © line |
| 3 | **Mailing address** for the legal pages. | Privacy, Terms |
| 4 | **Effective dates** for Privacy Policy and Terms. | Privacy, Terms |
| 5 | **Attorney review** of Privacy Policy and Terms, then remove the yellow DRAFT notice. | Privacy, Terms |
| 6 | **Governing law state and venue county.** | Terms |
| 7 | **Data retention period** for contact form submissions. | Privacy |
| 8 | **Email provider** that receives form mail (e.g. Microsoft 365). | Privacy |
| 9 | **BAA wording:** confirm CloudCore signs Business Associate Agreements with healthcare clients when PHI is involved. | Privacy |
| 10 | **Testimonials:** confirm permission from each person to be quoted, current names and titles, and that "four years" / "since 2017" are accurate given the Connexial → CloudCore rename. Also: is "Jennifer Rogriguez" a typo for "Rodriguez"? (Left unchanged.) | `index.html` #testimonials |

## Claims removed pending confirmation

These were on the old site and are **not** on the new one. Confirm any you can back up and they can be added back.

- "100% Email Uptime – Guaranteed"
- "award-winning Miami IT Support Company"
- "Exceptional Service. Less Disruption. **100% Guaranteed.**"
- "certified by Microsoft, VMware, Dell, EMC, HP, IBM Lenovo, Citrix, Cisco"
  - *Added back (owner-confirmed):* team includes certified solutions architects across AWS, Microsoft Azure and Google Cloud.
    Microsoft certifications listed on the About section (7 current, verified from certificates on 2026-12-22).
    Left off because expired: Azure Security Engineer Associate (2023-09-30), DevOps Engineer Expert (2022-03-15).
    **Renew Azure AI Engineer Associate before 2027-02-24** (free online renewal opens 180 days before expiry) or remove it from the site.
    Still to add: AWS and Google Cloud certifications (owner to provide), and a Microsoft Learn transcript link for verification.
- "help desk available 24x7x365" / "24/7 Online Support"
- "restore … entire environments **in minutes**"
- "security patches and updates **weekly**" (now "on a regular schedule")
- "**FREE** Network Assessment" (now "IT assessment")
- "World Class IT Support"
- "Web Application" service card (didn't fit an MSP; dropped)

Light grammar/punctuation fixes were applied inside the testimonial quotes
(hyphenation, a colon, "the Dominican Republic"); "Conexial" → "CloudCore" as requested.

## Content to supply (optional but recommended)

- Business hours (contact section).
- Street address, if you want it public — strengthens local SEO and lets us add it to the JSON-LD `address` field.
- Founding year and team size (About section). Optional: exact cloud certification names / Credly badge links.
- Whether to say "formerly Connexial" (helps returning clients and search continuity).
- Social profile URLs (footer). Icons were removed rather than linking to `#`.
- An SVG version of the logo (current mark is cropped from the PNG). The cyan logo
  works with the teal accent, but a purple/navy variant would fit the palette better.
- Google Business Profile URL and review link, if any.

## Repository / deploy decisions

- **Old template files are no longer referenced** but were not deleted (needs your OK):
  `style.css`, `css/`, `js/`, `fonts/`, `img/` (incl. stock photos and 470 KB logo PNG), and three committed `.DS_Store` files.
- GitHub Pages: confirm **Enforce HTTPS** is enabled for cloudcoreusa.com (couldn't check from here).
- GitHub Pages can't send security headers (CSP, HSTS, X-Frame-Options). For a security-focused MSP,
  consider Azure Static Web Apps or Cloudflare in front later.

## SEO — off-site steps only you can do (highest impact first)

1. **Google Business Profile** — create/claim it for CloudCore with the same name, phone (786-354-2136) and
   website. For a local MSP this matters more than anything on the site. Ask happy clients for Google reviews.
2. **Google Search Console** — add a *Domain* property for `cloudcoreusa.com` (verify with a DNS TXT record),
   then submit `https://cloudcoreusa.com/sitemap.xml`. Do the same in **Bing Webmaster Tools** (it can import from GSC).
3. **NAP consistency** — use the exact same Name, Address, Phone everywhere (GBP, LinkedIn, Yelp, BBB, Clutch,
   Apple Business Connect). Once the address is confirmed, add it to the JSON-LD `address` field.
4. **Update old listings** that still say **Connexial** to CloudCore, and link them to cloudcoreusa.com.
5. **Social profiles** — send the URLs; they'll be added to the footer and to JSON-LD `sameAs`.
6. **Law-firm testimonial** — the law-firm page has none. One genuine quote (with permission) would help it convert.
7. **Spanish version** — a large share of Miami searches are in Spanish. A `/es/` version with `hreflang`
   tags is the next-biggest content opportunity.

On-site SEO already in place: unique titles/descriptions, canonical URLs, Open Graph/Twitter cards,
JSON-LD (WebSite, ProfessionalService + service catalog, Service, BreadcrumbList, FAQPage),
industry landing pages for medical offices and law firms, sitemap.xml, robots.txt, llms.txt, fast pages (~75 KB compressed home page).
Note: Google currently shows FAQ rich results only for a narrow set of sites; the FAQ markup still helps other search and AI engines.
