import { mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import process from "node:process";
import { parseArgs } from "node:util";
import { format, resolveConfig } from "prettier";

const { positionals, values } = parseArgs({
  allowPositionals: true,
  options: { local: { type: "boolean" }, entity: { type: "string" } },
});
const [slug] = positionals;
const valid = (value) => typeof value === "string" && /^[a-z][a-z0-9]*(-[a-z0-9]+)*$/.test(value);
if (
  positionals.length !== 1 ||
  !valid(slug) ||
  (values.entity !== undefined && !valid(values.entity)) ||
  ["home", "not-found", "src", "assets", "api"].includes(slug) ||
  /-(add|show|edit)$/.test(slug)
) {
  console.error("Choose a unique kebab-case feature name, e.g. npm run feature -- order-items");
  process.exit(1);
}

const words = (name) => name.split("-").map((word) => word[0].toUpperCase() + word.slice(1));
const entity = values.entity ?? slug.replace(/([^s-])s$/, "$1");
const title = words(slug).join(" ");
const root = join("src/modules/features", slug);
const templates = join(import.meta.dirname, "templates");
const replacements = {
  __slug__: slug,
  __entity__: entity,
  __Name__: words(entity).join(""),
  __view__: slug.replace(/-([a-z0-9])/g, (_, letter) => letter.toUpperCase()),
  __Title__: title,
  __Heading__: slug === "example" ? '{{t("example")}}' : title,
  __localImport__: values.local
    ? 'import { localCrudClient } from "@base/Core/Testing/localCrudClient";'
    : "",
  __localConstructor__: values.local
    ? 'constructor(){super(localCrudClient("' + slug + '"));}'
    : "",
  __localNotice__: values.local ? '<p class="mt-2 text-sm text-muted">{{t("crud.local")}}</p>' : "",
};
const render = (value) => value.replace(/__[a-zA-Z]+__/g, (key) => replacements[key] ?? key);
const options = await resolveConfig(import.meta.filename);
const files = [];
for (const entry of readdirSync(templates, { recursive: true })) {
  if (!entry.endsWith(".tpl")) continue;
  const filepath = join(root, render(entry.slice(0, -4)));
  const source = render(readFileSync(join(templates, entry), "utf8"));
  files.push([filepath, await format(source, { ...options, filepath })]);
}

mkdirSync(dirname(root), { recursive: true });
try {
  mkdirSync(root);
} catch (error) {
  if (error.code !== "EEXIST") throw error;
  console.error("Feature already exists at " + root);
  process.exit(1);
}
for (const [file, source] of files) {
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, source, { flag: "wx" });
}
console.log(
  "Created " +
    root +
    ". Open /" +
    slug +
    (values.local
      ? " with browser storage."
      : " after configuring the REST endpoints in data/api."),
);
