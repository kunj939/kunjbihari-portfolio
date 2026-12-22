import "./illustrations.mjs";
import { cpSync, mkdirSync } from "node:fs";
mkdirSync("dist", { recursive: true });
for (const file of [
  "index.html",
  "style.css",
  "assets",
  "Kunjbihari-Resume.pdf",
]) {
  cpSync(file, "dist/" + file, { recursive: true });
}
