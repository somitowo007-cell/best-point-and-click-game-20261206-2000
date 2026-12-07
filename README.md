# Emberwick Light — a point and click tale

[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/somitowo007-cell/best-point-and-click-game-20261206-2000/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/somitowo007-cell/best-point-and-click-game-20261206-2000/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

An original point and click game for the [Make the best point and click game](https://make.fun/bounty/best-point-and-click-game-20261206-2000) bounty. Night is falling over Emberwick, the great lantern is dark, and the fishing boats are coming home blind. Help Maren, the lighthouse keeper, find the brass key, open the sea chest, fill the lantern with oil, and light the night.

## How to play

Open `game/index.html` in desktop Chrome (or serve `game/` with any static server). No network, no build step.

- **Click** the glowing hotspots: the storm window, the brass key, the sea chest, Maren, and the brass lantern.
- **Pick up** the brass key and the oil can into your inventory strip.
- **Use** an inventory item on a hotspot: the key opens the chest, the oil fills the lantern.
- **Keyboard:** Tab cycles hotspots, Enter uses one, `1` / `2` picks an inventory item, Esc puts it away.
- Maren remembers what you have done — talk to her at each step and her lines change.

## The game

- One painted scene: a lighthouse keeper's cottage at dusk, drawn entirely on canvas — no borrowed art, no copied characters.
- One small puzzle, solved from the story: key → chest → oil → lantern → light.
- A win state: the lantern lit, its beam sweeping the storm sea, and Maren's thanks.

## Layout

- `main.ts` — hands the game in: copies `game/` and `screenshots/` to `/output` and writes `dossier.json` with the kit's `vendor/makefun-game.ts`.
- `game/index.html` — the page; `game/src/` holds one file per job: `config.js` (layout), `dialogue.js` (lines and Maren's memory), `inventory.js`, `hotspots.js` (the puzzle), `scene.js` (the painting), `input.js` (mouse and keyboard), `shots.js` (screenshot presets), `main.js` (state and frame loop), `style.css`.
- `screenshots/` — 4 real renders of the game's own code: the cover (both objects in the inventory, Maren speaking), the opening, the win, and the chest just opened.

## Run the hand-in locally

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
