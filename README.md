# Our Little Book of Memories

A personal first-anniversary digital scrapbook built from Stitch desktop and mobile designs.

## Stack

- React + Vite + TypeScript
- Tailwind CSS v3.4 (Stitch design tokens)
- Framer Motion
- Lucide React
- qrcode.react
- Local fonts via `@fontsource` (Cormorant Garamond, Caveat, Lora)

## Quick start

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
npm run preview
```

## Edit mode

Append `?edit=1` to the URL to enable in-browser text editing. Edits persist in `localStorage` for this browser. Use **Reset edits** in the top bar to clear them.

## QR code URL

Set the deployed site URL before shipping:

```bash
# .env
VITE_SITE_URL=https://your-deployed-url.example
```

If unset, the QR code falls back to `window.location.origin`.

## Asset drop locations

| Asset | Path |
| --- | --- |
| Cover polaroids | `public/images/cover/polaroid-1.jpg`, `polaroid-2.jpg` |
| Dried flowers | `public/images/cover/dried-flowers.jpg` |
| Twin Mountain photos | `public/images/memories/twin-mountain-1.jpg` (+ `-2`, `-3`) |
| Hobbs / Sikwatihan photos | `public/images/memories/hobbs-sikwatihan-1.jpg` (+ `-2`) |
| Gallery polaroids | `public/images/gallery/polaroid-1.jpg` … `polaroid-6.jpg` |
| Soundtrack album art | `public/images/soundtrack/album.jpg` |
| Final keepsake photo | `public/images/final/keepsake.jpg` |
| Optional paper texture | `public/images/paper-texture.jpg` |
| Anniversary song | `public/music/our-song.mp3` |

Until files are added, the UI shows dashed “Replaceable Photo Placeholder” blocks instead of broken images. The audio player stays disabled with a short missing-file hint.

## Design source of truth

Stitch HTML exports live in `Sources/desktop` and `Sources/mobile`. Do not treat them as the running app; they are reference only.

See [STAGE6_REPORT.md](./STAGE6_REPORT.md) for missing assets, placeholder copy, and known deviations.
