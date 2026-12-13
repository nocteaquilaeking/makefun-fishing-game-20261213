// Moonglass Angler — entrypoint for make.fun's best-fishing-game bounty.
// The game is the static site under game/ (index.html plus ES modules, no
// network, no library). This program hands it in: it copies game/ and
// screenshots/ beside this file into the output directory and writes
// dossier.json with the kit's buildDossier, exactly as the kit requires.
// Six waters, twenty-four species, one night tide — read the fish, don't mash.
// Locally:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Play it:  node serve.ts   then open http://localhost:8080
import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};
try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
  console.log('Moonglass Angler: game, screenshots and dossier written to', out);
} catch (err) {
  console.error('main.ts: no dossier.json written:', err instanceof Error ? err.message : err);
  process.exitCode = 1;
}
