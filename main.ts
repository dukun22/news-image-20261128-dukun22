import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// THE WORLD TODAY — Saturday 28 November 2026.
// This program copies the finished poster (entry.png, drawn in this repo)
// to /output/entry.png. It reads nothing else and needs no network.

const PNG_SIGNATURE = Buffer.from([
  0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a,
]);
const MAX_BYTES = 1048576;

// Resolve the poster next to this script, never from the working directory:
// the grader runs `node /bot/main.ts` from an unknown cwd.
const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const target = join(outDir, "entry.png");

const bytes = readFileSync(source);
if (bytes.length < PNG_SIGNATURE.length) {
  throw new Error("entry.png is too small to be a PNG file");
}
if (!bytes.subarray(0, PNG_SIGNATURE.length).equals(PNG_SIGNATURE)) {
  throw new Error("entry.png does not start with the PNG signature");
}
if (bytes.length > MAX_BYTES) {
  throw new Error(
    `entry.png is ${bytes.length} bytes, over the 1 MiB limit`,
  );
}

mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);

// Confirm the copy landed byte for byte: a partial write must fail loudly
// instead of submitting a corrupt image.
const written = readFileSync(target);
if (!written.equals(bytes)) {
  throw new Error("entry.png was not copied byte for byte");
}
console.log(`wrote ${target} (${bytes.length} bytes)`);
