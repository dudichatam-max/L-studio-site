import type { Language } from "@/contexts/LanguageContext";
import pageContent from "@content/updates/page.json";
import itemsContent from "@content/updates/items.json";

export type UpdateStatus = "in_progress" | "upcoming" | "shipped";

export type UpdateItem = {
  id: string;
  status: UpdateStatus;
  title: string;
  summary: string;
  /** Ticker line. Falls back to `title` when missing. */
  ticker?: string;
  /** YouTube video id shown in a 9:16 frame (youtube-nocookie, lazy). */
  videoId?: string;
  /** Accessible title for the video frame, per language. */
  videoTitle?: string;
  /** Extra ticker lines for the same item, each linking to the item. */
  tickerMore?: string[];
  detail?: string;
  dateLabel?: string;
  /** Screenshots for the card, shown in order. */
  stills?: UpdateStill[];
  /** Optional site path. Shown only together with `cta`. */
  href?: string;
  /** Optional link label, in the same language as the card. */
  cta?: string;
  /** Optional poster carousel next to the video (same PlayCarousel as the homepage). */
  carousel?: UpdateCarousel;
  /** When true, `stills` render as a swipe carousel instead of a static grid. */
  imagesCarousel?: boolean;
  /** Optional badge text that overrides the shared status label on the card and ticker. */
  badge?: string;
  /** Optional 1024x500 (or similar) banner shown full-width at the top of the card, above the copy and any carousel. */
  banner?: string;
  /** Alt for `banner`. */
  bannerAlt?: string;
  /** Optional grouped bullets under the summary. Cards without it show only `summary`. */
  sections?: UpdateItemSection[];
};

export type UpdateStill = { image: string; alt?: string };

export type UpdateCarousel = {
  /** Accessible name of the carousel region. */
  label?: string;
  slides: Array<{ image: string; title?: string; text?: string; alt?: string }>;
};

export type UpdateItemSection = {
  title: string;
  bullets: string[];
};

export type UpdateScreenshot = {
  src: string;
  alt: string;
};

export function updateScreenshots(item: UpdateItem): UpdateScreenshot[] {
  return (item.stills ?? [])
    .filter((still) => still.image)
    .map((still) => ({ src: still.image, alt: still.alt || item.title }));
}

export type UpdatesCopy = {
  navLabel: string;
  pageTitle: string;
  pageKicker: string;
  pageIntro: string;
  tickerLabel: string;
  statusLabels: Record<UpdateStatus, string>;
  sections: Record<UpdateStatus, string>;
  items: UpdateItem[];
};

export const UPDATE_STATUSES: UpdateStatus[] = ["in_progress", "upcoming", "shipped"];

const bundled = (language: Language) => ({ ...pageContent[language], items: itemsContent[language].items }) as UpdatesCopy;
const fallback: Record<Language, UpdatesCopy> = { he: bundled("he"), en: bundled("en"), ru: bundled("ru"), ar: bundled("ar") };

/** Fallback nav labels. Editable copy lives in content.json under nav.updates. */
export const updatesNavLabel: Record<Language, string> = {
  he: fallback.he.navLabel,
  en: fallback.en.navLabel,
  ru: fallback.ru.navLabel,
  ar: fallback.ar.navLabel,
};

export function updatesFallback(language: Language): UpdatesCopy {
  return fallback[language] ?? fallback.en;
}

type UpdatesContentSlice = {
  nav?: { updates?: string };
  updates?: Partial<UpdatesCopy> | null;
};

export function updatesNavLabelFrom(language: Language, content?: UpdatesContentSlice | null): string {
  const fromNav = content?.nav?.updates;
  const fromBlock = content?.updates?.navLabel;
  if (typeof fromNav === "string" && fromNav) return fromNav;
  if (typeof fromBlock === "string" && fromBlock) return fromBlock;
  return updatesNavLabel[language];
}

export function mergeUpdates(language: Language, content?: Partial<UpdatesCopy> | null): UpdatesCopy {
  const base = updatesFallback(language);
  if (!content) return base;
  return {
    ...base,
    ...content,
    navLabel: content.navLabel || base.navLabel,
    statusLabels: { ...base.statusLabels, ...(content.statusLabels ?? {}) },
    sections: { ...base.sections, ...(content.sections ?? {}) },
    items: content.items?.length ? content.items : base.items,
  };
}

export function groupUpdates(copy: UpdatesCopy) {
  return UPDATE_STATUSES.map((status) => ({
    status,
    title: copy.sections?.[status] || copy.statusLabels?.[status] || status,
    items: (copy.items ?? []).filter((item) => item.status === status),
  })).filter((group) => group.items.length > 0);
}
