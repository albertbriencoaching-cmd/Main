## Style Prompt
Dark cinematic portrait format — Iman Gadzhi energy. Deep near-black canvas, warm white Anton captions that snap into frame with authority. Amber gold on key emotional words: "journaling", "100%", "toi-même", "gagnant". Motion is fast and punchy — nothing glides, everything hits. B-roll cuts are sharp crossfades. Gradient scrim at the bottom 35% of frame keeps captions readable over any footage.

## Colors
- Background: `#0a0a0a` — deep near-black (avoids H.264 pure-black banding)
- Foreground: `#F2EDE5` — warm white for all caption text
- Accent: `#F5A623` — amber gold for key word emphasis
- Scrim: `rgba(0,0,0,0.72)` — gradient from bottom for readability

## Typography
- Captions: Anton (display, condensed, all-caps) — single authoritative voice
- No secondary font — this is one voice, one message

## Motion
- Caption entrances: `back.out(1.7)`, 0.14s — fast pop with slight overshoot
- Caption exits: `power2.in`, 0.12s — quick vanish before hard kill
- B-roll crossfades: `power2.out`/`power2.in`, 0.30s
- Opening cinematic: subtle zoom-in on main video, `power1.out`, 3s

## What NOT to Do
- No gradient text (background-clip: text)
- No blue, cyan, or purple accents — only amber gold
- No slow fades on captions — everything is fast and decisive
- No background boxes or pills behind caption text
- No rounded corners anywhere
