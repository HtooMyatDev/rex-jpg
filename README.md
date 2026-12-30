# Photography Portfolio

Portfolio of Htoo Myat Aung, hosted on Vercel (`https://rex-jpg.vercel.app`) with **Cloudflare R2** powering dynamic photo storage via `/api/photos` (`api/photos.js` + `api/_r2Gallery.js`).

## Adding or Updating Photos
1. Open **Cloudflare Dashboard → R2 Object Storage → your bucket (`rex-jpg-media`)**.
2. Create or open a folder (for example `Portrait/`, `Street/`, `Monochrome/`, or a new album like `Graduation/`).
3. Drag and drop your image files (`.webp`, `.jpg`, `.jpeg`, `.png`, `.avif`, `.gif`).
   - **Tip:** Because R2 does not resize files on upload, export web-sized images (~1800–2000px on the long edge, ideally under 1 MB) before dragging them in so the portfolio stays fast.
4. Optional: prefix filenames with numbers to control order (e.g. `01-morning-light.webp` displays as `Morning Light`).
5. Optional: put your profile photo in `profile/` (e.g. `profile/myPhoto.webp`) and social preview image in `og/cover.jpg`.

Changes appear on the live site automatically within ~60 seconds — no code changes or redeploys needed.

## Optional `album.json`
Upload an `album.json` inside any album folder to customize its title, description, cover photo, sort order, or per-photo metadata (matching works by full filename or base name without extension):

```json
{
  "title": "Street Stories",
  "description": "Candid moments around Chiang Rai.",
  "cover": "01-morning-light.webp",
  "order": 1,
  "photos": {
    "01-morning-light.webp": {
      "label": "Morning Light",
      "story": "Shot near the clock tower just after sunrise.",
      "camera": "Sony Zve-10",
      "lens": "Sony 16-50mm kitlens",
      "focal": "35mm",
      "aperture": "f/4.0",
      "iso": "ISO 200",
      "shutter": "1/500s",
      "carousel": {
        "order": 1,
        "color": "#ff0088",
        "label": "Featured Series"
      }
    }
  }
}
```

## Scripts
- `npm run dev` — Local Vite dev server (includes `/api/photos` middleware reading your live R2 bucket).
- `npm run build` — Type-check and build production bundle (`dist/`).
- `npm run lint` — Run ESLint.
- `npm run upload:r2` — Bulk optimize and seed local files from `src/assets/photos/` & `src/assets/profile/` to R2 (skipping existing keys). Pass `--force` via `npm run upload:r2:force` to overwrite.

## Environment Variables
See `.env.example`. Add all 5 variables to both your local `.env` / `.env.local` (gitignored) and **Vercel → Project Settings → Environment Variables**.
