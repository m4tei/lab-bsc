# Stockfish Chess Analyzer (Chrome extension)

A local-first Manifest V3 extension with a mini board, FEN import, Stockfish 19 Lite WASM, adjustable engine Elo (the Stockfish UCI range, 1320–3190) and depth.

## Fair-play scope

The page reader is restricted to Chess.com analysis / play-computer pages and Lichess analysis pages. It does not run on active human-vs-human game URLs. Use it for study positions, analysis boards, bot play and completed-game review—not to receive engine assistance during a live competitive game.

## Build

Requirements: Node.js 20+ and npm.

```bash
cd chess-analyzer
npm install
npm run build
```

The build copies the Stockfish Lite single-threaded JavaScript + WASM files and chess.js into `dist/`. The engine runs locally in Chrome; positions are not uploaded.

## Load in Chrome

1. Open `chrome://extensions`.
2. Enable **Developer mode**.
3. Choose **Load unpacked**.
4. Select `chess-analyzer/dist`.
5. Open a supported study/analysis page, then click the extension icon.

## Current limitations

- Automatic page import currently reads a FEN exposed as `fen` or `data-fen` on a supported board element. Chess-site markup changes frequently, so some pages may require a site-specific adapter.
- If no FEN is exposed, copy the position FEN from the site's analysis tools and paste it into the extension.
- Elo is Stockfish's approximate UCI strength limit (1320–3190), not a guarantee of matching a human rating. Its calibration is based on engine test conditions, not online human ratings.
- This first version provides the mini board, legal move input, FEN import, evaluation, best move and depth controls. MultiPV and richer board overlays are planned.

## Engine licensing

Stockfish is distributed under GPL-3.0. See the Stockfish.js package and upstream project for license and attribution details.
