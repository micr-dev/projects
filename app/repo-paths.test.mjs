import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  getRepoDisplayTitle,
  getRepoSlugPath,
  normalizeRepoSlugPath,
} from "./repo-paths.ts";

test("normalizes root paths to null", () => {
  assert.equal(normalizeRepoSlugPath("/"), null);
  assert.equal(normalizeRepoSlugPath(""), null);
});

test("lowercases and trims slug paths", () => {
  assert.equal(normalizeRepoSlugPath("/AnonQ/"), "anonq");
  assert.equal(normalizeRepoSlugPath("micr/About"), "micr/about");
});

test("builds display titles and slug paths from repo titles", () => {
  assert.equal(getRepoDisplayTitle("m-d/about"), "micr/about");
  assert.equal(getRepoSlugPath("anonQ"), "anonq");
  assert.equal(getRepoSlugPath("m-d/about"), "micr/about");
});

// The catalogue renders each section in REPO.md order, so check the visible titles.
test("catalogue sections are alphabetized by display title", () => {
  const content = readFileSync(new URL("../REPO.md", import.meta.url), "utf8");
  for (const section of content.split(/^## /m).slice(1)) {
    const [heading, ...lines] = section.trim().split(/\r?\n/);
    const titles = lines.filter(Boolean);
    const sorted = [...titles].sort((a, b) => {
      const left = getRepoDisplayTitle(a).toLowerCase();
      const right = getRepoDisplayTitle(b).toLowerCase();
      return left < right ? -1 : left > right ? 1 : 0;
    });
    assert.deepEqual(titles, sorted, `${heading} must be alphabetical`);
  }
});
