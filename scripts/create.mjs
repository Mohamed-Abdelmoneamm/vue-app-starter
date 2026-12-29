import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import process from "node:process";

const name = process.argv[2];
if (!name || !/^[a-z][a-z0-9]*(-[a-z0-9]+)*$/.test(name) || name.length > 100) {
  console.error("Use a lowercase project name, e.g. npm run create -- my-shop");
  process.exit(1);
}

const target = resolve("..", name);
const title = name
  .split("-")
  .map((word) => word[0].toUpperCase() + word.slice(1))
  .join(" ");
const git = (...args) => execFileSync("git", args, { maxBuffer: 32 * 1024 * 1024 });
const commit = git("rev-parse", "--verify", "HEAD").toString().trim();
const files = git("ls-tree", "-r", "--name-only", "-z", commit)
  .toString()
  .split("\0")
  .filter(Boolean);

// Export a committed snapshot. Never copy local overrides, dependencies or Git history.
if (mkdirSync(target, { recursive: true }) === undefined) {
  console.error("Project already exists at " + target);
  process.exit(1);
}
for (const file of files) {
  const output = join(target, file);
  mkdirSync(dirname(output), { recursive: true });
  writeFileSync(output, git("show", commit + ":" + file));
}

for (const filename of ["package.json", "package-lock.json"]) {
  const file = join(target, filename);
  const json = JSON.parse(readFileSync(file, "utf8"));
  json.name = name;
  if (json.packages) json.packages[""].name = name;
  writeFileSync(file, JSON.stringify(json, null, 2) + "\n");
}
for (const filename of ["src/base/Core/Config/index.ts", "index.html", ".env.example"]) {
  const file = join(target, filename);
  writeFileSync(file, readFileSync(file, "utf8").replaceAll("Vue Starter", title));
}
console.log("Created " + target + "\ncd ../" + name + "\nnpm ci\nnpm run dev");
