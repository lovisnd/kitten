// Cutest Kitten Picture Showdown — entry program.
//
// Writes the bundled, original AI-generated kitten picture to
// /output/entry.png. Fully deterministic: no input, no network,
// no clock, no randomness — it just copies the image shipped
// in this repository to the output path the grader reads.
//
// The bundled picture is a whole PNG, 896 x 896 pixels and
// 1,027,964 bytes, inside the competition gate's caps
// (at most 1024 x 1024 pixels, at most 1 MiB), so the copy
// is valid as written.
import { copyFileSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "kitten.png");
const output = "/output/entry.png";

// The gate caps: at most 1024 x 1024 pixels, at most 1 MiB.
const MAX_BYTES = 1_048_576;

mkdirSync(dirname(output), { recursive: true });
copyFileSync(source, output);

const { size } = statSync(output);
if (size > MAX_BYTES) {
  throw new Error(`entry.png is ${size} bytes, over the 1 MiB gate cap`);
}
console.log(`Wrote ${output} (${size} bytes)`);
