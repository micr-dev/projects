import test from "node:test";
import assert from "node:assert/strict";
import { getRepoSourceAction, repoMetadata } from "./repo-metadata.ts";

test("project previews never duplicate their source repository", () => {
  for (const [project, metadata] of Object.entries(repoMetadata)) {
    if (metadata.livePreviewUrl && metadata.sourceUrl) {
      assert.notEqual(
        metadata.livePreviewUrl.replace(/\/$/, "").toLowerCase(),
        metadata.sourceUrl.replace(/\/$/, "").toLowerCase(),
        `${project} offers its source repository as a live preview`,
      );
    }
  }
});

test("package, mod, docs, and download actions describe their destination", () => {
  const expectedLabels = {
    "moji": "Read docs",
    "anydesk-legacy-bin": "View package",
    "revisor": "View package",
    "camofox-mcp": "View package",
    "discord-self-mcp": "View package",
    "t3-chat-zipper": "Download userscript",
    "Celeste-SkinMod": "View mod"
  };
  for (const [project, label] of Object.entries(expectedLabels)) {
    assert.equal(repoMetadata[project].livePreviewLabel, label, project);
  }
});

test("actual live sites keep their preview actions", () => {
  assert.equal(repoMetadata.canonfig.livePreviewUrl, "https://canonfig.micr.dev");
  assert.equal(repoMetadata.canonfig.sourceUrl, "https://github.com/Microck/canonfig");
  assert.equal(repoMetadata.nagrom.livePreviewUrl, "https://microck.github.io/nagrom/");
});

test("unavailable Akron previews do not link to the offline site", () => {
  assert.equal(repoMetadata.akron.livePreviewUrl, null);
  assert.equal(repoMetadata["akron-website"].livePreviewUrl, null);
});

test("source actions distinguish public, private, and unavailable source", () => {
  assert.equal(getRepoSourceAction(repoMetadata.canonfig), "source");
  assert.equal(getRepoSourceAction({ ...repoMetadata.canonfig, isPrivate: true }), "private");
  assert.equal(getRepoSourceAction(repoMetadata.reacted), null);
  assert.equal(repoMetadata.reacted.sourceUrl, null);
  assert.equal(repoMetadata.reacted.isPrivate, null);
  assert.equal(repoMetadata.reacted.livePreviewUrl, "https://reacted.micr.dev/");
});
