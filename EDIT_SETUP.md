# Iman Gadzhi Style Edit — Remotion Setup

## Quick Start

### 1. Add Your Video
Copy your video file into the `public/` folder and name it `0415.mp4`:
```
public/0415.mp4
```

### 2. Install & Preview
```bash
npm install
npm start
```
Opens the Remotion Studio at http://localhost:3000 — preview your edit live.

### 3. Render Final Video
```bash
npm run build
```
Output: `out/video.mp4`

---

## Customising the Edit

All edit decisions live in `src/ImanGadzhiEdit.tsx`:

### Cut Points (`CUTS` array)
Each entry defines which frames from your source clip to use:
```ts
{ from: 0, to: 90 }   // frames 0–90 from source
```
Change these to match your actual footage and talking points.

### Text Overlays (`IMPACT_TEXTS`)
Big white or gold impact-font text that slams in over the video. Change `text`, `startFrame`, `endFrame`, and `top` (vertical position).

### Subtitles (`SUBTITLES`)
Word-by-word caption lines with yellow accent words.

### Lower Thirds (`LOWER_THIRDS`)
Name + role card that slides in from the left.

### Stat Cards (`STAT_CARDS`)
Floating cards with a number and label — great for social proof.

---

## Style Elements Included

| Element | Description |
|---|---|
| Cinematic letterbox | Black bars top/bottom (2.35:1 look) |
| Color grade | Teal shadows, warm highlights, slight desaturation + film grain |
| Flash transitions | White flash on every cut |
| Impact text | Slam/slide-up/fade-in text overlays |
| Lower thirds | Gold accent bar name card |
| Stat cards | Pop-in social proof numbers |
| Subtitles | Word-by-word captions with yellow highlights |
| Progress bar | Gold progress bar keeps viewers watching |
| Zoom clips | Slow push-in zoom effect on clips |

## Export Formats
Two compositions are registered:
- `ImanGadzhi` — 1920×1080 (YouTube/horizontal)
- `ImanGadzhiVertical` — 1080×1920 (Reels/TikTok/Shorts)

Render vertical version:
```bash
npx remotion render ImanGadzhiVertical out/vertical.mp4
```
