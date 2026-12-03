// Makes photos lighter for phones. Runs only during Vercel builds,
// so the original files on your computer are never changed.
import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

if (process.env.VERCEL) {
  const dir = path.join(process.cwd(), "public", "photos");
  for (const name of await fs.readdir(dir)) {
    if (!/\.(jpe?g|png|webp)$/i.test(name)) continue;
    const file = path.join(dir, name);
    const small = await sharp(await fs.readFile(file))
      .rotate()
      .resize({ width: 1600, height: 1600, fit: "inside", withoutEnlargement: true })
      .toBuffer();
    await fs.writeFile(file, small);
  }
}
