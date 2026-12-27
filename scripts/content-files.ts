/**
 * Where each CMS-edited file under content/ lands in the assembled content.json.
 * Per-language files have the shape { he, en, ru, ar }.
 */
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

export const CONTENT_LANGUAGES = ["he", "en", "ru", "ar"] as const;

type Json = Record<string, any>;

/** Section key under languages.<lang>, or null for files the site imports directly. */
export const CONTENT_TARGETS: Record<string, string | null> = {
  "general/menu.json": "nav",
  "general/footer.json": "footer",
  "general/carousel-labels.json": "carousel",
  "general/badges.json": null,
  "general/seo.json": null,
  "general/settings.json": null,
  "home/banner.json": null,
  "home/filmstrip.json": null,
  "home/hero.json": "hero",
  "home/signal.json": "signalStrip",
  "home/vision.json": "vision",
  "home/meet.json": "meet",
  "home/story.json": "story",
  "home/features-intro.json": "featuresIntro",
  "home/tab-sound.json": null,
  "home/tab-mic.json": null,
  "home/tab-loop.json": null,
  "home/tab-pad.json": null,
  "home/tab-drum.json": null,
  "home/architecture.json": "underHood",
  "home/just-start.json": "justStart",
  "home/factory.json": "factoryPack",
  "home/exclusive.json": "exclusive",
  "home/faq.json": "faq",
  "home/final-cta.json": "finalCta",
  "home/launch.json": "launch",
  "guide/page.json": "guide",
  "updates/page.json": "updates",
  "updates/items.json": null,
  "updates/sound-guide.json": "soundGuide",
  "packs/factory64.json": "factory64",
  "packs/drums.json": "factoryDrums",
  "packs/exclusive.json": "exclusive",
  "packs/presets-page.json": null,
  "packs/presets-banks.json": null,
  "pages/pro.json": "pro",
  "pages/privacy.json": null,
  "pages/terms.json": null,
  "pages/not-found.json": null,
  "system/legacy.json": null,
};

export function guideTopicFiles(root: string) {
  return readdirSync(join(root, "content", "guide"))
    .filter(name => name.endsWith(".json") && name !== "page.json")
    .sort()
    .map(name => `guide/${name}`);
}

export const contentFiles = (root: string) => [...Object.keys(CONTENT_TARGETS), ...guideTopicFiles(root)];

export function readContentFile(root: string, file: string): Json {
  return JSON.parse(readFileSync(join(root, "content", file), "utf8")) as Json;
}

export function assembleContent(root: string): Json {
  const languages: Json = Object.fromEntries(CONTENT_LANGUAGES.map(language => [language, {}]));
  const merge = (language: string, key: string, value: Json) => {
    languages[language][key] = { ...languages[language][key], ...value };
  };

  for (const [file, key] of Object.entries(CONTENT_TARGETS)) {
    if (!key) continue;
    const data = readContentFile(root, file);
    for (const language of CONTENT_LANGUAGES) merge(language, key, data[language] ?? {});
  }

  const topics = guideTopicFiles(root).map(file => readContentFile(root, file));
  const items = readContentFile(root, "updates/items.json");
  const legacy = readContentFile(root, "system/legacy.json");

  for (const language of CONTENT_LANGUAGES) {
    merge(language, "guide", { groups: topics.map(topic => topic[language]).filter(Boolean) });
    merge(language, "updates", { items: items[language]?.items ?? [] });
    merge(language, "tester", legacy.tester?.[language] ?? {});
  }

  return { languages, earlyAccess: legacy.earlyAccess, commerce: legacy.commerce };
}
