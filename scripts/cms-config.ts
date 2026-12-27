/** Writes the Sveltia CMS configuration from scripts/cms-schema.ts. Run with `pnpm cms:config`. */
import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { stringify } from "yaml";
import { CMS_LOCALES, COLLECTIONS } from "./cms-schema";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
export const CONFIG_PATH = join(root, "client", "public", "admin", "config.yml");

const SITE = "https://l-studio.studio";

export function cmsConfig() {
  return {
    backend: {
      name: "github",
      repo: "dudichatam-max/L-studio-site",
      branch: "main",
      auth_methods: ["token"],
    },
    app_title: "ניהול האתר L Studio",
    site_url: SITE,
    display_url: SITE,
    logo: { src: "/assets/logo-160.png" },
    media_folder: "assets",
    public_folder: "/assets",
    media_libraries: {
      default: {
        config: {
          max_file_size: 25 * 1024 * 1024,
          slugify_filename: true,
          transformations: { raster_image: { format: "webp", quality: 85, width: 2048, height: 2048 } },
        },
      },
    },
    output: { omit_empty_optional_fields: true, json: { indent_style: "space", indent_size: 2 } },
    editor: { preview: false },
    i18n: { structure: "single_file", locales: [...CMS_LOCALES], default_locale: "he" },
    collections: COLLECTIONS.map(({ files, ...collection }) => ({
      ...collection,
      i18n: true,
      files: files.map(({ localized, preview, ...entry }) => ({
        ...entry,
        format: "json",
        ...(preview ? { preview_path: preview } : {}),
        ...(localized ? { i18n: true } : {}),
      })),
    })),
  };
}

export const cmsConfigYaml = () =>
  "# Generated from scripts/cms-schema.ts by `pnpm cms:config`. Do not edit by hand.\n" +
  stringify(cmsConfig(), { aliasDuplicateObjects: false, lineWidth: 0 });

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  writeFileSync(CONFIG_PATH, cmsConfigYaml());
  console.log(`cms: wrote ${CONFIG_PATH}`);
}
