import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, extname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const errors = [];

function walk(directory) {
  return readdirSync(directory).flatMap((name) => {
    const path = join(directory, name);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });
}

const files = walk(root).filter((path) => !path.includes(`${join(root, ".git")}/`));
const htmlFiles = files.filter((path) => extname(path) === ".html");

for (const path of htmlFiles) {
  const html = readFileSync(path, "utf8");
  const label = relative(root, path);
  for (const required of ["<title>", 'name="description"', 'rel="canonical"', 'application/ld+json']) {
    if (!html.includes(required)) errors.push(`${label}: missing ${required}`);
  }
  const references = [...html.matchAll(/(?:src|href)="([^"]+)"/g)].map((match) => match[1]);
  for (const reference of references) {
    if (/^(?:https?:|mailto:|tel:|#)/.test(reference)) continue;
    const clean = reference.split(/[?#]/)[0];
    if (!clean) continue;
    const target = clean.startsWith("/") ? resolve(root, `.${clean}`) : resolve(dirname(path), clean);
    if (!existsSync(target)) errors.push(`${label}: missing reference ${reference}`);
  }
  for (const match of html.matchAll(/<img\b[^>]*>/g)) {
    const image = match[0];
    const src = image.match(/src="([^"]+)"/)?.[1] || "";
    if (src && !src.endsWith(".webp")) errors.push(`${label}: non-WebP image ${src}`);
    if (src && !image.includes("loading=\"lazy\"") && !image.includes("fetchpriority=\"high\"")) errors.push(`${label}: image lacks lazy loading or high priority ${src}`);
  }
}

if (existsSync(join(root, ".git"))) errors.push("Preview project must not contain .git");
if (existsSync(join(root, "CNAME"))) errors.push("Preview project must not contain CNAME");
if (htmlFiles.length !== 26) errors.push(`Expected 26 HTML pages, found ${htmlFiles.length}`);

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}

console.log(`PASS: ${htmlFiles.length} HTML pages, local references, SEO tags, WebP images, lazy loading, and preview isolation.`);
