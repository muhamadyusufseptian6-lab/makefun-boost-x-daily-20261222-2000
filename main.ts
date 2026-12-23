// Boost-X Daily, 22 December 2026 edition.
// The entry itself is the list of X posts in POSTS.json; this program
// only checks that list's shape and copies it to the output directory,
// byte for byte, so both grader runs leave identical bytes behind.
// A placeholder address fails the shape check on purpose: the list is
// only ready once the real quote addresses replace it.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

function fail(reason: string): never {
  console.error(`POSTS.json: ${reason}`);
  process.exit(1);
}

const raw = readFileSync(join(botDir, "POSTS.json"));

let parsed: unknown;
try {
  parsed = JSON.parse(raw.toString("utf8"));
} catch {
  fail("not valid JSON");
}

const posts = (parsed as { posts?: unknown }).posts;
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  fail("posts must be a list of 1 to 4 addresses");
}

const address =
  /^https:\/\/(?:www\.|mobile\.)?(?:x|twitter)\.com\/([A-Za-z0-9_]{1,15})\/status\/(\d{10,})$/;

let author: string | null = null;
const seenIds = new Set<string>();

for (const entry of posts) {
  if (typeof entry !== "string") fail("every post must be an address string");
  const match = address.exec(entry);
  if (!match) fail(`not an X status address: ${entry}`);
  const handle = match[1].toLowerCase();
  const id = match[2];
  if (handle === "makefunai") fail("posts must not be @makefunai's own");
  if (author === null) author = handle;
  if (handle !== author) fail("all posts must come from one X account");
  if (seenIds.has(id)) fail(`post listed twice: ${id}`);
  seenIds.add(id);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "POSTS.json"), raw);
