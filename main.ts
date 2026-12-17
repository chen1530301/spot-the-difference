// 小橘子找不同 · 三关大冒险 — make.fun entry program (Node 22, standard library only).
//
// The game itself is the static site in game/ (one self-contained index.html with
// inline CSS/JS and hand-drawn SVG scenes; it plays offline in a desktop browser
// with no network request). This program hands the entry in: it copies game/ and
// screenshots/ beside this file into the output directory (/output in the grader,
// or $MAKEFUN_OUTPUT_DIR locally) and writes dossier.json there with the vendored
// make.fun library, so the dossier bytes are exactly what the scorer recomputes.
//
// Run locally:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Play locally: open game/index.html in a browser (no server needed).

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier, DossierError, type DossierCaps } from "./vendor/makefun-game.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(out, { recursive: true });
cpSync(join(here, "game"), join(out, "game"), { recursive: true });
mkdirSync(join(out, "screenshots"), { recursive: true });
if (existsSync(join(here, "screenshots"))) {
  cpSync(join(here, "screenshots"), join(out, "screenshots"), { recursive: true });
}

// The bounty's scorer caps: text_max_bytes shapes the dossier bytes; the rest make
// this program refuse exactly what the scorer would refuse (over 4 screenshots or
// one over 256 KiB, over 993 entries in game/, over 48 MiB of game files, or a
// game/ path over 1000 bytes).
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  writeFileSync(join(out, "dossier.json"), buildDossier(out, caps));
  console.log(`dossier.json written to ${join(out, "dossier.json")}`);
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error(`main.ts: no dossier.json written: ${err.message}`);
  process.exitCode = 1;
}
