# SnapCraft Engine

A codeless 2D game-building prototype built with React and Vite. The first workflow has two guided steps—**Assets** and **Instructions**—followed by an unlockable playable preview.

## First playable game

An original three-lane, subway-style endless runner with:

- Temporary cartoon SVG artwork and image upload slots for a runner, collectible, obstacle, and background
- Keyboard, swipe, and on-screen touch controls
- Jumping, lane switching, collectibles, collisions, scoring, and increasing speed
- Pause, restart, and a session-only high score
- A responsive Midnight Slate and Electric Cyan interface

Uploads and project choices last for the current browser session only. No accounts, cloud saving, or publishing are included yet.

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

## Standalone HTML file

```bash
npm run build:standalone
```

This creates **`standalone/index.html`**. The CSS, JavaScript, React runtime, and temporary SVG artwork are all embedded in that one file. Open it directly in a modern browser—no server, npm install, or internet connection is required. You can also upload that single file to any static web host.

The standalone file is generated from the React source. After making source changes, run `npm run build:standalone` again to refresh it.

## Controls

| Action | Keyboard | Touch |
| --- | --- | --- |
| Move left | Left Arrow or A | Swipe left or left button |
| Move right | Right Arrow or D | Swipe right or right button |
| Jump | Up Arrow, W, or Space | Swipe up or Jump button |
| Pause / resume | P or Escape | Pause button |

## Project structure

- `src/components/AssetsScreen.jsx` — asset library and upload workflow
- `src/components/InstructionsScreen.jsx` — interactive quick-start guide
- `src/components/RunnerGame.jsx` — canvas runner and input handling
- `src/data/assets.js` — original temporary SVG placeholder artwork
- `src/App.jsx` — workflow state and navigation
