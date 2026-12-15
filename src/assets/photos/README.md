# Folder-Based Photo Storage

All gallery photos are stored locally inside subfolders here — no third-party cloud service is used.

## Adding Photos
1. Create or pick a folder inside `src/assets/photos/` (for example `Portrait/`, `Street/`, `Documentary/`, `Monochrome/`, `Photography/`, or a new album like `Graduation/`).
2. Drop image files (`.jpg`, `.jpeg`, `.png`, `.webp`, `.avif`, `.gif`) directly inside that folder.
3. Optional numeric prefixes control display order and are stripped from titles (for example `01-morning-light.jpg` displays as `Morning Light`).

## Optional `album.json`
Add an `album.json` inside any folder to customize the folder title, description, cover photo, sort order, or per-photo metadata:

```json
{
  "title": "Street Stories",
  "description": "Candid moments around Chiang Rai.",
  "cover": "01-morning-light.jpg",
  "order": 1,
  "photos": {
    "01-morning-light.jpg": {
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
