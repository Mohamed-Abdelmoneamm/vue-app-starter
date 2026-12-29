import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join, relative, sep } from "node:path";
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
  [
    "home",
    "not-found",
    "src",
    "assets",
    "api",
    "login",
    "design-system",
    "employees",
    "index",
    "auth",
    "portal",
    "start",
  ].includes(slug) ||
  /-(add|show|edit)$/.test(slug)
) {
  console.error("Choose a unique kebab-case feature name, e.g. npm run feature -- order-items");
  process.exit(1);
}

const words = (name) => name.split("-").map((word) => word[0].toUpperCase() + word.slice(1));
const entity = values.entity ?? slug.replace(/([^s-])s$/, "$1");
const title = words(slug).join(" ");
const root = join("src/modules/features", slug);
const views = join("src/views", slug);
const registry = "src/router/routes/features/index.ts";
const routeFile = join(dirname(registry), slug + ".ts");
const routeName = slug.replace(/-([a-z0-9])/g, (_, letter) => letter.toUpperCase());
for (const destination of [root, views, routeFile]) {
  if (existsSync(destination)) {
    console.error("Destination already exists at " + destination);
    process.exit(1);
  }
}
const index = readFileSync(registry, "utf8");
const symbol = routeName + "Routes";
if (
  index.includes("{ " + symbol + " }") ||
  index.includes("..." + symbol + ",") ||
  !index.includes("// Feature imports") ||
  !index.includes("// Feature routes")
) {
  console.error("Check the existing route names and feature markers in " + registry);
  process.exit(1);
}
const updatedIndex = index
  .replace(
    "// Feature imports",
    "import { " + symbol + ' } from "./' + slug + '";\n// Feature imports',
  )
  .replace("// Feature routes", "..." + symbol + ",\n  // Feature routes");
const templates = join(import.meta.dirname, "templates");
const replacements = {
  __slug__: slug,
  __routeName__: routeName,
  __entity__: entity,
  __Name__: words(entity).join(""),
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
  const filename = render(entry.slice(0, -4));
  const filepath =
    entry === "feature.routes.ts.tpl"
      ? routeFile
      : entry.startsWith("views" + sep)
        ? join(views, relative("views", filename))
        : join(root, filename);
  const source = render(readFileSync(join(templates, entry), "utf8"));
  files.push([filepath, await format(source, { ...options, filepath })]);
}

for (const destination of [root, views]) {
  mkdirSync(dirname(destination), { recursive: true });
  mkdirSync(destination);
}
for (const [file, source] of files) {
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, source, { flag: "wx" });
}
writeFileSync(registry, updatedIndex);
console.log(
  "Created " +
    root +
    " and " +
    views +
    ". Registered " +
    routeFile +
    ". Open /portal/" +
    slug +
    (values.local
      ? " with browser storage."
      : " after configuring the REST endpoints in data/api."),
);
