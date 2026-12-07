import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";

// Next.js applies `dynamicParams = false` from any segment to the whole route, which made every product added
// after a build return 404.
test("no storefront segment disables on-demand rendering", () => {
  const root = join(import.meta.dirname, "../src/app/[locale]");
  const files = readdirSync(root, { recursive: true, encoding: "utf8" }).filter((f) => f.endsWith(".tsx"));
  assert.ok(files.length > 0);
  for (const f of files) assert.doesNotMatch(readFileSync(join(root, f), "utf8"), /^export const dynamicParams\s*=\s*false/m, f);
});
