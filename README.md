# SnapCraft Engine V2

A no-code game-planning workbook built with React and Vite. V2 contains two screens: **Assets** and **Instructions**. It helps users turn a small game idea into a clear, practical plan without writing code.

## What V2 includes

- An asset workshop with temporary cartoon SVG artwork and upload slots for a hero, collectible, obstacle, and background
- Seven detailed written lessons covering:
  1. Defining a small game idea
  2. Preparing assets
  3. Writing plain-language rules
  4. Designing controls and feedback
  5. Sketching a first level
  6. Testing and improving
  7. Finishing and sharing a small version
- Expandable lessons with examples, checklists, and maker tips
- Completeness tracking and a personal game-blueprint sidebar
- Automatic browser saving for asset choices, uploaded artwork, and completed lessons
- A responsive Midnight Slate and Electric Cyan interface
- A self-contained standalone HTML build

## What V2 does not include

V2 is a **written planning workbook**, not a playable game builder. The V1 canvas runner and playable preview have been removed. Accounts, cloud saving, multiplayer, and playable-game export are not included.

## Run locally

```bash
npm install
npm run dev
```

Create a production build with:

```bash
npm run build
npm run preview
```

## Browser saving

Project data is stored under the `snapcraft-engine-v2-project` browser-storage key. Asset selections, uploaded images, and guide progress are restored after a refresh when browser storage is available.

Uploaded images count against the browser's storage quota. If storage is full or unavailable, the header changes to **Session only** and recent changes may not survive a refresh. **Reset project** clears the saved workbook and restores the default assets and guide progress.

## Standalone HTML file

```bash
npm run build:standalone
```

This creates **`standalone/index.html`**. The CSS, JavaScript, React runtime, guide content, and temporary SVG artwork are embedded in that one file. Open it directly in a modern browser—no server, npm install, or internet connection is required. Browser saving depends on the browser's permissions for local files.

The standalone file is generated from the React source. After making source changes, run `npm run build:standalone` again to refresh it.

## Project structure

- `src/components/AssetsScreen.jsx` — asset library and upload workflow
- `src/components/InstructionsScreen.jsx` — expandable written guide and progress sidebar
- `src/data/guide.js` — seven lessons of game-making instructions
- `src/data/storage.js` — validated browser-storage loading and saving
- `src/data/assets.js` — original temporary SVG placeholder artwork
- `src/App.jsx` — workflow state, persistence, and navigation
- `scripts/build-standalone.mjs` — single-file HTML generator
