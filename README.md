# Flying Rainbow Creative Art Centre — Landing Site

A premium single-page landing site for **Flying Rainbow Creative Art Centre**
(Chennai), built from verified content crawled from the official website
(https://www.flyingrainbow.in/ — see [`CONTENT.md`](./CONTENT.md) and
[`TODO_ASSETS.md`](./TODO_ASSETS.md)).

**Nothing on the page is invented.** Unverified items are labelled in the UI
(the Porur phone number) or omitted entirely (statistics, testimonials).

---

## Tech

- React 18 + Vite 5 + TypeScript (strict)
- Tailwind CSS 3 (brand tokens in `tailwind.config.js`)
- Framer Motion (modals, lightbox, mobile menu, form states)
- GSAP + ScrollTrigger (section reveals, hero parallax, cleanup via
  `gsap.context`)
- Lenis (smooth scroll — disabled under `prefers-reduced-motion`)
- React Hook Form + Zod (shared validation rules, mirrored on the server)
- Lucide icons
- Supabase (Postgres + Edge Function) for enquiries
- Self-hosted fonts via Fontsource (Fredoka + Nunito, `font-display: swap`)

## Project structure

```
src/
  components/
    layout/    Navbar, Footer, FloatingWhatsApp, ScrollProgress
    sections/  Hero, About, Founder, Programmes, Benefits, Why, Centres,
               Gallery, Enquiry, CtaBanner
    ui/        Decor (inline SVGs), Section/SectionHeading, Modal, Lightbox
  config/      contacts.ts (single source of truth for phones/addresses)
  data/        programmes.ts, skills.ts, centres.ts, gallery.ts (typed)
  hooks/       useLenis, useActiveSection, useReveal, useFocusTrap,
               useLockBodyScroll
  lib/         validation.ts (zod schema shared with the Edge Function),
               submit.ts, enquirySelection.ts
supabase/
  migrations/  enquiries table + RLS
  functions/   enquiry Edge Function (validate → honeypot → rate-limit →
               insert → email)
```

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
```

Other scripts:

```bash
npm run build      # type-check (tsc) + production build to dist/
npm run preview    # serve the production build (http://localhost:4173)
npm run lint       # ESLint
npm run format     # Prettier
```

## Configure the enquiry backend

1. **Create the table** (Row Level Security on; anonymous users get **no**
   access — all writes go through the Edge Function with the service-role
   key):

   ```bash
   supabase db push        # applies supabase/migrations/*.sql
   ```

2. **Deploy the Edge Function:**

   ```bash
   supabase functions deploy enquiry --no-verify-jwt
   supabase secrets set RESEND_API_KEY=re_xxxxxxxx
   supabase secrets set NOTIFY_EMAIL=support@flyingrainbow.in
   ```

3. **Point the front-end at it** — copy `.env.example` to `.env` and set:

   ```
   VITE_ENQUIRY_ENDPOINT=https://<project-ref>.supabase.co/functions/v1/enquiry
   ```

   Until this is set, the form shows an honest "service not configured"
   error with Call/WhatsApp fallbacks — **it never fakes success.**

### Submission flow (implemented in `supabase/functions/enquiry/index.ts`)

1. Rate-limited by IP (3 per 10 min, in-memory window)
2. Honeypot field (`company`) — bots get a fake 200
3. Re-validated with the same zod rules as the browser
4. Inserted into `public.enquiries` (service-role key)
5. Notification email via Resend — if it fails, the enquiry is still
   saved, the error is logged, and `notified=false` is flagged for retry
6. `200 { ok: true }` returned **only after the DB insert succeeded**

## Deploy the front-end

`dist/` is a static build — host it anywhere (Netlify, Vercel, S3/CloudFront,
cPanel). Just remember to set `VITE_ENQUIRY_ENDPOINT` at build time and
update `canonical`/`sitemap.xml` if the production domain differs.

## Accessibility & performance notes

- Skip-to-content link, landmarks, one H1, logical heading order
- Full keyboard support: nav, mobile menu (focus trap + Esc), programme
  modals (dialog role, focus trap, Esc, backdrop, focus return), gallery
  lightbox (←/→/Esc + swipe)
- `prefers-reduced-motion`: Lenis off, parallax off, loops off, simple
  fades only
- Hero image preloaded with `fetchpriority="high"`; all gallery images
  lazy-loaded with explicit dimensions (no CLS)
- Lighthouse (mobile): Accessibility 100 · Best Practices 100 · SEO 100

## Engagement features

- **Announcement bar** — dark strip with tagline + phone/email, dismissible
  (✕, remembered for the session), collapses away on scroll
- **Floating pill navbar** — glassy rounded bar with ring/shadow once
  scrolled; the active section gets an animated pill indicator
- **Floating "Book Now" pill** (bottom-left) — shakes every ~2 s
  (disabled under reduced motion); opens a quick booking popup with
  Call / WhatsApp / Enquiry-Form actions
- **Terms & privacy consent** — a required acceptance checkbox at the
  bottom of the enquiry form (validated client- and server-side)
- **Delayed enquiry popup** — 15 s after load, the full consultation form
  pops up once per page load (reuses the same validated form as the
  #enquiry section via `src/components/sections/EnquiryForm.tsx`)

## Open questions for the client

1. **Porur – Samayapuram** — confirm the branch's street address and
   current phone number. The published `+91 9962259794` comes from a 2019
   branch-launch post and is labelled "pending confirmation" in the UI;
   it lives in one constant (`src/config/contacts.ts`).
2. **Founder photo** — Uma Maheswari A.'s portrait is verified from the
   official `/our-team/` page and used as-is. Confirm it's the preferred
   portrait (and whether co-founder Gunasekaran A. should be added).
3. **Facebook URL** — `https://www.facebook.com/flyingrainbowofficial/`
   is published in the official footer; confirm it is current.
4. **Statistics** — the 2019 "Facts & Figures" were omitted as
   unverifiable; supply current numbers if counters are wanted.
5. **Notification email** — which inbox should receive enquiry emails
   (`NOTIFY_EMAIL`; currently defaults to `support@flyingrainbow.in`).
6. **Programme photos** — supply 1–2 real photos per programme to replace
   the illustrated card headers (see `TODO_ASSETS.md`).
