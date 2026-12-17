# Stage 6 Report — Phase 1 Frontend

## Status

Phase 1 frontend is implemented in `D:\our-first-anniversary` as a single scrolling scrapbook that follows the Stitch desktop (`lg+`) and mobile layouts.

- `npm run build` passes (TypeScript + Vite production build).
- Verified in browser at **1440×1024** (desktop nav pills, cover collage, timeline spine) and **390×884** (hamburger menu, parchment cover, two polaroids).
- Memory detail opens via `#memory/<id>`, closes with Escape / Back to Timeline.
- Audio controls are disabled with a clear hint when `public/music/our-song.mp3` is missing (no fake progress).
- Edit mode activates with `?edit=1` and persists to `localStorage`.

## Missing assets

No photos, textures, or audio were supplied with the Stitch HTML. Every image path below currently falls back to a dashed placeholder.

### Cover

- `public/images/cover/polaroid-1.jpg`
- `public/images/cover/polaroid-2.jpg`
- `public/images/cover/dried-flowers.jpg`

### Memories

- `public/images/memories/twin-mountain-1.jpg`
- `public/images/memories/twin-mountain-2.jpg`
- `public/images/memories/twin-mountain-3.jpg`
- `public/images/memories/hobbs-sikwatihan-1.jpg`
- `public/images/memories/hobbs-sikwatihan-2.jpg`

### Gallery (“Little Things”)

- `public/images/gallery/polaroid-1.jpg` … `polaroid-6.jpg`

### Soundtrack / Final

- `public/images/soundtrack/album.jpg`
- `public/images/final/keepsake.jpg`
- `public/music/our-song.mp3`

### Optional

- `public/images/paper-texture.jpg` — if present, can replace the CSS noise paper grain (class `.paper-grain-photo` is ready; wire it in CSS when the file exists)
- `VITE_SITE_URL` — set to the deployed URL so the Final Chapter QR code points at the live gift site

## Placeholder copy to replace with real words

Do not treat the following as finished relationship text. They come from the Stitch templates or confirmed titles only:

| Location | Current text |
| --- | --- |
| Cover polaroid captions | `Together...`, `Forever...`, `And this is only the beginning of forever.` |
| Cover flower tag / postage | `I thank God He led me to you.`, `One year of memories. One year together.` |
| Twin Mountain caption / note | `Add your handwritten caption...`, `"Where our first chapter began."`, margin note `The day our first chapter began.` |
| Hobbs, Sikwatihan caption / note | `Add your handwritten caption...`, `"Warm sikwate and even warmer company."`, margin note `Warm cups and quiet laughter together.` |
| Memory personal stories | “Write the full story of…” prompt paragraphs |
| Future entry | `[Add Date]`, `[Add Destination or Event]`, `[Add Location]` |
| Gallery captions | `Quiet sunrise views`, `Warm drinks & long talks`, `Chasing golden hour`, `Pressed flowers saved`, `Our favorite melody`, `Pages yet to be written` |
| Soundtrack | `[Anniversary Song Title]`, `[Artist Name]`, message about replacing the MP3 |
| Letter | Greeting / body prompts / `[Your Name]` |
| Final dedication | Kept exactly as designed (intentional keepsake copy) |

Confirmed factual entries only:

- December 18, 2025 — Twin Mountain
- December 29, 2025 — Hobbs, Sikwatihan
- Anniversary range shown in the designs: December 18, 2025 – December 18, 2026

## Deviations from Stitch (intentional)

1. **Architecture** — Seven separate HTML pages became one smooth-scrolling page with section IDs. Memory Detail is an overlay (`#memory/...`) instead of a separate page.
2. **Icons** — Material Symbols → Lucide React (stack requirement).
3. **Fonts** — Google Fonts CDN → bundled `@fontsource` packages (no external font dependency at runtime).
4. **Images** — Removed Stitch `lh3.googleusercontent.com` hotlinks; local paths + placeholders only.
5. **Paper grain** — CSS/SVG noise texture until a real paper photo is supplied.
6. **Audio** — No simulated 3:42 progress when the MP3 is missing.
7. **QR keepsake** — Added to Final Chapter (not in Stitch); styled with existing tokens.
8. **Mobile lightbox** — Little Things lightbox works on mobile too (Stitch mobile export had none).
9. **Timeline row 3** — Fixed missing `lg:` prefix on the spine column so the desktop grid stays aligned.
10. **Edit mode** — Read-only by default; `?edit=1` enables `contentEditable` + localStorage (instead of always-on editing in the HTML exports).

## Unfinished / follow-ups

- Drop real photos and `our-song.mp3` into the paths listed above.
- Replace soundtrack title/artist and letter body with the real gift content (or use `?edit=1`).
- Set `VITE_SITE_URL` before sharing the QR.
- Optional: add more confirmed memories to `src/data/memories.ts` (keep `future-entry` or convert it when ready).
- Optional: wire `.paper-grain-photo` once `paper-texture.jpg` exists.
- Sources root duplicates (`Sources/*.html` beside `Sources/desktop` and `Sources/mobile`) were left untouched; safe to delete later if desired.

## How to verify locally

```bash
npm run dev
# Desktop ~1440px and mobile ~390px
# Open a memory from Timeline
# Try ?edit=1
# Confirm audio hint without MP3, then add public/music/our-song.mp3 and reload
```
