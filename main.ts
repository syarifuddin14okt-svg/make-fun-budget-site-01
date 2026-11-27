// RumahTangaa entrypoint: hands the site in. Copies app/ and screenshots/
// from this repository to the output directory and writes dossier.json with
// buildDossier from the kit's vendored library, exactly as the competition
// asks. Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(out, { recursive: true });
cpSync(join(here, "app"), join(out, "app"), { recursive: true });
mkdirSync(join(out, "screenshots"), { recursive: true });
if (existsSync(join(here, "screenshots"))) {
  cpSync(join(here, "screenshots"), join(out, "screenshots"), { recursive: true });
}

// The scorer's own caps (reference/gate.json): only text_max_bytes shapes the
// bytes; the others refuse an entry the scorer would refuse (more than 4
// screenshots or one over 256 KiB; more than 993 files and directories in
// app/ or 16 MiB of app files: app/ counts beside /output's own 1000-entry
// cap, its screenshots/ and dossier.json).
writeFileSync(
  join(out, "dossier.json"),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);

// Read the dossier back and verify what was handed in: it must parse, name
// the site's screenshots, and stay inside the scorer's caps.
const dossier = JSON.parse(readFileSync(join(out, "dossier.json"), "utf8"));
const shots = readdirSync(join(out, "screenshots")).filter((f) => !f.startsWith("."));
const appFiles = readdirSync(join(out, "app"));
console.log(
  `handed in: dossier ${readFileSync(join(out, "dossier.json")).length} bytes, ` +
    `${shots.length} screenshots (${shots.join(", ")}), app files: ${appFiles.join(", ")}`,
);
if (shots.length < 3 || shots.length > 4) throw new Error(`expected 3-4 screenshots, found ${shots.length}`);
if (!dossier.text || !dossier.images) throw new Error("dossier is missing its text or images");
