import { execFileSync } from "node:child_process";
import { copyFileSync, lstatSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import process from "node:process";
import { parseArgs } from "node:util";

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: { "working-tree": { type: "boolean" } },
});
const name = positionals[0]?.trim().replace(/\s+/g, "-");
if (
  positionals.length !== 1 ||
  !name ||
  !/^[\p{L}\p{N}][\p{L}\p{M}\p{N}._-]*$/u.test(name) ||
  name.length > 100
) {
  console.error(
    "Start the project name with a letter or number and use up to 100 letters, numbers, dots, underscores or hyphens.",
  );
  process.exit(1);
}

const target = resolve("..", name);
// Keep the folder spelling while giving npm a lowercase, URL-safe package name.
const packageName = encodeURIComponent(name.toLowerCase())
  .replaceAll("%", "")
  .toLowerCase()
  .slice(0, 214);
const title = name
  .split(/[-._]+/)
  .filter(Boolean)
  .map((word) => word[0].toUpperCase() + word.slice(1))
  .join(" ");
const git = (...args) => execFileSync("git", args, { maxBuffer: 32 * 1024 * 1024 });
const commit = values["working-tree"]
  ? null
  : git("rev-parse", "--verify", "HEAD").toString().trim();
const listing = commit
  ? git("ls-tree", "-r", "--name-only", "-z", commit)
  : git("ls-files", "--cached", "--others", "--exclude-standard", "-z");
const files = listing.toString().split("\0").filter(Boolean);

// Always seed .env from the public example, even if local overrides were tracked.
const sources = files.filter((file) => {
  const base = file.split("/").at(-1);
  if (base.startsWith(".env") && base !== ".env.example") return false;
  return commit || lstatSync(file, { throwIfNoEntry: false })?.isFile();
});
if (mkdirSync(target, { recursive: true }) === undefined) {
  console.error("Project already exists at " + target);
  process.exit(1);
}
for (const file of sources) {
  const output = join(target, file);
  mkdirSync(dirname(output), { recursive: true });
  writeFileSync(output, commit ? git("show", commit + ":" + file) : readFileSync(file));
}

for (const filename of ["package.json", "package-lock.json"]) {
  const file = join(target, filename);
  const json = JSON.parse(readFileSync(file, "utf8"));
  json.name = packageName;
  if (json.packages) json.packages[""].name = packageName;
  writeFileSync(file, JSON.stringify(json, null, 2) + "\n");
}
const sourceName = readFileSync(join(target, ".env.example"), "utf8")
  .match(/^VITE_APP_NAME=(.+)$/m)?.[1]
  ?.trim();
if (!sourceName) throw new Error("Missing VITE_APP_NAME in .env.example");
for (const filename of ["src/base/Core/Config/index.ts", "index.html", ".env.example"]) {
  const file = join(target, filename);
  writeFileSync(file, readFileSync(file, "utf8").replaceAll(sourceName, title));
}
copyFileSync(join(target, ".env.example"), join(target, ".env"));
console.log("Created " + target + "\ncd ../" + name + "\nnpm ci\nnpm run dev");
