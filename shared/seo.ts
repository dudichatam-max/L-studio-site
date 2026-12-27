/**
 * Google-facing document metadata for the public site.
 * Visible page copy stays in the React pages. This module only builds
 * titles, descriptions, canonical URLs, hreflang, and JSON-LD.
 */

import seoContent from "../content/general/seo.json";
import settings from "../content/general/settings.json";

export const SITE_ORIGIN = "https://l-studio.studio";

export const LANGUAGES = ["en", "he", "ru", "ar"] as const;
export type Language = (typeof LANGUAGES)[number];

export type SeoPageId =
  | "home"
  | "privacy"
  | "terms"
  | "guide"
  | "buy"
  | "buy-success"
  | "factory-64"
  | "factory-drums"
  | "exclusive"
  | "exclusive-presets"
  | "updates"
  | "not-found";

type SeoCopy = {
  title: string;
  description: string;
  /** Social description when it already differs from the document description. */
  socialDescription?: string;
};

const OG_LOCALE: Record<Language, string> = {
  en: "en_US",
  he: "he_IL",
  ru: "ru_RU",
  ar: "ar_SA",
};

/** Public path that returns HTTP 200 on GitHub Pages (directory indexes use a trailing slash). */
const CANONICAL_PATH: Record<Exclude<SeoPageId, "not-found">, string> = {
  home: "/",
  privacy: "/privacy/",
  terms: "/terms/",
  guide: "/guide/",
  buy: "/buy/",
  "buy-success": "/buy/success/",
  "factory-64": "/factory-64/",
  "factory-drums": "/factory-64/drums/",
  exclusive: "/exclusive/",
  "exclusive-presets": "/exclusive-presets/",
  updates: "/updates/",
};

/** Titles and descriptions are edited in content/general/seo.json. */
const seoByLanguage: Record<Language, Record<SeoPageId, SeoCopy>> = seoContent;
const copyFor = (pageId: SeoPageId) =>
  Object.fromEntries(LANGUAGES.map(language => [language, seoByLanguage[language][pageId]])) as Record<Language, SeoCopy>;


export type SeoAlternate = { hreflang: string; href: string };

export type SeoDocument = {
  pageId: SeoPageId;
  language: Language;
  title: string;
  description: string;
  socialDescription: string;
  canonical: string;
  robots: string;
  htmlLang: Language;
  dir: "rtl" | "ltr";
  ogLocale: string;
  ogLocaleAlternates: string[];
  alternates: SeoAlternate[];
  jsonLd: SeoJsonLd;
};

type SeoJsonLd = {
  "@context": "https://schema.org";
  "@graph": [SeoWebSite, SeoMobileApplication];
};

type SeoWebSite = {
  "@type": "WebSite";
  "@id": string;
  name: "L Studio";
  url: string;
  inLanguage: Language;
  description: string;
};

type SeoMobileApplication = {
  "@type": "MobileApplication";
  "@id": string;
  name: "L Studio";
  operatingSystem: typeof APP_FACTS.operatingSystem;
  applicationCategory: "MultimediaApplication";
  softwareVersion: typeof APP_FACTS.softwareVersion;
  fileSize: typeof APP_FACTS.fileSize;
  url: string;
  inLanguage: Language;
  description: string;
  image: string;
  screenshot: string[];
  author: { "@type": "Person"; name: "David Chatam" };
};

/**
 * App facts for structured data, and the ONE Play-version constant for site badges.
 * Edited in content/general/settings.json (then update the matching sentences in
 * the page copy). Source: Google Play listing, version 1.21 (versionCode 25)
 * (previous: 1.19; 1.18, updated 2026-11-30; 1.17, updated 2026-11-24),
 * minSdk 24 = Android 7.0. Size: see the fileSize line below.
 * No price on the site or in JSON-LD (David, 2026-11-27): the price lives on Google Play only.
 */
