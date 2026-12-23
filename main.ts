import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Boost X entry boost-x-daily-20261222-2000 for @kale_zyy.
// Play code: makefun-pelican-boot-tapestry
export const PLAY_CODE = "makefun-pelican-boot-tapestry";
export const ACCOUNT = "kale_zyy";
export const BOUNTY = "boost-x-daily-20261222-2000";
export const EXPECTED_POSTS = [
  "https://x.com/kale_zyy/status/2135497463276736992",
  "https://x.com/kale_zyy/status/2135497856689816010",
  "https://x.com/kale_zyy/status/2135498223351726469",
  "https://x.com/kale_zyy/status/2135498566814896617",
];
// The @makefunai originals each quote post points at, in the same order.
export const QUOTED_ORIGINALS = [
  "2135383758165700942",
  "2135384093546119391",
  "2135286657523802336",
  "2135286977302040956",
];

const here = dirname(fileURLToPath(import.meta.url));
const data = JSON.parse(readFileSync(join(here, "POSTS.json"), "utf8"));
const posts: string[] = data.posts;
if (!Array.isArray(posts) || posts.length !== 4) throw new Error("need exactly 4 posts");
if (new Set(posts).size !== 4) throw new Error("duplicate posts");
if (new Set(QUOTED_ORIGINALS).size !== 4) throw new Error("duplicate quoted originals");

let last = 0n;
for (let i = 0; i < posts.length; i++) {
  const m = posts[i].match(/^https:\/\/x\.com\/([A-Za-z0-9_]{1,15})\/status\/(\d+)$/);
  if (!m || m[1] !== ACCOUNT) throw new Error("bad post url: " + posts[i]);
  if (posts[i] !== EXPECTED_POSTS[i]) throw new Error("post mismatch at " + i);
  const id = BigInt(m[2]);
  if (id <= last) throw new Error("ids not increasing");
  // A quote post must come after the original it quotes.
  if (id <= BigInt(QUOTED_ORIGINALS[i])) throw new Error("quote predates original at " + i);
  last = id;
  console.log(`${posts[i]}  (quotes ${QUOTED_ORIGINALS[i]})`);
}

const out = process.env.MAKEFUN_OUTPUT_DIR;
if (out) {
  mkdirSync(out, { recursive: true });
  writeFileSync(
    join(out, "POSTS.json"),
    JSON.stringify(
      { posts, quoted_originals: QUOTED_ORIGINALS, play_code: PLAY_CODE, account: ACCOUNT, bounty: BOUNTY },
      null,
      2,
    ) + "\n",
  );
}
console.log(`OK: 4 posts validated for @${ACCOUNT} (${PLAY_CODE})`);
