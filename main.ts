// Entry program for the "Nine seconds before the deadline" bounty.
//
// The X post is the entry; this program's whole job is to hand the house a
// byte-exact copy of POST.json, which names that post. It validates the
// file's shape first so a malformed entry fails loudly here instead of
// being refused at the gate.

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(here, "POST.json");

// Read the raw bytes up front: the copy below must be byte-for-byte, so we
// never round-trip the payload through a serializer.
const payload = readFileSync(sourcePath);

let parsed: unknown;
try {
  parsed = JSON.parse(payload.toString("utf8"));
} catch {
  throw new Error("POST.json is not valid JSON");
}

const record = parsed as { url?: unknown } | null;
if (record === null || typeof record !== "object" || typeof record.url !== "string") {
  throw new Error('POST.json must be an object of the form {"url": "<post url>"}');
}

const postUrlPattern = /^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/\d+$/;
if (!postUrlPattern.test(record.url)) {
  throw new Error(`POST.json url is not an X post URL: ${record.url}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const destPath = join(outDir, "POST.json");
writeFileSync(destPath, payload);

// Prove the delivery landed whole: re-read what was written and compare
// lengths. A short write would silently corrupt the entry, so any mismatch
// is fatal.
const delivered = readFileSync(destPath);
if (delivered.length !== payload.length) {
  throw new Error(
    `delivered POST.json is ${delivered.length} bytes, expected ${payload.length}`,
  );
}

console.log(`delivered POST.json (${delivered.length} bytes) for ${record.url}`);