export const APP_FACTS = {
  operatingSystem: settings.operatingSystem,
  softwareVersion: settings.appVersion,
  fileSize: settings.fileSize,
};

const APP_SCREENSHOTS = [
  "/assets/carousel/en/home-sound-w630.jpg",
  "/assets/carousel/en/home-sound-fx-w630.jpg",
  "/assets/carousel/en/home-mic-w630.jpg",
  "/assets/carousel/en/home-looper-w630.jpg",
  "/assets/carousel/en/home-pad-w630.jpg",
  "/assets/carousel/en/home-drums-w630.jpg",
  "/assets/carousel/en/home-samples-w630.jpg",
  "/assets/carousel/en/home-mix-mastering-w630.jpg",
];

export const SITEMAP_PAGES: Array<{
  id: Exclude<SeoPageId, "not-found" | "buy-success" | "buy">;
  changefreq: "weekly" | "monthly";
  priority: "1.0" | "0.8" | "0.7" | "0.6";
}> = [
  { id: "home", changefreq: "weekly", priority: "1.0" },
  { id: "privacy", changefreq: "monthly", priority: "0.6" },
  { id: "terms", changefreq: "monthly", priority: "0.6" },
  { id: "updates", changefreq: "weekly", priority: "0.7" },
  { id: "guide", changefreq: "monthly", priority: "0.7" },
  { id: "factory-64", changefreq: "monthly", priority: "0.8" },
  { id: "factory-drums", changefreq: "monthly", priority: "0.8" },
  { id: "exclusive", changefreq: "monthly", priority: "0.7" },
  { id: "exclusive-presets", changefreq: "monthly", priority: "0.7" },
];

export function isLanguage(
  value: string | null | undefined
): value is Language {
  return value === "en" || value === "he" || value === "ru" || value === "ar";
}

/** Path prefix for each language. English lives at the root. */
export function languagePrefix(language: Language): string {
  return language === "en" ? "" : `/${language}`;
}

/** Language from a /he/, /ru/ or /ar/ path prefix. English has no prefix. */
export function languageFromPath(pathname: string): Language | null {
  const match = /^\/(he|ru|ar)(?:\/|$)/.exec(normalizePathname(pathname, false));
  return match && isLanguage(match[1]) ? match[1] : null;
}

/** Drops a /he/, /ru/ or /ar/ prefix: "/he/guide/" becomes "/guide/". */
export function stripLanguagePrefix(pathname: string): string {
  const path = normalizePathname(pathname, false);
  const match = /^\/(he|ru|ar)(\/.*)?$/.exec(path);
  if (!match) return path;
  return match[2] || "/";
}

/** Same page in another language: localizedPath("/he/guide/", "ru") is "/ru/guide/". */
export function localizedPath(pathname: string, language: Language): string {
  const bare = stripLanguagePrefix(pathname);
  const prefix = languagePrefix(language);
  if (!prefix) return bare;
  return bare === "/" ? `${prefix}/` : `${prefix}${bare}`;
}

export function languageFromSearch(search: string): Language | null {
  const query = search.includes("?")
    ? search.slice(search.indexOf("?") + 1)
    : search.replace(/^\?/, "");
  const value = new URLSearchParams(query.split("#")[0]).get("lang");
  return isLanguage(value) ? value : null;
}

export function normalizePathname(pathname: string, stripLanguage = true): string {
  let path = pathname.split("?")[0]?.split("#")[0] || "/";
  if (path.startsWith("/L-studio-site")) {
    path = path.slice("/L-studio-site".length) || "/";
  }
  if (!path.startsWith("/")) path = `/${path}`;
  if (stripLanguage) {
    const match = /^\/(he|ru|ar)(\/.*)?$/.exec(path);
    if (match) path = match[2] || "/";
  }
  return path;
}

function knownPath(pathname: string): string {
  const path = normalizePathname(pathname);
  if (path.length > 1 && path.endsWith("/")) return path.slice(0, -1);
  return path;
}

