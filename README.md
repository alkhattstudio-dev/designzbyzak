# designzbyzak — portfolio site

A graphic-design portfolio built with **Next.js (App Router) + TypeScript + Tailwind CSS v4** — the same stack as the Al Khatt Studio site, in its own separate folder and repo.

This is a **skeleton**: real images, copy, logo, colours and domain get refined later. Everything is placeholder and easy to change.

---

## Run it on your computer

In Terminal:

```
cd ~/Desktop/designzbyzak
npm install        # downloads the building blocks (re-run whenever packages change)
npm run dev        # starts a local preview
```

Then open the link it prints (usually http://localhost:3000). Stop it with `Ctrl + C`.

> This site uses **framer-motion** (animations) and **lenis** (smooth scrolling). They're listed in `package.json`, so `npm install` pulls them in automatically, and Vercel installs them on deploy.

---

## Put it live (GitHub + Vercel)

Same process as your other site, but a **new** repo and a **new** Vercel project.

1. Create a brand-new empty repo on GitHub (e.g. `designzbyzak`). Don't add a README there.
2. In Terminal:

   ```
   cd ~/Desktop/designzbyzak
   git init
   git add -A
   git commit -m "Initial skeleton"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/designzbyzak.git
   git push -u origin main
   ```

3. Go to vercel.com → New Project → import the `designzbyzak` repo → Deploy. You'll get a `…vercel.app` link.
4. After that, every change goes live the same way as your studio site:

   ```
   git add -A
   git commit -m "describe your change"
   git push
   ```

---

## How to edit things

- **Brand name, email, Instagram, Web3Forms key** — all in `app/lib/siteConfig.ts` (one place).
- **Colours** — `app/globals.css`, the tokens under "Brand tokens" (`--color-ink`, `--color-paper`, `--color-stone`, `--color-gold`, `--color-ink-dark`, `--color-paper-dark`).
- **Fonts** — `app/fonts.ts` (Fraunces for display, Inter for body).
- **Projects, For-brands sections, Artworks, About copy** — all in `app/lib/content.ts` (one data file). Add a project to the `projects` array and it appears on the Portfolio list, on the home page (if `featured: true`), and gets its own case-study page automatically. Each project's `blocks` array art-directs the case study: set each image to `layout: "full"` (full-width) or `layout: "half"` (pairs side by side). The `date` field (newest first) controls ordering; `kind` shows a small Self-initiated / Client / Collaboration label.
- **Images** — drop files into `public/images/` and reference them like `/images/your-file.jpg` in `content.ts`. Anywhere an image is left as `""`, a neat dashed placeholder shows at the right shape instead, so nothing looks broken. The home hero and the Yaprak project are the two slots to fill first.
- **Contact form** — get a free key at [web3forms.com](https://web3forms.com) and paste it into `web3formsAccessKey` in `siteConfig.ts`.
- **CV button** (About page) — set `about.showCv: true` in `content.ts` and add the PDF at `public/designzbyzak-cv.pdf`.

### Motion

- `SmoothScroll` (Lenis) wraps the app; `Reveal` fades sections in on scroll; `Parallax` drifts hero/full-bleed images; `template.tsx` fades between pages. All of it respects "reduce motion" system settings, and parallax switches off on phones.

---

## Pages

`/` Home (immersive hero) · `/portfolio` + `/portfolio/[slug]` (dark case studies) · `/for-brands` · `/artworks` (dark gallery) · `/about` · `/contact`

## Phase 2 (later)

Projects (and Artworks/Studies) can move to a Sanity CMS so new work is added without code — the types in `app/lib/content.ts` already mirror that schema, so the swap needs no layout changes.
