import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { keepPreviousAssets } from "./keep-previous-assets.mjs";

let root, staticDir, historyDir;

function build(files) {
  rmSync(staticDir, { recursive: true, force: true });
  mkdirSync(join(staticDir, "chunks"), { recursive: true });
  for (const [name, content] of Object.entries(files)) writeFileSync(join(staticDir, "chunks", name), content);
}

beforeEach(() => {
  root = mkdtempSync(join(tmpdir(), "assets-"));
  staticDir = join(root, "static");
  historyDir = join(root, "history");
});
afterEach(() => rmSync(root, { recursive: true, force: true }));

describe("keepPreviousAssets", () => {
  it("serves the previous build's files next to the new ones", () => {
    build({ "old.css": "old" });
    expect(keepPreviousAssets(staticDir, historyDir, { now: 1 })).toBe(0);
    build({ "new.css": "new" });
    expect(keepPreviousAssets(staticDir, historyDir, { now: 2 })).toBe(1);
    expect(readdirSync(join(staticDir, "chunks")).sort()).toEqual(["new.css", "old.css"]);
    expect(readdirSync(join(historyDir, "2", "chunks"))).toEqual(["new.css"]);
  });

  it("never overwrites a file of the new build", () => {
    build({ "same.js": "old" });
    keepPreviousAssets(staticDir, historyDir, { now: 1 });
    build({ "same.js": "new" });
    keepPreviousAssets(staticDir, historyDir, { now: 2 });
    expect(readFileSync(join(staticDir, "chunks", "same.js"), "utf8")).toBe("new");
  });

  it("drops builds older than the limit", () => {
    for (const now of [8, 9, 10, 11]) {
      build({ [`${now}.js`]: "x" });
      keepPreviousAssets(staticDir, historyDir, { now, keep: 2 });
    }
    expect(readdirSync(join(staticDir, "chunks")).sort()).toEqual(["10.js", "11.js", "9.js"]);
    expect(existsSync(join(historyDir, "8"))).toBe(false);
  });

  it("fails when the build output is missing", () => {
    expect(() => keepPreviousAssets(join(root, "nope"), historyDir)).toThrow("Build output not found");
  });
});
