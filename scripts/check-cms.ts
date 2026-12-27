/**
 * Fails when the editor and the content disagree: a key the form does not declare would be
 * lost on save, and a required field that is empty would block saving.
 */
import { readFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { CONFIG_PATH, cmsConfigYaml } from "./cms-config";
import { CMS_LOCALES, COLLECTIONS, type Field } from "./cms-schema";
import { contentFiles, readContentFile } from "./content-files";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const problems: string[] = [];

/** Data the site still reads but the owner should not edit. */
const NOT_EDITABLE = new Set(["content/system/legacy.json"]);

const isEmpty = (value: unknown) =>
  value === undefined || value === null || value === "" || (Array.isArray(value) && value.length === 0);

function checkValue(field: Field, value: unknown, path: string) {
  if (isEmpty(value)) {
    if (field.required !== false) problems.push(`${path}: required field is empty`);
    return;
  }
  switch (field.widget) {
    case "boolean":
      if (typeof value !== "boolean") problems.push(`${path}: expected true/false`);
      break;
    case "object":
      if (typeof value !== "object" || Array.isArray(value)) problems.push(`${path}: expected a group`);
      else checkFields(field.fields ?? [], value as Record<string, unknown>, path);
      break;
    case "list": {
      if (!Array.isArray(value)) {
        problems.push(`${path}: expected a list`);
        break;
      }
      const { min, max } = field as { min?: number; max?: number };
      if (min !== undefined && value.length < min) problems.push(`${path}: fewer than ${min} items`);
      if (max !== undefined && value.length > max) problems.push(`${path}: more than ${max} items`);
      value.forEach((item, index) => {
        if (field.field) checkValue(field.field, item, `${path}.${index}`);
        else checkFields(field.fields ?? [], item as Record<string, unknown>, `${path}.${index}`);
      });
      break;
    }
    default:
      if (typeof value !== "string") problems.push(`${path}: expected text`);
      else if (field.widget === "select") {
        const options = field.options as { value: string }[];
        if (!options.some(option => option.value === value)) problems.push(`${path}: unknown option ${value}`);
      }
  }
}

function checkFields(fields: Field[], data: Record<string, unknown>, path: string) {
  const declared = new Set(fields.map(field => field.name));
  for (const key of Object.keys(data)) {
    if (!declared.has(key)) problems.push(`${path}.${key}: not declared in the editor`);
  }
  for (const field of fields) checkValue(field, data[field.name], `${path}.${field.name}`);
}

const editable = new Set<string>();
for (const collection of COLLECTIONS) {
  for (const entry of collection.files) {
    editable.add(entry.file);
    if (!existsSync(join(root, entry.file))) {
      problems.push(`${entry.file}: listed in the editor but missing`);
      continue;
    }
    const data = readContentFile(root, entry.file.replace(/^content\//, "")) as Record<string, unknown>;
    if (!entry.localized) {
      checkFields(entry.fields, data, entry.file);
      continue;
    }
    for (const key of Object.keys(data)) {
      if (!(CMS_LOCALES as readonly string[]).includes(key)) problems.push(`${entry.file}: unexpected language ${key}`);
    }
    for (const locale of CMS_LOCALES) {
      checkFields(entry.fields, (data[locale] ?? {}) as Record<string, unknown>, `${entry.file}:${locale}`);
    }
  }
}

for (const path of contentFiles(root).map(file => `content/${file}`)) {
  if (!editable.has(path) && !NOT_EDITABLE.has(path)) problems.push(`${path}: not editable in the CMS`);
}

if (!existsSync(CONFIG_PATH) || readFileSync(CONFIG_PATH, "utf8") !== cmsConfigYaml()) {
  problems.push("client/public/admin/config.yml is out of date, run `pnpm cms:config`");
}

if (problems.length) {
  console.error(problems.slice(0, 60).join("\n"));
  console.error(`cms check failed: ${problems.length} problem(s)`);
  process.exit(1);
}
console.log(`cms check passed (${editable.size} files, ${CMS_LOCALES.length} languages).`);
