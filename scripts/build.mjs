import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const distDir = path.join(rootDir, "dist");

const RUNTIME_FILES = [
  "index.html",
  "manifest.webmanifest",
  "sw.js",
  "_headers"
];

const RUNTIME_DIRS = ["css", "js", "assets"];

function copyRecursive(src, dst) {
  let fileCount = 0;
  let totalBytes = 0;
  fs.mkdirSync(dst, { recursive: true });

  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    if (entry.name === ".gitkeep" || entry.name === ".DS_Store" || entry.name === "Thumbs.db") {
      continue;
    }
    const srcPath = path.join(src, entry.name);
    const dstPath = path.join(dst, entry.name);
    if (entry.isDirectory()) {
      const sub = copyRecursive(srcPath, dstPath);
      fileCount += sub.fileCount;
      totalBytes += sub.totalBytes;
    } else {
      fs.copyFileSync(srcPath, dstPath);
      fileCount += 1;
      totalBytes += fs.statSync(dstPath).size;
    }
  }
  return { fileCount, totalBytes };
}

export function buildDist() {
  fs.rmSync(distDir, { recursive: true, force: true });
  fs.mkdirSync(distDir, { recursive: true });

  let fileCount = 0;
  let totalBytes = 0;

  for (const rel of RUNTIME_FILES) {
    const srcPath = path.join(rootDir, rel);
    const dstPath = path.join(distDir, rel);
    fs.copyFileSync(srcPath, dstPath);
    fileCount += 1;
    totalBytes += fs.statSync(dstPath).size;
  }

  for (const dir of RUNTIME_DIRS) {
    const res = copyRecursive(path.join(rootDir, dir), path.join(distDir, dir));
    fileCount += res.fileCount;
    totalBytes += res.totalBytes;
  }

  // Отключаем Jekyll на GitHub Pages
  fs.writeFileSync(path.join(distDir, ".nojekyll"), "");
  fileCount += 1;

  return { distDir, fileCount, totalBytes };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const { fileCount, totalBytes } = buildDist();
  const mb = (totalBytes / (1024 * 1024)).toFixed(2);
  console.log(`Built dist/: ${fileCount} files (${mb} MB)`);
}
