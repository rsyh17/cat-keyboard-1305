// Deny Everything: The Cat on the Keyboard.
// A one-image entry: the picture shipped beside this file is the artwork,
// and the runner expects it delivered as entry.png in its output folder.
import { copyFileSync, existsSync, mkdirSync, statSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const artworkFolder = dirname(fileURLToPath(import.meta.url));
const artworkPath = resolve(artworkFolder, "entry.png");
const destinationFolder = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const destinationPath = resolve(destinationFolder, "entry.png");

if (!existsSync(artworkPath)) {
  throw new Error("the cat artwork is missing next to main.ts");
}

mkdirSync(destinationFolder, { recursive: true });
copyFileSync(artworkPath, destinationPath);

const deliveredBytes = statSync(destinationPath).size;
if (deliveredBytes !== statSync(artworkPath).size) {
  throw new Error("the delivered picture does not match the artwork");
}
console.log(`cat delivered: ${destinationPath} (${deliveredBytes} bytes)`);
