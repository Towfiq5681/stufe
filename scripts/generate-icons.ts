// Run with npx tsx scripts/generate-icons.ts from the project root.
import { writeFile } from "node:fs/promises";
import { renderToStaticMarkup } from "react-dom/server";
import { createElement } from "react";
import sharp from "sharp";
import StufeMark from "../src/components/StufeMark";

function svg(size: number, maskable = false) {
  return renderToStaticMarkup(createElement(StufeMark, { size, maskable }));
}

async function generateIcons() {
  await writeFile("src/app/icon.svg", svg(32) + "\n");
  for (const [size, maskable] of [[180, false], [192, false], [512, false], [512, true]] as const) {
    const png = await sharp(Buffer.from(svg(size, maskable)), { density: 288 })
      .resize(size, size).png().toBuffer();
    const name = maskable ? "icon-maskable-512" : "icon-" + size;
    await writeFile("public/icons/" + name + ".png", png);
    if (size === 180) await writeFile("src/app/apple-icon.png", png);
  }
}

generateIcons().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
