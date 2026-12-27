/**
 * Prepare GitHub Pages SPA deep-link fallbacks.
 * Writes dist/public/index.html, 404.html, and route folders so each public
 * path returns HTTP 200 with the right canonical, title, and hreflang.
 * Homepage, /guide and /updates (all languages) also get a hidden semantic
 * HTML snapshot in #root so section headings are present before JavaScript.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { injectPrerender, type SiteContent } from "../shared/prerender";
import { LANGUAGES, applySeoToHtml, localizedPath, pageIdFromPath, renderSitemapXml, seoDocument } from "../shared/seo";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const publicDir = join(root, "dist", "public");
const indexPath = join(publicDir, "index.html");
const siteContent = JSON.parse(readFileSync(join(root, "content.json"), "utf8")) as SiteContent;

if (!existsSync(indexPath)) {
  console.error(`Missing ${indexPath}. Run pnpm build first.`);
  process.exit(1);
}

const template = readFileSync(indexPath, "utf8");

const targets: Array<{ file: string; path: string }> = [
  { file: "index.html", path: "/" },
  { file: "404.html", path: "/404" },
  { file: "privacy/index.html", path: "/privacy/" },
  { file: "terms/index.html", path: "/terms/" },
  { file: "guide/index.html", path: "/guide/" },
  { file: "factory-64/index.html", path: "/factory-64/" },
  { file: "factory-64/drums/index.html", path: "/factory-64/drums/" },
  { file: "exclusive/index.html", path: "/exclusive/" },
  { file: "exclusive-presets/index.html", path: "/exclusive-presets/" },
  { file: "updates/index.html", path: "/updates/" },
  { file: "buy/index.html", path: "/buy/" },
  { file: "buy/success/index.html", path: "/buy/success/" },
];

function writePage(file: string, path: string, language: typeof LANGUAGES[number]) {
  const dest = join(publicDir, file);
  mkdirSync(dirname(dest), { recursive: true });
  const doc = seoDocument(path, language);
  let html = applySeoToHtml(template, doc);
  try {
    html = injectPrerender(html, pageIdFromPath(path), path, language, siteContent);
  } catch (error) {
    // A content edit must not block the deploy; the page still renders in the browser without the SEO snapshot.
    console.warn(`::warning::No prerender for ${file}: ${error instanceof Error ? error.message : error}`);
  }
  writeFileSync(dest, html);
  console.log(`Prepared ${dest}`);
}

// English at the root, then /he/, /ru/ and /ar/ copies with their own lang, dir,
// title, description, canonical and hreflang in the static HTML.
for (const language of LANGUAGES) {
  for (const target of targets) {
    if (language !== "en" && target.path === "/404") continue;
    const path = localizedPath(target.path, language);
    const file = language === "en" ? target.file : `${language}/${target.file}`;
    writePage(file, path, language);
  }
}

writeFileSync(join(publicDir, "sitemap.xml"), renderSitemapXml(), "utf8");
console.log(`Prepared ${join(publicDir, "sitemap.xml")}`);

writeFileSync(join(publicDir, "CNAME"), "l-studio.studio\n", "utf8");
console.log(`Prepared ${join(publicDir, "CNAME")}`);

console.log("GitHub Pages SPA fallbacks ready.");
