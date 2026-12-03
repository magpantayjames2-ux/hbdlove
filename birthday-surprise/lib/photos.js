import fs from "node:fs";
import path from "node:path";

// Runs on the server at build time. Any file names work; they are shown in
// natural order (1, 2, 10 ...). Rebuild or redeploy after changing photos.
export function getPhotos() {
  const dir = path.join(process.cwd(), "public", "photos");
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => /\.(jpe?g|png|webp|avif|gif)$/i.test(f))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
    .map((f) => `/photos/${encodeURIComponent(f)}`);
}
