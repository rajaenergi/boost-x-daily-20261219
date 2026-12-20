import { readFileSync } from "node:fs";

const raw = readFileSync(new URL("./POSTS.json", import.meta.url), "utf8");
const data = JSON.parse(raw) as { posts?: unknown };

if (!Array.isArray(data.posts) || data.posts.length !== 4) {
  console.error("POSTS.json must list exactly 4 post URLs");
  process.exit(1);
}

const pattern = /^https:\/\/x\.com\/joenvc7h\/status\/\d+$/;

const seen = new Set<string>();

for (const [index, url] of data.posts.entries()) {
  if (typeof url !== "string" || !pattern.test(url)) {
    console.error(`Bad post URL: ${String(url)}`);
    process.exit(1);
  }
  if (seen.has(url)) {
    console.error(`Duplicate post URL: ${url}`);
    process.exit(1);
  }
  seen.add(url);
  console.log(`Post ${index + 1}: status ${url.split("/").pop() ?? ""} — valid`);
}

console.log("OK: 4 posts, all unique, all valid");
