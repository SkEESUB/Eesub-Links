# Eesub Links

A lightweight, mobile-first standalone digital business card for **Shaik Eesub Vali** (`Frontend Developer · AI Product Builder`).

## Profile Photograph

Place your profile photograph at [`public/images/profile.jpg`](public/images/profile.jpg) (or update `PROFILE_IDENTITY.avatarPath` in [`src/config/links.ts`](src/config/links.ts)).

## Managing Links

All link data lives in [`src/config/links.ts`](src/config/links.ts).

- **Activate a link:** Set `url` to the real `https://...` destination and change `enabled` from `false` to `true`.
- **Edit a link:** Update `title`, `subtitle`, `url`, or `icon`.
- **Reorder links:** Adjust each item's `order` number (sorted ascending).
- **Disable a link:** Set `enabled: false` (or remove `url`). Disabled links render with a non-navigating state and `"Coming soon"` badge.
- **Add a new link:** Append a new `ProfileLink` entry to `PROFILE_LINKS` with a unique `id`.

## Local Development & Build

```bash
npm install
npm run dev
npm run build
```

## Deploying to Vercel

This project is pre-configured with [`vercel.json`](vercel.json) (`npm run build` → `dist/`):

1. Push this directory as an independent repository (separate from the main portfolio), or import it directly in Vercel.
2. Framework Preset: **Vite** (auto-detected).
3. Build Command: `npm run build`
4. Output Directory: `dist`
5. Deploy and copy the confirmed production URL (e.g. `https://eesub-links.vercel.app`).

## Generating the Production QR Code

> **Important:** Only generate the QR code after your Vercel deployment URL is confirmed. Never generate a production QR code from `localhost` or an unconfirmed domain.

Once you have your confirmed Vercel URL (replace `<YOUR_VERCEL_URL>` below):

```bash
npx qrcode-terminal "<YOUR_VERCEL_URL>"
```

Or generate a high-resolution PNG/SVG QR image you can save and share:

```bash
npx qrcode "<YOUR_VERCEL_URL>" -o public/eesub-links-qr.png -w 1024
npx qrcode "<YOUR_VERCEL_URL>" -o public/eesub-links-qr.svg -t svg
```

Because the QR code points to your stable Eesub Links URL, you can edit, enable, or reorder links in `src/config/links.ts` at any time without needing to regenerate the QR code.