export function pageIdFromPath(pathname: string): SeoPageId {
  switch (knownPath(pathname)) {
    case "":
    case "/":
      return "home";
    case "/privacy":
      return "privacy";
    case "/terms":
      return "terms";
    case "/guide":
      return "guide";
    case "/buy":
      return "buy";
    case "/buy/success":
      return "buy-success";
    case "/factory-64":
      return "factory-64";
    case "/factory-64/drums":
      return "factory-drums";
    case "/exclusive":
      return "exclusive";
    case "/exclusive-presets":
      return "exclusive-presets";
    case "/updates":
      return "updates";
    case "/404":
      return "not-found";
    default:
      return "not-found";
  }
}

function safeRequestPath(pathname: string): string {
  const path = normalizePathname(pathname);
  if (path === "/") return "/";
  if (path.includes("//")) return "/404";
  if (!/^\/(?:[A-Za-z0-9_\-.]+\/?)*$/.test(path)) return "/404";
  return path;
}

function canonicalBase(pageId: SeoPageId, requestedPath: string): string {
  if (pageId === "not-found") {
    const path = safeRequestPath(requestedPath);
    return `${SITE_ORIGIN}${path === "/" ? "/404" : path}`;
  }
  return `${SITE_ORIGIN}${CANONICAL_PATH[pageId]}`;
}

export function canonicalUrl(
  pageId: SeoPageId,
  language: Language,
  requestedPath = "/"
): string {
  const base = canonicalBase(pageId, requestedPath);
  const prefix = languagePrefix(language);
  if (!prefix) return base;
  return `${SITE_ORIGIN}${prefix}${base.slice(SITE_ORIGIN.length)}`;
}

function alternatesFor(
  pageId: SeoPageId,
  requestedPath: string
): SeoAlternate[] {
  const en = canonicalUrl(pageId, "en", requestedPath);
  return [
    { hreflang: "en", href: en },
    { hreflang: "he", href: canonicalUrl(pageId, "he", requestedPath) },
    { hreflang: "ru", href: canonicalUrl(pageId, "ru", requestedPath) },
    { hreflang: "ar", href: canonicalUrl(pageId, "ar", requestedPath) },
    { hreflang: "x-default", href: en },
  ];
}

function appDescription(language: Language): string {
  return seoByLanguage[language].home.description;
}

export function buildJsonLd(language: Language): SeoJsonLd {
  const description = appDescription(language);
  const home = canonicalUrl("home", language);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_ORIGIN}/#website`,
        name: "L Studio",
        url: home,
        inLanguage: language,
        description,
      },
      {
        "@type": "MobileApplication",
        "@id": `${SITE_ORIGIN}/#app`,
        name: "L Studio",
        operatingSystem: APP_FACTS.operatingSystem,
        applicationCategory: "MultimediaApplication",
        softwareVersion: APP_FACTS.softwareVersion,
        fileSize: APP_FACTS.fileSize,
        url: home,
        inLanguage: language,
        description,
        image: `${SITE_ORIGIN}/icon-512.png`,
        screenshot: APP_SCREENSHOTS.map(path => `${SITE_ORIGIN}${path}`),
        author: {
          "@type": "Person",
          name: "David Chatam",
        },
      },
    ],
  };
}

