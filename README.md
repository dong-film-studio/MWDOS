# MWD OS

Lane-based OS for phone, tablet and desktop, built for **DONG: HARD CONTACT**. It is plain HTML, CSS and JS, so there is no build step.

## Put it on GitHub Pages
1. Create a repo and push everything here to `main`.
2. Settings → Pages → Deploy from branch → `main` / root.
3. OS: `https://<you>.github.io/<repo>/` · Overlay: `.../overlay/chat.html?scene=3`

## Use it for the real thing
- Tap anywhere on the boot screen: it enters fullscreen. `F11` toggles it. iPhone Safari has no fullscreen API, so use Share → Add to Home Screen.
- `Alt+Space` or `/` focuses the command line. Commands: `open <app>`, `close <app>`, `scene 3|4|11|12|13|15`, `accent #hex`, `notify <text>`, `full`, `help`.
- URL params: `?open=chat,map` · `?scene=12` · `?noboot` · `?nofull`.

## OBS chat overlay
Add a **Browser Source** (1920×1080, tick nothing else, the background is transparent) with `.../overlay/chat.html?scene=3`. Make one source per scene.
- Params: `scene`, `side=left`, `speed=1.5`, `auto=0` (manual), `tts=0`, `ui=1` (show hint text).
- Right-click the source → Interact. Keys: `Space` next message, `[` `]` change scene, `a` auto on/off, `c` clear, `t` test donation.
- Chat lines live in `js/chat-data.js`. A leading `!` makes a line a flat-TTS donation.

## Built
Boot, lanes (3/2/1 by width, swipe and snap), strip, command line, Lane 00 inbox, linked Files→Notes, Stream chat, live Sightings map (Scene 4), Settings (accent, density, cursor hide), OBS overlay.

## Not built yet (suggested order)
1. Day 1: deploy and test on your real phone and PC.
2. Day 2: ViewHub app (Scene 5), with Jack's clips as `assets/*.mp4`.
3. Day 3: Discord-style call app (Scenes 6 and 8) and a Faceless Studio player (Scene 4).
4. Day 4: voicemail and phone app (Scene 9), plus a satellite/radar view.
5. Day 5: scene director, one hotkey per scene to jump the OS state and chat.
6. Day 6: replace the sample files and notes with film content, tune the accent and sound.
7. Day 7: full rehearsal, then lock the files.
