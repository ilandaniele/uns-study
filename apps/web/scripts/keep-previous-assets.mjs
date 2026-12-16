// Keeps the hashed files of recent deploys available after a new one.
//
// Workers static assets are replaced on every deploy, so HTML from the previous version (an open tab, or
// a request served during the switch) would point at CSS and JS that return 404. This stores each build's
// `_next/static` and adds the files of the last builds to the new one. Names carry a content hash, so old
// and new files do not clash; if a name repeats, the new build wins.
//
// Usage: node scripts/keep-previous-assets.mjs <assets/_next/static> <history dir>
import { cpSync, existsSync, mkdirSync, readdirSync, rmSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const KEEP_BUILDS = 5;

export function keepPreviousAssets(staticDir, historyDir, { now = Date.now(), keep = KEEP_BUILDS } = {}) {
  if (!existsSync(staticDir)) throw new Error(`Build output not found: ${staticDir}`);
  mkdirSync(historyDir, { recursive: true });
  const previous = readdirSync(historyDir).sort((a, b) => Number(b) - Number(a));

  // Store this build before adding older files, so history never accumulates them.
  cpSync(staticDir, join(historyDir, String(now)), { recursive: true });

  for (const build of previous.slice(0, keep)) {
    cpSync(join(historyDir, build), staticDir, { recursive: true, force: false });
  }
  for (const build of previous.slice(keep)) rmSync(join(historyDir, build), { recursive: true });
  return previous.slice(0, keep).length;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [staticDir, historyDir] = process.argv.slice(2);
  if (!staticDir || !historyDir) throw new Error("Usage: keep-previous-assets.mjs <static dir> <history dir>");
  console.log(`Kept static files of ${keepPreviousAssets(staticDir, historyDir)} previous build(s)`);
}
