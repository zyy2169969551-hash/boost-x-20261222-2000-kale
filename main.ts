// Boost X Daily — entrypoint validator for boost-x-daily-20261222-2000.
//
// The deliverable is POSTS.json: the four quote posts published from
// @kale_zyy for this bounty, each quoting its assigned original, tagged
// with the play code makefun-pelican-boot-tapestry. The posts are already
// live; this file only verifies the record is complete and consistent.
// Nothing here posts, reposts or touches the network.
//
//   bun run main.ts      (or: node --experimental-strip-types main.ts)

import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root: string = dirname(fileURLToPath(import.meta.url));
const postsPath: string = join(root, "POSTS.json");

function fail(reason: string): never {
  console.error(`FAIL: ${reason}`);
  process.exit(1);
}

if (!existsSync(postsPath)) fail("POSTS.json is missing");

interface QuotePost {
  id: string;
  quote_id: string;
  url: string;
  quoted_url: string;
}
interface PostsFile {
  bounty: string;
  account: string;
  play_code: string;
  posts: QuotePost[];
}

let data: PostsFile;
try {
  data = JSON.parse(readFileSync(postsPath, "utf8")) as PostsFile;
} catch (err) {
  fail(`POSTS.json is not valid JSON: ${(err as Error).message}`);
}

if (data.bounty !== "boost-x-daily-20261222-2000")
  fail(`unexpected bounty slug: ${data.bounty}`);
if (data.account !== "kale_zyy")
  fail(`unexpected account: ${data.account} (expected kale_zyy)`);
if (data.play_code !== "makefun-pelican-boot-tapestry")
  fail(`unexpected play code: ${data.play_code}`);

// The exact four published quote posts and the originals they quote.
const expected: Array<[string, string]> = [
  ["2135497463276736992", "2135383758165700942"],
  ["2135497856689816010", "2135384093546119391"],
  ["2135498223351726469", "2135286657523802336"],
  ["2135498566814896617", "2135286977302040956"],
];

if (!Array.isArray(data.posts) || data.posts.length !== expected.length)
  fail(`expected ${expected.length} posts, found ${data.posts?.length ?? 0}`);

const seenIds = new Set<string>();
const seenQuotes = new Set<string>();
data.posts.forEach((post: QuotePost, i: number) => {
  const [wantId, wantQuote] = expected[i];
  if (post.id !== wantId)
    fail(`posts[${i}].id is ${post.id}, expected ${wantId}`);
  if (post.quote_id !== wantQuote)
    fail(`posts[${i}].quote_id is ${post.quote_id}, expected ${wantQuote}`);
  if (!/^\d{15,20}$/.test(post.id) || !/^\d{15,20}$/.test(post.quote_id))
    fail(`posts[${i}] has a malformed status id`);
  if (post.url !== `https://x.com/kale_zyy/status/${post.id}`)
    fail(`posts[${i}].url does not match its id/account: ${post.url}`);
  if (!post.quoted_url.endsWith(`/status/${post.quote_id}`))
    fail(`posts[${i}].quoted_url does not match its quote_id: ${post.quoted_url}`);
  if (seenIds.has(post.id)) fail(`duplicate post id ${post.id}`);
  if (seenQuotes.has(post.quote_id)) fail(`duplicate quoted id ${post.quote_id}`);
  seenIds.add(post.id);
  seenQuotes.add(post.quote_id);
});

console.log("Boost X Daily — validation OK");
console.log(`  bounty    : ${data.bounty}`);
console.log(`  account   : @${data.account}`);
console.log(`  play code : ${data.play_code}`);
console.log(`  posts     : ${data.posts.length} quote posts recorded`);
for (const post of data.posts)
  console.log(`    ${post.url}  quotes  ${post.quote_id}`);
