# TODO_ASSETS.md — Missing Photos & Information

> Everything marked here could **not** be verified on the official website
> (https://www.flyingrainbow.in/, crawled 18 Dec 2026) and is therefore
> either omitted, labelled in the UI, or rendered as an on-brand
> illustrated element. Nothing unrelated (stock photos of strangers) is
> used anywhere.

## Asset policy

All raster images in `public/images/` were **downloaded from the official
website** and are served self-hosted (oversized originals were resized —
e.g. a 7,000-px craft photo reduced to 1,200 px). The full source-URL
inventory lives in [`CONTENT.md`](./CONTENT.md) §5/§7. For production,
confirm usage rights with the client (they are the organisation's own
assets).

## Missing photography

| Where | What is missing | Current treatment | Action for client |
|---|---|---|---|
| Programme cards (all 6) | No per-programme photos exist on the official site (only two A5 flyer scans) | Hand-drawn inline SVG illustration headers (pencil, palette, scissors, puppet, book, family icons) — clearly decorative, **not** presented as photographs | Supply 1–2 real photos per programme |
| Porur – Samayapuram centre card | No verified photo of the branch premises | Uses a verified photo from the branch-launch post (`porur-01.jpg`), captioned "Free Art Workshop at the branch launch" | Supply a current photo of the centre |
| Kilpauk centre card | No current premises photo | Uses a verified Summer Art Camp photo from the Kilpauk page (`camp-01.jpg`) | Supply a current photo of the centre |
| Gallery — Paintings / Puppetry categories | No verifiable photos filed under these categories | Filters for categories with zero images are hidden (spec-compliant) | Supply artwork/puppetry photos if wanted |
| Hero image | "Large photo of children painting" — the closest verified asset is `coloring-girl.jpg` (little girl drawing and coloring, published on the site's gallery) | Used as the hero with honest alt text; preloaded with `fetchpriority="high"` | Confirm it is the intended hero |
| Official logo | `logo.png` used in nav/footer is the site's own low-res logo (173×107) | Rendered small so it stays sharp | Provide a high-res/vector logo + favicon set |

## Missing information (open questions for the client)

1. **Porur – Samayapuram**: street address and current phone number.
   The number shown (`+91 9962259794`) appears only on a 2019
   branch-launch post and is labelled "Listed on the official website;
   pending confirmation." It lives in a single constant in
   `src/config/contacts.ts` — change or delete it in one place.
2. **Founder photo** — VERIFIED: Uma Maheswari A's portrait appears on the
   official site's `/our-team/` page and is used as-is
   (`founder-uma.jpg`). (Co-founder Gunasekaran A's photo also exists on
   the site but is not used on this landing page.)
3. **Facebook URL** — `https://www.facebook.com/flyingrainbowofficial/`
   is published in the site footer and used as-is. Please confirm it is
   the current official page.
4. **Statistics** — the 2019 "Facts & Figures" (2743 sessions, 608
   batches, 270 free-workshop children, 25+ programmes, 93–100% parent
   satisfaction) are dated and not verifiable today → **omitted**. No
   counters are rendered anywhere. Provide current, verifiable numbers if
   you want them shown.
5. **Notification email** — which inbox should receive enquiry
   notifications (configure `NOTIFY_EMAIL` on the Edge Function; default
   fallback `support@flyingrainbow.in`).
6. **Operating hours / fees / batch timings** — not published anywhere on
   the official site → omitted from this landing page.
7. **Gallery captions** — the site publishes almost no captions; alt text
   describes the activity and its verified source page, not specific
   events or dates. Please confirm/correct any caption you want made
   specific.
8. **"India's first Art School"** — the site's own claim, used only as the
   centre's positioning in Why-Choose copy. Confirm you want it kept.