export function seoDocument(pathname: string, language: Language): SeoDocument {
  const pageId = pageIdFromPath(pathname);
  const copy = copyFor(pageId)[language];
  // /buy/ only says purchases are not available on the site: keep it out of search.
  const indexable =
    pageId !== "not-found" && pageId !== "buy-success" && pageId !== "buy";
  return {
    pageId,
    language,
    title: copy.title,
    description: copy.description,
    socialDescription: copy.socialDescription || copy.description,
    canonical: canonicalUrl(pageId, language, pathname),
    robots: indexable ? "index, follow" : "noindex, follow",
    htmlLang: language,
    dir: language === "he" || language === "ar" ? "rtl" : "ltr",
    ogLocale: OG_LOCALE[language],
    ogLocaleAlternates: LANGUAGES.filter(item => item !== language).map(
      item => OG_LOCALE[item]
    ),
    alternates: alternatesFor(pageId, pathname),
    jsonLd: buildJsonLd(language),
  };
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

export function renderSeoTags(doc: SeoDocument): string {
  const json = JSON.stringify(doc.jsonLd).replace(/</g, "\\u003c");
  const lines = [
    `<title>${escapeHtml(doc.title)}</title>`,
    `<meta name="description" content="${escapeHtml(doc.description)}" />`,
    `<meta name="robots" content="${doc.robots}" />`,
    `<link rel="canonical" href="${doc.canonical}" />`,
    ...doc.alternates.map(
      alt =>
        `<link rel="alternate" hreflang="${alt.hreflang}" href="${alt.href}" />`
    ),
    `<meta property="og:locale" content="${doc.ogLocale}" />`,
    ...doc.ogLocaleAlternates.map(
      locale => `<meta property="og:locale:alternate" content="${locale}" />`
    ),
    `<meta property="og:url" content="${doc.canonical}" />`,
    `<meta property="og:title" content="${escapeHtml(doc.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(doc.socialDescription)}" />`,
    `<meta name="twitter:title" content="${escapeHtml(doc.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(doc.socialDescription)}" />`,
    `<script type="application/ld+json" id="l-studio-jsonld">${json}</script>`,
  ];
  return lines.map(line => `    ${line}`).join("\n");
}

const SEO_BLOCK =
  /[ \t]*<!-- l-studio-seo:start -->[\s\S]*?<!-- l-studio-seo:end -->/;

export function applySeoToHtml(html: string, doc: SeoDocument): string {
  if (!SEO_BLOCK.test(html)) {
    throw new Error("index.html is missing l-studio-seo markers");
  }
  const block = `    <!-- l-studio-seo:start -->\n${renderSeoTags(doc)}\n    <!-- l-studio-seo:end -->`;
  const withBlock = html.replace(SEO_BLOCK, block);
  return withBlock.replace(
    /<html\s+lang="[^"]*"\s+dir="[^"]*"/,
    `<html lang="${doc.htmlLang}" dir="${doc.dir}"`
  );
}

export function renderSitemapXml(): string {
  const urls = SITEMAP_PAGES.flatMap(page =>
    LANGUAGES.map(language => ({ page, language }))
  ).map(({ page, language }) => {
    const doc = seoDocument(CANONICAL_PATH[page.id], language);
    const links = doc.alternates
      .map(
        alt =>
          `    <xhtml:link rel="alternate" hreflang="${alt.hreflang}" href="${alt.href}" />`
      )
      .join("\n");
    return [
      "  <url>",
      `    <loc>${doc.canonical}</loc>`,
      links,
      `    <changefreq>${page.changefreq}</changefreq>`,
      `    <priority>${page.priority}</priority>`,
      "  </url>",
    ].join("\n");
  }).join("\n");
  return [
    `<?xml version="1.0" encoding="UTF-8"?>`,
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">`,
    urls,
    `</urlset>`,
    ``,
  ].join("\n");
}

/** Keeps the address bar on the language path (/he/...) and drops a legacy ?lang=. */
export function syncLanguageUrl(language: Language): void {
  if (typeof window === "undefined") return;
  const url = new URL(window.location.href);
  url.searchParams.delete("lang");
  const legacyBase = url.pathname.startsWith("/L-studio-site") ? "/L-studio-site" : "";
  url.pathname = `${legacyBase}${localizedPath(url.pathname, language)}`;
  const next = `${url.pathname}${url.search}${url.hash}`;
  const current = `${window.location.pathname}${window.location.search}${window.location.hash}`;
  if (next !== current) {
    window.history.replaceState(window.history.state, "", next);
  }
}
