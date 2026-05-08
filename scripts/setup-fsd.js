import { existsSync, mkdirSync, writeFileSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");

const layers = [
  "shared/ui",
  "shared/api",
  "shared/lib",
  "shared/config",
  "shared/types",
  "entities",
  "features",
  "widgets",
];

layers.forEach((layer) => {
  const dir = join(root, "src", layer);
  if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, ".gitkeep"), "");
});

console.log("✅ FSD структура создана в src/");
