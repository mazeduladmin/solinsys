# Solinsys Technology — Solution & Innovation for Systems

Premium single-page corporate website for **Solinsys Technology**, a technology
company offering custom software, web and mobile applications, enterprise
systems and digital-transformation services. The site is one long scrolling
page anchored by a fixed header, plus standalone legal pages (privacy policy,
terms of service) and a contact API endpoint.

> **Honest by design:** no company history, addresses, registration numbers,
> client names or contact details have been invented. Everything that would
> normally be factual is either a clearly marked placeholder or clearly marked
> demo content — see [Placeholders](#placeholders-awaiting-real-company-data).
> The Work section leads with one real project (PUMS) shown through screenshots
> captured from the running system.

## Tech stack

| Layer      | Choice                                             |
| ---------- | -------------------------------------------------- |
| Framework  | [Next.js 16.5](https://nextjs.org) (App Router)    |
| UI library | React 19                                          |
| Language   | TypeScript                                         |
| Styling    | Tailwind CSS v4 (CSS-first config in `globals.css`)|
| Animation  | `motion` (Framer Motion successor)                 |
| Icons      | `lucide-react`, `react-icons`, `simple-icons`      |

Fonts (Sora, Inter, JetBrains Mono) are self-hosted via `next/font` — no
third-party font requests at runtime.

## Getting started

```bash
npm install        # install dependencies
npm run dev        # dev server at http://localhost:3000
npm run build      # production build
npm start          # serve the production build
npm run lint       # ESLint
```

Optional configuration lives in `.env.local` — copy `.env.example` and fill in
the values you need. The site runs with zero environment variables set
(built-in defaults are used; the phone number stays hidden until configured).

## Deploying to Spaceship Web Hosting

The project targets Spaceship's shared hosting **Setup Node.js App** (cPanel →
Exclusive section), which runs Node apps with Passenger. `server.js` in the
repo root is the startup file it expects.

### Continuous deployment (GitHub Actions) — recommended

Every push to `main` runs `.github/workflows/deploy.yml`, which builds the
site and rsyncs it to the hosting over SSH, then restarts Passenger. The
workflow was verified locally: build passes, lint is clean, and
`npm start` serves all routes (`/`, legal pages, `robots.txt`, and the
`POST /api/contact` endpoint) in production mode.

**One-time setup:**

1. **cPanel → Manage Shell** — enable SSH. Note the server **host/IP** and
   confirm the SSH port (Spaceship documents **21098**).
2. **cPanel → SSH Access → Manage SSH keys → Import** the deploy public key:

   ```
   ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAINH7zSzfjuVamV7T6l9t1oSz48PNPFM1ynhG8dqGh6fh github-actions-solinsys
   ```

   (The matching private key is `~/.ssh/solinsys_deploy` on the machine that
   generated it; paste it into the GitHub secret below.)
3. **cPanel → Setup Node.js App → + Create Application**: Node.js **22**,
   mode **Production**, application root (e.g. `/home/username/solinsys`),
   domain `solinsys.com`, startup file **`server.js`**.
4. **GitHub repo → Settings → Secrets and variables → Actions**:

   | Secret             | Value                                             |
   | ------------------ | ------------------------------------------------- |
   | `SSH_HOST`         | server IP from cPanel → Manage Shell              |
   | `SSH_USERNAME`     | cPanel username                                   |
   | `APP_PATH`         | application root, e.g. `/home/username/solinsys`  |
   | `SSH_PRIVATE_KEY`  | contents of `~/.ssh/solinsys_deploy` (private key)|
   | `SSH_PORT`         | optional — defaults to `21098`                    |

   Optional **variables** (same page, "Variables" tab) — inlined into the
   bundle at build time: `NEXT_PUBLIC_CONTACT_EMAIL`, `NEXT_PUBLIC_CONTACT_PHONE`,
   `NEXT_PUBLIC_CONTACT_ADDRESS`, `NEXT_PUBLIC_MAPS_EMBED_URL`,
   `NEXT_PUBLIC_MAPS_LINK_URL`. Unset variables fall back to built-in defaults.
5. Push to `main` — the **Deploy to Spaceship** action builds, lints,
   uploads the production payload (`.next` without dev/cache, `public/`,
   `server.js`, `node_modules`) and touches `tmp/restart.txt` so Passenger
   reloads.

Notes:

- Runtime-only settings (`CONTACT_WEBHOOK_URL`, `CONTACT_RECIPIENT`) are set
  in the cPanel app's environment variables, not in GitHub — `NEXT_PUBLIC_*`
  values must exist *before* the build, everything else after.
- The site needs the Node app for `POST /api/contact`; a plain static upload
  (public_html only) would lose the contact form.
- `npm start` runs `node server.js` (production by default; it listens on
  `PORT`, which Passenger provides). `npm run dev` still uses `next dev`.
- Manual deploys remain possible: upload the same payload, run
  `npm install && npm run build` on the server, then restart the app.

## Project structure

```
src/
├── app/
│   ├── layout.tsx              # Root layout: fonts, global metadata, Organization JSON-LD, header/footer
│   ├── page.tsx                # Home page — composes the 13 content sections
│   ├── globals.css             # Tailwind v4 theme tokens + component utilities
│   ├── icon.png                # Brand favicon (served automatically by Next.js)
│   ├── favicon.ico             # Multi-size ICO generated from icon.png
│   ├── apple-icon.png          # Apple touch icon (180×180)
│   ├── opengraph-image.tsx     # Generated OG image
│   ├── not-found.tsx           # 404 page
│   ├── sitemap.ts              # sitemap.xml (/, /privacy-policy, /terms-of-service)
│   ├── robots.ts               # robots.txt (allow all, disallow /api/)
│   ├── privacy-policy/page.tsx # Privacy policy (draft template)
│   ├── terms-of-service/page.tsx
│   └── api/contact/route.ts    # POST /api/contact — validation + delivery
├── components/
│   ├── layout/                 # site-header, site-footer, page-loader, back-to-top
│   ├── sections/               # the page sections (hero … contact)
│   ├── ui/                     # section, reveal, button, icon, tech-logo
│   └── logo.tsx                # Brand mark (SVG)
└── lib/
    ├── data/                   # ALL editable content lives here
    │   ├── site.ts             # name, tagline, URL, description, contact, legal links
    │   ├── navigation.ts       # header mega-menu structure
    │   ├── capabilities.ts     # trust/capability strip items
    │   ├── services.ts         # the six service offerings
    │   ├── solutions.ts        # solution categories
    │   ├── process.ts          # development-process steps
    │   ├── reasons.ts          # "why choose us" points
    │   ├── tech-stack.ts       # technology categories & logos
    │   ├── projects.ts         # portfolio entries (PUMS = real screenshots; others flagged)
    │   └── testimonials.ts     # client quotes (placeholder names, name + designation only)
    └── utils.ts                # cn() class joiner, scrollToId()
```

## The 15 sections

The page is composed of fifteen sections (header and footer wrap the scrollable
content):

1. **Header & navigation** — fixed bar, mega-menu dropdowns, mobile drawer, scroll-spy
2. **Hero** — headline, CTAs, animated network graphic
3. **Trust & technology highlights** — compact capability strip under the hero
4. **About Solinsys** — company positioning, values, architecture layers
5. **Our services** — six disciplines with deliverables
6. **Our solutions** — industry/enterprise solution categories with mockups
7. **Our development process** — Discover → Strategize → Design → Develop → Deploy & Support
8. **Why choose Solinsys** — differentiators on a dark band
9. **Technology stack** — frontend/backend/mobile/database/cloud/design logos
10. **Featured projects / portfolio** — filterable project cards with screenshot images (PUMS leads with a 5-shot gallery)
11. **Innovation showcase** — AI, cloud and automation capabilities
12. **Client testimonials** — quote cards
13. **Call to action** — conversion banner
14. **Contact** — enquiry form, contact details, map embed, budget selector
15. **Footer** — links, services, contact, legal

## Content & data model

**All editable content lives in `src/lib/data/`** — components are purely
presentational and read from typed data modules. To change copy, pricing-free
descriptions, service lists or navigation, edit the data file; no component
changes are needed.

Content rules observed throughout:

- **No invented facts.** Company history, addresses, registration numbers,
  legal claims and contact details are never fabricated. The support email
  (`support@solinsys.com`) and the office address are real; the phone number is
  withheld until the company confirms it (unset hides it rather than showing a
  placeholder).
- **Portfolio leads with real work.** PUMS (Post Office Uddokta Management
  System) is shown through screenshots captured from the running system, with
  no client organisation named. The remaining entries are concept projects
  illustrated with purpose-built interface images; they carry a `demo: true`
  flag in the data model but are not labelled in the UI.
- **Testimonials use placeholder identities.** Quotes carry realistic
  placeholder names showing name and designation only — no organisation is
  recorded — and are flagged as placeholder content in the data model.
- The technology list is presented for reference only and does not imply
  partnerships or endorsements.

## Contact form integration

The form posts to **`POST /api/contact`** (`src/app/api/contact/route.ts`),
which is backend-ready:

- **Server-side validation** — never trusts the client (name, email, phone,
  service, message length and format checks, per-field max lengths).
- **Spam protection** — hidden honeypot field, timing-based check (submissions
  faster than ~2.5 s are rejected), link-count limit on messages, and a simple
  per-IP rate limit.
- **Delivery** — when `CONTACT_WEBHOOK_URL` is set, the payload is forwarded as
  JSON to a Zapier/Make/CRM webhook. Without it, submissions are accepted and
  logged server-side — **wire up an adapter before going live**. An optional
  `CONTACT_RECIPIENT` address is provided for a mail-delivery adapter.
- The frontend form is fully wired: field errors, pending/success/error states,
  service pre-selection from the services section, and accessibility labels.

See `.env.example` for the exact variables.

## SEO

- **Metadata** — global title template, description, keywords, Open Graph and
  Twitter cards in `src/app/layout.tsx`; per-page metadata with canonical
  URLs on the legal pages.
- **Sitemap** — `src/app/sitemap.ts` lists `/`, `/privacy-policy`,
  `/terms-of-service` with priorities (home 1.0, legal 0.2). Uses a fixed
  module-scope date so it prerenders statically (Cache Components-safe).
- **Robots** — `src/app/robots.ts` allows all crawlers, disallows only `/api/`,
  and points to the sitemap.
- **Structured data** — an `Organization` JSON-LD script is injected in the
  root layout (name, alternate name, URL, description, slogan).
- **Generated OG image** — `src/app/opengraph-image.tsx` produces social cards
  at build time.
- Semantic, single-`h1`, ordered-heading markup throughout for crawlers.

## Accessibility & performance

- **Reduced motion respected** — every entrance animation (`Reveal`,
  `RevealStagger`, ambient CSS keyframes) renders static content for
  `prefers-reduced-motion: reduce` users; nothing stays hidden.
- **Semantic HTML** — landmark elements, one `h1`, ordered heading hierarchy,
  `aria-label`/`aria-labelledby` on decorative regions, aria-hidden on purely
  decorative SVGs.
- **Skip link** — "Skip to main content" is the first focusable element.
- **Keyboard** — mega-menu and mobile drawer support keyboard navigation and
  focus management; visible focus styles throughout.
- **Lazy media** — hero network graphic and below-the-fold sections animate in
  on view; decorative blur layers are GPU-composited `pointer-events-none`
  elements.
- **Fonts** — self-hosted via `next/font` with `display: swap` (no layout shift
  from third-party font CDNs).
- **No client-side router tax** — it's a single page; sections use native
  anchor scrolling with header offset.

## Placeholders awaiting real company data

These must be replaced before launch — none of them have been invented:

| Item                             | Where                                            | Current state                          |
| -------------------------------- | ------------------------------------------------ | -------------------------------------- |
| Phone number                      | `src/lib/data/site.ts` (`contact`) or `NEXT_PUBLIC_CONTACT_PHONE` | pending confirmation — hidden until set (email and office address are real) |
| Google Maps embed & link         | `NEXT_PUBLIC_MAPS_EMBED_URL`, `NEXT_PUBLIC_MAPS_LINK_URL` | empty — map hidden until set   |
| Social media links               | `src/lib/data/site.ts` (`socials`)               | all `#`                                |
| Portfolio projects               | `src/lib/data/projects.ts`                       | PUMS = real screenshots (`public/images/work/`); other entries flagged `demo: true`, illustrated with generated interface images |
| Client testimonials              | `src/lib/data/testimonials.ts`                   | placeholder names (name + designation only, no organisation); flagged in the data model |
| Legal review                     | `/privacy-policy`, `/terms-of-service`           | draft templates pending counsel review; no governing-law clause until the jurisdiction is confirmed |
| Contact form delivery            | `CONTACT_WEBHOOK_URL` / `CONTACT_RECIPIENT`      | not configured — logged only           |
| Business hours                   | `src/lib/data/site.ts` (`contact.hours`)         | verify before launch                   |

## License & notes

- The Solinsys name, brand mark and original copy/assets in this repository
  belong to Solinsys Technology (or its owners) — they are not licensed for
  reuse elsewhere without permission.
- Third-party logos shown in the technology-stack section (React, Next.js,
  Docker, etc.) belong to their respective owners and are used for
  identification only; no affiliation or endorsement is implied.
- This README documents the project as built; it makes no warranty claims and
  the legal pages are draft templates pending professional review.
