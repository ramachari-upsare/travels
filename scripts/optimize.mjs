import sharp from "sharp";
import { readdirSync, mkdirSync } from "fs";
import { join } from "path";

const src = "photos-raw", out = "public/images";
for (const car of readdirSync(src)) {
  mkdirSync(join(out, car), { recursive: true });
  readdirSync(join(src, car))
    .filter((f) => /\.(jpe?g|png)$/i.test(f))
    .forEach((f, i) =>
      sharp(join(src, car, f)).rotate()
        .resize({ width: 1600, withoutEnlargement: true })
        .webp({ quality: 80 })
        .toFile(join(out, car, `${car}-${String(i + 1).padStart(2, "0")}.webp`))
    );
}
