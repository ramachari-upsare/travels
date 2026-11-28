import sharp from "sharp";
const d = "photos-raw/logos";
await sharp(`${d}/wordmark.jpeg`).resize({ width: 800 }).png().toFile("public/images/logo.png");
await sharp(`${d}/emblem.jpeg`).resize(256, 256, { fit: "contain", background: "#ffffff" }).png().toFile("public/favicon.png");
await sharp(`${d}/tagline.jpeg`).resize(1200, 630, { fit: "contain", background: "#ffffff" }).jpeg({ quality: 85 }).toFile("public/og.jpg");
