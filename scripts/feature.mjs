import { mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import process from "node:process";

const slug = process.argv[2];
if (
  !slug ||
  !/^[a-z][a-z0-9]*(-[a-z0-9]+)*$/.test(slug) ||
  ["home", "not-found", "src", "assets", "api"].includes(slug)
) {
  console.error("Choose a unique kebab-case feature name, e.g. npm run feature -- order-items");
  process.exit(1);
}

const words = slug.split("-").map((word) => word[0].toUpperCase() + word.slice(1));
const root = join("src/modules/features", slug);
const templates = join(import.meta.dirname, "templates");
const render = (value) =>
  value
    .replaceAll("__slug__", slug)
    .replaceAll("__Name__", words.join(""))
    .replaceAll("__Title__", words.join(" "));

mkdirSync(dirname(root), { recursive: true });
try {
  mkdirSync(root);
} catch (error) {
  if (error.code !== "EEXIST") throw error;
  console.error("Feature already exists at " + root);
  process.exit(1);
}
for (const entry of readdirSync(templates, { recursive: true })) {
  if (!entry.endsWith(".tpl")) continue;
  const file = join(root, render(entry.slice(0, -4)));
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, render(readFileSync(join(templates, entry), "utf8")), { flag: "wx" });
}
console.log(
  "Created " + root + ". Open /" + slug + " and configure data/api before loading records.",
);
