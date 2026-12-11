// Copies the static SPA build into `dist/mobile` for Capacitor.
// TanStack Start's SPA mode emits a client shell (`_shell.html` or `index.html`),
// depending on version/target, into one of a few possible output folders.
// Capacitor always expects `index.html`, so we detect the build folder and normalize it.
import { cp, rm, copyFile, access, readdir } from "node:fs/promises";
import { resolve } from "node:path";

const root = process.cwd();
const out = resolve(root, "dist/mobile");

const candidateDirs = [
  "dist/client",
  "dist/public",
  ".output/public",
  "dist",
];
const shellNames = ["index.html", "_shell.html", "__root.html"];

const exists = async (p) => {
  try {
    await access(p);
    return true;
  } catch {
    return false;
  }
};

let src = null;
let shell = null;

for (const dir of candidateDirs) {
  const abs = resolve(root, dir);
  if (!(await exists(abs))) continue;
  for (const name of shellNames) {
    if (await exists(resolve(abs, name))) {
      src = abs;
      shell = name;
      break;
    }
  }
  if (src) break;
}

if (!src) {
  console.error(
    [
      "Could not find a built web folder containing index.html / _shell.html.",
      "Looked in: " + candidateDirs.join(", "),
      "",
      "Run the full command instead of this script alone:",
      "  npm run build:mobile",
    ].join("\n"),
  );
  process.exit(1);
}

await rm(out, { recursive: true, force: true });
await cp(src, out, { recursive: true });

if (shell !== "index.html") {
  await copyFile(resolve(out, shell), resolve(out, "index.html"));
}

const files = await readdir(out);
console.log(`Mobile web assets ready in dist/mobile (from ${src})`);
console.log(`Entry: index.html (source: ${shell})`);
console.log(`Contents: ${files.join(", ")}`);

