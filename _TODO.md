# CloudCore website — open items

Everything below needs an owner decision or a fact only CloudCore can supply.
Nothing here was invented; placeholders are marked `TODO` in the HTML
(visible yellow `[TODO: …]` tags on the legal pages, HTML comments elsewhere).

## Blocking before going live

| # | Item | Where |
|---|------|-------|
| 1 | **Web3Forms access key.** Create a free account at web3forms.com with the inbox that should receive leads, then replace `TODO_WEB3FORMS_ACCESS_KEY`. Until then the form shows "not connected yet" and points people to phone/email. | `index.html` (contact form) |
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
- Founding year, team size, real certifications held by staff (About section).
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
- After go-live: submit `https://cloudcoreusa.com/sitemap.xml` in Google Search Console and Bing Webmaster Tools.
