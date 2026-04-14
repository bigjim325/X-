const fs = require("fs");
const path = require("path");
const rootDir = process.cwd();
const standaloneDir = path.join(rootDir, ".next", "standalone");
const standaloneNextDir = path.join(standaloneDir, ".next");
const standaloneStaticDir = path.join(standaloneNextDir, "static");
const standalonePublicDir = path.join(standaloneDir, "public");
const sourceStaticDir = path.join(rootDir, ".next", "static");
const sourcePublicDir = path.join(rootDir, "public");
const serverPath = path.join(standaloneDir, "server.js");

function copyRecursive(sourcePath, destinationPath) {
  const stats = fs.statSync(sourcePath);

  if (stats.isDirectory()) {
    fs.mkdirSync(destinationPath, { recursive: true });

    for (const entry of fs.readdirSync(sourcePath)) {
      copyRecursive(
        path.join(sourcePath, entry),
        path.join(destinationPath, entry)
      );
    }

    return;
  }

  fs.mkdirSync(path.dirname(destinationPath), { recursive: true });
  fs.copyFileSync(sourcePath, destinationPath);
}

if (!fs.existsSync(serverPath)) {
  console.error("Standalone build was not found. Run `npm run build` first.");
  process.exit(1);
}

fs.mkdirSync(standaloneNextDir, { recursive: true });

if (fs.existsSync(sourceStaticDir)) {
  fs.rmSync(standaloneStaticDir, { recursive: true, force: true });
  copyRecursive(sourceStaticDir, standaloneStaticDir);
}

if (fs.existsSync(sourcePublicDir)) {
  fs.rmSync(standalonePublicDir, { recursive: true, force: true });
  copyRecursive(sourcePublicDir, standalonePublicDir);
}
