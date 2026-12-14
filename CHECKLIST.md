# designzbyzak — running checklist

Open items to come back to. Tick off as we go.

## To update
- [ ] **Contact "thank you" message + layout** — the post-submit success state is currently a simple centred box ("Thank you. I'll reply within 3 working days."). Redesign it to feel more on-brand (fuller layout, warmer copy, maybe next steps / links back into the site).

## Notifications
- [ ] **Alert on new enquiry** — get notified (phone) when the form is submitted. Notion's own notifications don't fire for API-added rows. Options: email (Resend), push app (ntfy), Notion automation, or SMS/WhatsApp (Twilio). Decide method later.

## Content to add (in Sanity Studio)
- [ ] **Home hero image** (Site settings) — the big first slot.
- [ ] **Projects** — real work with covers + full/half image blocks; tick Featured for the home page.
- [ ] **Collections + Artworks** — The Awakening etc., each piece with image + description.
- [ ] **About** — portrait photo, final lead/approach copy, real quotes.
- [ ] **For-brands** — images for the six sections.

## Decisions / later
- [ ] Hero treatment — keep single still image, or switch to carousel / video loop.
- [ ] Custom domain + real logo (replace the lowercase text wordmark).
- [ ] Optional: a lighter second contact route for personal art/calligraphy commissions.

## Phase 2 (editorial redesign — still to do)
- [ ] Contact page: new fields (project type, budget range £600–1500 / 1500–3000 / 3000–6000 / 6000+, timeline) + Notion mapping.
- [ ] Art page: rebuild to editorial (artworks grid + bespoke commissions).
- [ ] Live calligraphy: real photos + looping video (placeholder page live now).
- [ ] Studio page: move About into the new editorial style.
- [ ] Full-width pattern bands / real calligraphy break image + hero video option.
- [ ] Real images into NAFḤA and projects (via Sanity).

## Done
- [x] Editorial redesign phase 1: ivory #F3EDE1 / ink #1A1A1A, Cormorant Garamond + Montserrat, numbered sections; Home + Work (filters) + NAFḤA project; new Sanity Project schema (category, accent, concept, story, images, order).
- [x] Redesign: Cormorant + Montserrat, lighter ivory, all-light pages, DesignzbyZak wordmark, site-wide motif, adaptive nav, five-section home.
- [x] Layout: Portfolio + Artworks are image-tile grids; Home "Selected work" is alternating blocks.
- [x] Artworks simplified — images live inside each Collection's "Pieces" list (no separate docs).
- [x] About page copy updated — now editable from Sanity (the "About page" document).
- [x] Site built (Next.js + Tailwind + Framer Motion + Lenis) and live on Vercel.
- [x] Sanity CMS wired (Studio at designzbyzak.sanity.studio; site reads live with placeholder fallback).
- [x] Artworks restructured into collections → pieces with descriptions.
- [x] Branded contact form writing enquiries to the Notion "Inbound Enquiries" database.
- [x] Production build switched to webpack (fixes the Turbopack font bug).
