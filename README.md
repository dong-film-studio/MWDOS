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

## Customising (v0.3)
- **Home tiles:** press **Edit tiles**. Move ◂ ▸, edit ✎ (name, icon, colour), remove ×, or add **+ New tile** (a text Pad or a checklist List). Removed built-in tiles can be restored.
- **Settings:** theme, accent (including a custom colour), text size, corners, lanes on screen, density, 12/24h clock, your name, reset.
- **Files and Notes:** create, rename, delete and edit files. Tasks and Lists: edit and delete items.
- **Maximise:** ⤢ in any lane caption (or `max <app>`). `Esc` restores.
All of it is saved in the browser, per device.

## Apps (v0.4)
ViewHub, Boogle (search), Files, Notes, Tasks, Mail, Calendar, Calculator, Clock, Photos, Spotipy, Weather, Terminal, Messages, Contacts, Camera, Paint, Maps, Faceless News, Discard, MWD Store, Recycle Bin. Calculator, Clock, Paint, Terminal, Files, Notes and Tasks work; the rest are placeholders.
**OBS Studio** and **Streamlabs** open a "needs to be updated" screen. The update never finishes, and the app stays in the top bar like a taskbar entry. Every tile can be renamed, re-iconed, moved or removed from **Edit tiles**.

## v0.5
Open lanes are remembered between visits. Apps that error show a message instead of breaking the page. The clock on Home stays live.
