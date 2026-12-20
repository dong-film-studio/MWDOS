# MWD OS (desktop)

Minewdjhu's machine. Lanes, Home, Files, Notes, Tasks. No chat on screen. The OBS chat overlay lives here too.

## Deploy
Push to `main`, then Settings → Pages → `main` / root.
- OS: `/`
- OBS overlay: `/overlay/chat.html?scene=3`

## Home
Press **MWD** (top left), the Home chip, or `Alt+H`. Tap an app to launch it, or use its on/off switch to open or close the lane. Reorder lanes with ↑ ↓. Layouts are presets plus "save current". `Esc` closes Home.

## OBS chat overlay
Browser Source, 1920×1080, transparent background. One source per scene.
Params: `scene`, `side=left`, `speed=1.5`, `auto=0`, `tts=0`, `ui=1`.
Right-click the source → Interact. Keys: `Space` next, `[` `]` scene, `a` auto, `c` clear, `t` test donation.
Chat lines are in `js/chat-data.js`. A leading `!` makes a line a flat-TTS donation.

## URL params
`?noboot` `?nofull` `?nohome` `?open=files,notes`. F11 or tapping the boot screen goes fullscreen. iPhone Safari needs Add to Home Screen.
