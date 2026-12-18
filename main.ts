const { chmodSync, copyFileSync, mkdirSync } = require("node:fs");
const { join } = require("node:path");

// Write the 1024x1024 Sofa Fluff Denial image to /output/entry.png (mode 0644).
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true, mode: 0o755 });
const outPath = join(outDir, "entry.png");
copyFileSync(join(__dirname, "sofa.jpg"), outPath);
chmodSync(outPath, 0o644);
