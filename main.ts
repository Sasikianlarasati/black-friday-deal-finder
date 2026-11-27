// Real Deal Friday — the entry program (Node 22, standard library only).
// The site is this directory's app/ folder: plain static files a browser
// opens at app/index.html, its deals held in its own files, nothing it
// runs, styles or shows loaded over the network. This program hands the
// site in: it copies app/ and screenshots/ from beside this file into
// the output directory and writes dossier.json there, the summary the
// judge reads (the screenshots, the first load's files and bytes, and
// the source), using the vendored make.fun library. The vendored file
// stays exactly as the kit shipped it: the scorer requires dossier.json
// to be byte for byte what that library writes.
//
// Run it outside the grader's container with MAKEFUN_OUTPUT_DIR set:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

function countFiles(dir: string): number {
  let total = 0;
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    total += statSync(path).isDirectory() ? countFiles(path) : 1;
  }
  return total;
}

mkdirSync(out, { recursive: true });
cpSync(join(here, "app"), join(out, "app"), { recursive: true });

const shots = join(here, "screenshots");
mkdirSync(join(out, "screenshots"), { recursive: true });
if (existsSync(shots)) {
  cpSync(shots, join(out, "screenshots"), { recursive: true });
}

const dossier = buildDossier(out, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(out, "dossier.json"), dossier);

console.log(
  `handed in ${countFiles(join(out, "app"))} app files and ` +
    `${readdirSync(join(out, "screenshots")).length} screenshots to ${out}`,
);
