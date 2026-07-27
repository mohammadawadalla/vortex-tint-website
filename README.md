# Vortex Window Tint — Website

A fast, mobile-first, one-page landing site for **Vortex Window Tint** (Livermore, CA).
Built as plain HTML/CSS/JS — no build tools, no frameworks. Easy to edit, easy to grow.

The whole site is designed around two goals: **get the phone to ring** and **get people driving to the shop.**

---

## 📁 What's in this folder

```
vortex-tint-website/
├── index.html      ← the whole page (all the words live here)
├── styles.css      ← colors, fonts, layout
├── script.js       ← tiny script for the mobile menu + footer year
├── vercel.json     ← deploy settings (leave as-is)
├── images/         ← ALL photos go here
│   ├── logo.png            (your logo)
│   ├── hero.jpg            (big top banner photo)
│   └── gallery-1.jpg … gallery-8.jpg
└── README.md       ← this guide
```

---

## 🖼️ Your photos (already placed)

Your real photos and logo are **already in** the `images/` folder, resized and
compressed for fast loading. Here's what's in each slot, in case you ever want to
swap one out — just replace the file, keep the same name, and it updates:

| File name        | Current photo                            |
|------------------|------------------------------------------|
| `logo.png`       | Vortex logo                              |
| `hero.jpg`       | Matte black Tesla Cybertruck (top banner) |
| `gallery-1.jpg`  | White Tesla Model Y                       |
| `gallery-2.jpg`  | Red Toyota Prius                          |
| `gallery-3.jpg`  | Red Toyota Mirai (rear shot)             |
| `gallery-4.jpg`  | Blue Volvo XC90                          |
| `gallery-5.jpg`  | Orange Dodge Viper                       |
| `gallery-6.jpg`  | White Toyota Highlander                  |
| `gallery-7.jpg`  | Cadillac Escalade IQ                     |
| `gallery-8.jpg`  | Tesla PPF / frunk detail                 |

**Tips for swapping photos**
- Keep the same file name and the photo just appears — no code editing.
- JPG for photos, PNG for the logo. Aim for under ~500 KB each so the site stays fast
  (you can shrink images free at [squoosh.app](https://squoosh.app)).
- The hero looks best as a wide (landscape) photo. Gallery photos can be any shape.

> Prefer different names or more photos? Open `index.html`, search for `gallery-1.jpg`,
> and you'll see exactly where each one is used.

---

## ✏️ Step 2 — Edit text (optional)

Open `index.html` in any text editor (even Notepad / TextEdit). Everything is
labelled with big comments like `<!-- ===== SERVICES ===== -->`. A few common edits:

- **Phone number:** search for `626-426-2686` **and** `+16264262686` (the tap-to-call links). Change both.
- **Address:** search for `569 Leisure St`.
- **Hours:** find the `<!-- VISIT -->` section and edit the table.
- **Services / reviews:** each card is a small block you can copy, paste, and edit.

Colors and fonts are all at the top of `styles.css` under `:root { … }`.

---

## 🚀 Step 3 — Deploy to Vercel (free)

You do **not** need to be a developer. Two easy options:

### Option A — Drag & drop (simplest)
1. Go to **[vercel.com](https://vercel.com)** and sign up (free) with your email or Google.
2. On the dashboard click **Add New… → Project**.
3. Choose the **"Deploy a template / upload"** flow, or install the Vercel CLI (Option B).
   *If drag-and-drop of a folder isn't offered, use Option B — it's the reliable path.*

### Option B — Vercel CLI (recommended, ~2 minutes)
1. Install [Node.js](https://nodejs.org) (LTS) if you don't have it.
2. Open Terminal (Mac) or Command Prompt (Windows) and run:
   ```bash
   npm install -g vercel
   cd path/to/vortex-tint-website
   vercel
   ```
3. Follow the prompts (log in, accept the defaults). It gives you a live URL like
   `vortex-tint-website.vercel.app`.
4. To publish updates later, just run `vercel --prod` from the same folder.

### Option C — GitHub (best for ongoing edits)
1. Put this folder in a **GitHub** repository.
2. In Vercel, **Add New… → Project → Import** that repo.
3. Framework preset: **Other** (it's a static site — no build step needed).
4. Click **Deploy**. From then on, every time you push a change to GitHub,
   Vercel updates the live site automatically.

### Your custom domain (e.g. vortexwindowtint.com)
In Vercel → your project → **Settings → Domains** → add your domain and follow the
instructions to point it (Vercel walks you through the DNS records).

---

## ➕ Adding more pages later

Because this is plain HTML, adding a page is simple:
1. **Copy** `index.html` and rename it, e.g. `pricing.html`.
2. Edit its content.
3. In `index.html` (and the new page), add a nav link — search for `NAVIGATION`
   in `index.html` and copy one of the `<a>` lines, pointing it to `pricing.html`.

Vercel automatically serves any `.html` file you add — no extra setup.

---

## Business info baked into the site
- **Name:** Vortex Window Tint (Vortex Window Tinting LLC)
- **Phone:** (626) 426-2686
- **Address:** 569 Leisure St, Livermore, CA 94551
- **Hours:** Mon 9–5 · Tue–Fri 9–8 · Sat & Sun 9:30–8
- **Instagram:** [@vortexwindowtinting](https://www.instagram.com/vortexwindowtinting)
- **Email:** contactvortexwindowtint@gmail.com
- **Google rating:** 4.9★ (88 reviews)

Questions or want another page built? Just ask.
