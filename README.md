# Aymen Elbachar — Portfolio

Personal single-page portfolio built with **React 19**, **Vite**, **Tailwind CSS 4**, **TypeScript**, and **Express** (`EN / FR / AR` with full RTL support).

## Commands

```bash
npm run dev      # Start Vite development server on port 3000
npm run build    # Build optimized production bundle into dist/
npm start        # Run Node.js Express server serving dist/ with gzip & caching
```

---

## Adding Photos to the Floating Gallery (Zero Code Changes)

Any image dropped into `src/assets/gallery/` (`.webp`, `.jpg`, `.jpeg`, `.png`, `.avif`) is picked up automatically by Vite and rendered in the Floating Gallery and Lightbox:

1. Optimize your photo (recommended: max `1200px` wide, `.webp`, under `250 KB`).
2. Drop the file into `src/assets/gallery/` (for example, `src/assets/gallery/03-atlas-hike.webp`).
3. Optional: add custom English, French, and Arabic captions and `alt` text inside `src/assets/gallery/gallery.ts` keyed by filename. If you skip this step, a clean caption is generated automatically from the filename.

### Generated Artwork Files to Replace Later

The 6 temporary generated artworks inside `src/assets/gallery/` all start with `generated-` so you can find and swap them with your own photos at any time:

- `src/assets/gallery/generated-marrakech-lanterns.webp`
- `src/assets/gallery/generated-circuit-board.webp`
- `src/assets/gallery/generated-toubkal-sunrise.webp`
- `src/assets/gallery/generated-cycling-road.webp`
- `src/assets/gallery/generated-neon-geometry.webp`
- `src/assets/gallery/generated-light-waves.webp`

---

## Deployment

### Render / Railway (Node.js Web Service)
- **Build command:** `npm install && npm run build`
- **Start command:** `npm start`
- **Port:** Automatically reads `process.env.PORT` (defaults to `3000`).

### Vercel (Static + Vite)
- **Framework Preset:** Vite
- **Build command:** `npm run build`
- **Output directory:** `dist`
