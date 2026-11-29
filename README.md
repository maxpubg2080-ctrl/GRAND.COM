# Grand Turan Travel & Tour

Modern, multilingual international travel & pilgrimage web application for **Grand Turan** (`https://grandturan.com/`), built with React, TypeScript, Vite, and Tailwind CSS for zero-backend static hosting on GitHub Pages.

## Key Features

- **4 Complete Languages with Persistence**: Uzbek Latin (`uz`, default), Russian (`ru`), English (`en`), and Arabic (`ar` with full RTL layout switching).
- **Light & Dark Themes**: Accessible dual-theme system with `localStorage` persistence and pre-hydration flash prevention.
- **Verified Tour Catalogue & Filtering**: Search by destination or departure city (`Toshkent`, `Fargona`, `Samarqand`) and filter by country or tour category (`Hajj & Umrah`, `Turkey`, `Egypt`, `Dubai`).
- **WhatsApp Inquiry Builder**: Validated booking inquiry form that generates a clean, reviewable message and opens `https://wa.me/998910731000` for manual sending, alongside direct clickable phone lines (`+998 91 073-10-00`, `+998 55 203-10-00`).
- **Preserved Content & Honest Metrics**: Original testimonials (`Mubina`, `Muhammadyaqub`, `Fotima`), 2024 blog archive dates, Telegram offer channels (`@GrandTuran_Avia`, `@grandturan`), and editable legacy archive settings.

## Asset Inventory

Original uploaded assets preserved in `public/assets/aistudio/`:
- `logo_842943b1.png`
- `favicon_cad0323a.png`
- `banner-image_df41e7a7.jpg`
- `bg-picture_8be5e89b.jpg`
- `makkah_f54a0a16.jpg`
- `Egypt2_950b3f9c.webp`

Missing original assets (turkey, dubai, offers01/02, post01–03, person, subscribe-icon) currently render bespoke architectural SVG artwork via `src/components/DestinationArtwork.tsx`. To swap in real photos later, place the files in `public/assets/images/` and update `src/config/assets.ts`.

## Configuration Files

- `src/config/assets.ts` — Asset paths and placeholder overrides
- `src/config/socialLinks.ts` — Phone numbers, WhatsApp, Telegram, and legacy social URLs flagged for owner verification
- `src/config/legacyContent.ts` — Editable legacy archive numbers (`13m+`, `4.88`) and optional legacy API toggle (`https://muslimtraveldata.vercel.app/post`, currently disabled because the endpoint returns HTTP 404)

## Local Development

```bash
npm install
npm run dev
```

Run unit tests and typecheck:

```bash
npx --yes tsx --test src/utils/logic.test.ts
npm run lint
npm run build
```

## GitHub Pages & Custom Domain (`grandturan.com`)

1. Push this repository to GitHub with `main` as the default branch.
2. In **Repository Settings → Pages**, set **Source** to **GitHub Actions**.
3. The included workflow `.github/workflows/deploy.yml` builds `dist/` and deploys automatically on every push to `main`.
4. `public/CNAME` is configured for `grandturan.com` (and automatically copied to `dist/CNAME` during build). Ensure your external DNS configures `A` records for `grandturan.com` and a `CNAME` record for `www.grandturan.com` pointing to your GitHub Pages host, then enable **Enforce HTTPS** in GitHub Pages settings.
