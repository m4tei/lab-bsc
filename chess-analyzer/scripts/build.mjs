import { mkdir, copyFile, cp } from "node:fs/promises";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
const require = createRequire(import.meta.url);
const root = dirname(new URL(import.meta.url).pathname);
const project = join(root, "..");
const out = join(project, "dist");
const sf = dirname(require.resolve("stockfish/package.json"));
const bin = join(sf, "bin");
await mkdir(join(out, "engine"), { recursive: true });
await mkdir(join(out, "vendor"), { recursive: true });
for (const name of ["stockfish-19-lite-single.js", "stockfish-19-lite-single.wasm"]) {
  await copyFile(join(bin, name), join(out, "engine", name));
}
const chess = require.resolve("chess.js");
await copyFile(chess, join(out, "vendor", "chess.js"));
for (const name of ["manifest.json", "popup.html", "popup.css", "popup.js", "content.js"]) {
  await copyFile(join(project, name), join(out, name));
}
console.log("Built extension in chess-analyzer/dist");
