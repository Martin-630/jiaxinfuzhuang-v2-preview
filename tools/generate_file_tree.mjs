import { readdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(dirname(fileURLToPath(import.meta.url)));

function walk(directory) {
  return readdirSync(directory)
    .filter((name) => ![".DS_Store", ".git"].includes(name))
    .flatMap((name) => {
      const path = join(directory, name);
      return statSync(path).isDirectory() ? walk(path) : [relative(root, path)];
    });
}

const manifestName = "PROJECT_STRUCTURE.txt";
const files = walk(root).filter((path) => path !== manifestName);
files.push(manifestName);
files.sort();
writeFileSync(join(root, manifestName), `${files.join("\n")}\n`);
console.log(`Wrote ${files.length} file paths to ${manifestName}`);
