/**
 * The editor form for every file under content/. `pnpm cms:config` turns it into
 * client/public/admin/config.yml, and `pnpm check:cms` verifies both against the content.
 */

export const CMS_LOCALES = ["he", "en", "ru", "ar"] as const;

export type Field = {
  name: string;
  label: string;
  widget: "string" | "text" | "image" | "file" | "boolean" | "select" | "hidden" | "list" | "object";
  i18n?: true | "duplicate" | "duplicate_if_empty";
  required?: boolean;
  fields?: Field[];
  field?: Field;
  [option: string]: unknown;
};

export type ContentFile = {
  name: string;
  label: string;
  file: string;
  localized: boolean;
  preview?: string;
  fields: Field[];
};

export type Collection = { name: string; label: string; icon: string; description?: string; files: ContentFile[] };

type Extra = Partial<Omit<Field, "name" | "label" | "widget">>;

const field = (name: string, label: string, widget: Field["widget"], extra: Extra = {}): Field =>
  ({ name, label, widget, ...extra }) as Field;

const str = (name: string, label: string, extra?: Extra) => field(name, label, "string", { i18n: true, ...extra });
const text = (name: string, label: string, extra?: Extra) => field(name, label, "text", { i18n: true, ...extra });
/** Shared by all languages until one of them picks its own value. */
const same = (name: string, label: string, extra?: Extra) => field(name, label, "string", { i18n: "duplicate_if_empty", ...extra });
const image = (name: string, label: string, extra?: Extra) =>
  field(name, label, "image", { i18n: "duplicate_if_empty", choose_url: false, ...extra });
const toggle = (name: string, label: string, extra?: Extra) =>
  field(name, label, "boolean", { i18n: "duplicate", required: false, ...extra });
const videoId = (name = "videoId", label = "מזהה סרטון YouTube", extra?: Extra) =>
  same(name, label, { hint: "רק הקוד שמופיע בקישור אחרי shorts/ או v=, למשל d6O47DD9LoQ", ...extra });
const id = (prefix = "") => field("id", "מזהה", "hidden", { i18n: "duplicate", default: `${prefix}{{uuid_short}}` });
const alt = (name = "alt", label = "תיאור התמונה (לנגישות)", extra?: Extra) => str(name, label, extra);
const optional = (item: Field): Field => ({ ...item, required: false });

/** A list of plain sentences or words. Each language keeps its own rows. */
const strings = (name: string, label: string, extra: Extra & { long?: boolean } = {}) => {
  const { long, ...rest } = extra;
  return field(name, label, "list", {
    i18n: true,
    collapsed: false,
    field: field("value", "טקסט", long ? "text" : "string", { i18n: true }),
    ...rest,
  });
};

/** A list of cards. Adding, removing and reordering happens in Hebrew and applies to every language. */
const cards = (name: string, label: string, fields: Field[], extra: Extra = {}) =>
  field(name, label, "list", {
    i18n: "duplicate",
    collapsed: true,
    minimize_collapsed: false,
    fields,
    ...extra,
  });

const group = (name: string, label: string, fields: Field[], extra: Extra = {}) =>
  field(name, label, "object", { i18n: true, collapsed: true, fields, ...extra });

const fixed = { allow_add: false, allow_remove: false, allow_duplicate: false, allow_reorder: false };

const file = (name: string, label: string, path: string, fields: Field[], preview?: string): ContentFile => ({
  name,
  label,
  file: `content/${path}.json`,
  localized: true,
  preview,
  fields,
});

/** A file without translations. */
const shared = (name: string, label: string, path: string, fields: Field[], preview?: string): ContentFile => ({
  ...file(name, label, path, fields.map(stripI18n), preview),
  localized: false,
});

function stripI18n(item: Field): Field {
  const { i18n: _i18n, ...rest } = item;
  return {
    ...rest,
    ...(item.fields ? { fields: item.fields.map(stripI18n) } : {}),
    ...(item.field ? { field: stripI18n(item.field) } : {}),
  } as Field;
}

const featureTab = (key: string, label: string) =>
  file(`tab-${key}`, label, `home/tab-${key}`, [
    str("label", "שם הלשונית"),
    str("title", "כותרת"),
    text("description", "תיאור"),
    str("meta", "שורת מידע"),
    cards(
      "slides",
      "צילומי מסך",
      [image("image", "תמונה"), str("title", "כותרת"), optional(text("text", "טקסט")), alt()],
      { summary: "{{title}}", thumbnail: "image", label_singular: "צילום מסך" },
    ),
  ], "/he/#features");

const home: Collection = {
  name: "home",
  label: "דף הבית",
  icon: "home",
  description: "כל האזורים בדף הבית, לפי סדר ההופעה באתר.",
  files: [
    file("banner", "באנר עליון וסרטון", "home/banner", [
      image("image", "תמונת הבאנר"),
      alt("imageAlt"),
      str("videoLabel", "כפתור הסרטון"),
      str("videoTitle", "כותרת הסרטון"),
      videoId(),
      image("videoPoster", "תמונת פתיחה לסרטון"),
    ], "/he/"),
    file("hero", "כותרת ראשית", "home/hero", [
      str("kicker", "שורה קטנה מעל הכותרת"),
      str("title", "כותרת"),
      text("body", "טקסט"),
      str("ctaPrimary", "כפתור ראשי"),
      str("ctaSecondary", "כפתור משני"),
      str("stat1", "נתון 1"),
      str("stat2", "נתון 2"),
      str("stat3", "נתון 3"),
      toggle("showShot", "להציג צילום מסך ליד הכותרת"),
      image("shotImage", "צילום המסך"),
      alt("shotAlt"),
    ], "/he/"),
    file("filmstrip", "רצועת תמונות העדכון", "home/filmstrip", [
      str("caption", "כיתוב"),
      same("href", "קישור בלחיצה", { hint: "למשל /updates#app-1-21" }),
      cards("slides", "תמונות", [image("image", "תמונה"), alt()], {
        summary: "{{alt}}",
        thumbnail: "image",
        label_singular: "תמונה",
      }),
    ], "/he/"),
    file("vision", "החזון והמפתח", "home/vision", [
      str("kicker", "שורה קטנה"),
      str("title", "כותרת"),
      str("author", "חתימה"),
      strings("body", "פסקאות", { long: true }),
      str("mainLine", "משפט מרכזי"),
      cards("cards", "כרטיסים", [str("no", "מספר"), str("title", "כותרת"), text("body", "טקסט")], {
        summary: "{{no}} {{title}}",
        label_singular: "כרטיס",
      }),
      image("portrait", "תמונת המפתח"),
      alt("portraitAlt"),
      str("instagramLabel", "כפתור אינסטגרם"),
      str("facebookLabel", "כפתור פייסבוק"),
    ], "/he/#vision"),
    file("meet", "סרטון היכרות", "home/meet", [
      toggle("show", "להציג את האזור"),
      str("kicker", "שורה קטנה"),
      str("title", "כותרת"),
      text("body", "טקסט"),
      str("videoTitle", "כותרת הסרטון"),
      videoId(),
      image("videoPoster", "תמונת פתיחה לסרטון"),
    ], "/he/#meet"),
    file("signal", "פס הסיגנל", "home/signal", [str("text", "טקסט"), str("note", "הערה")], "/he/"),
    file("story", "הסיפור", "home/story", [
      str("kicker", "שורה קטנה"),
      str("title", "כותרת"),
      strings("body", "פסקאות", { long: true }),
      str("closing", "משפט סיום"),
      image("image", "תמונה"),
      alt("imageAlt"),
      str("frequencyLabel", "כיתוב התדר"),
    ], "/he/#story"),
    file("features-intro", "פתיח אזור היכולות", "home/features-intro", [
      str("kicker", "שורה קטנה"),
      str("title", "כותרת"),
      text("body", "טקסט"),
    ], "/he/#features"),
    featureTab("sound", "לשונית SOUND"),
    featureTab("mic", "לשונית MIC"),
    featureTab("loop", "לשונית LOOP"),
    featureTab("pad", "לשונית PAD"),
    featureTab("drum", "לשונית DRUM"),
    file("architecture", "מתחת למכסה המנוע", "home/architecture", [
      str("kicker", "שורה קטנה"),
      str("title", "כותרת"),
      text("body", "טקסט"),
      text("closing", "משפט סיום"),
      cards("details", "שורות מפרט", [str("label", "שם"), text("value", "ערך")], {
        summary: "{{label}}",
        label_singular: "שורה",
      }),
      strings("pipeline", "שלבי זרימת הקול"),
      str("specsTitle", "כותרת המפרט"),
      text("specsBody", "טקסט המפרט"),
      text("identity", "משפט זהות"),
      cards(
        "features",
        "יכולות",
        [
          field("id", "מזהה", "hidden", { i18n: "duplicate" }),
          str("title", "שם"),
          text("body", "תיאור"),
          optional(cards("lines", "שורות פירוט", [str("name", "שם"), text("text", "תיאור")], { summary: "{{name}}" })),
          optional(text("lead", "פתיח")),
          optional(text("stylesLead", "פתיח לסגנונות")),
          optional(
            cards("styleGroups", "קבוצות סגנונות", [str("genre", "ז׳אנר"), strings("styles", "סגנונות")], {
              summary: "{{genre}}",
              min: 4,
              max: 4,
            }),
          ),
          optional(text("channels", "על הערוצים")),
          optional(str("channelsLead", "פתיח לערוצים")),
          optional(strings("channelNames", "שמות הערוצים", { min: 8, max: 8 })),
          optional(text("channelsNote", "הערה על הערוצים")),
          optional(text("packs", "על החבילות")),
        ],
        { summary: "{{title}}", ...fixed },
      ),
      str("coreTop", "מרכז השרטוט, שורה עליונה"),
      str("coreLabel", "מרכז השרטוט, שורה אמצעית"),
      str("coreBottom", "מרכז השרטוט, שורה תחתונה"),
    ], "/he/#architecture"),
    file("just-start", "פשוט להתחיל", "home/just-start", [
      str("kicker", "שורה קטנה"),
      str("title", "כותרת"),
      strings("body", "פסקאות", { long: true }),
      str("closing", "משפט סיום"),
      strings("flow", "שלבים"),
    ], "/he/#just-start"),
    file("factory", "Factory Pack", "home/factory", [
      str("kicker", "שורה קטנה"),
      str("lede", "כותרת"),
      str("shortText", "טקסט קצר"),
      text("description", "תיאור"),
      str("detailCta", "כפתור לפריסטים"),
      str("drumsCta", "כפתור לתופים"),
      str("presetsCta", "כפתור לפריסטים בלעדיים"),
      image("image", "תמונה"),
      alt("coverAlt"),
      strings("scales", "סולמות"),
    ], "/he/#factory-pack"),
    file("exclusive", "אזור Exclusive", "home/exclusive", [
      str("homeKicker", "שורה קטנה"),
      str("homeTitle", "כותרת"),
      text("homeBody", "טקסט"),
      str("homeCta", "כפתור"),
      str("presetsCta", "כפתור לפריסטים"),
      image("homeImage", "תמונה"),
      alt("homeImageAlt"),
    ], "/he/#exclusive"),
    file("faq", "שאלות ותשובות", "home/faq", [
      str("kicker", "שורה קטנה"),
      str("title", "כותרת"),
      cards("items", "שאלות", [str("question", "שאלה"), strings("answer", "פסקאות התשובה", { long: true })], {
        summary: "{{question}}",
        label_singular: "שאלה",
      }),
    ], "/he/#faq"),
    file("final-cta", "קריאה אחרונה לפעולה", "home/final-cta", [
      str("kicker", "שורה קטנה"),
      str("title", "כותרת"),
      text("body", "טקסט"),
      field("video", "סרטון (MP4)", "file", { i18n: "duplicate_if_empty", choose_url: false, accept: ".mp4,.webm" }),
      str("videoAlt", "תיאור הסרטון (לנגישות)"),
    ], "/he/"),
    file("launch", "שורת ההשקה", "home/launch", [str("headline", "כותרת"), str("price", "שם המוצר"), str("note", "הערה")], "/he/"),
  ],
};

const updates: Collection = {
  name: "updates",
  label: "עדכונים",
  icon: "campaign",
  description: "חדשות וגרסאות, וגם מדריך הצלילים שבעמוד העדכונים.",
  files: [
    file("items", "רשימת העדכונים", "updates/items", [
      cards(
        "items",
        "עדכונים",
        [
          id("upd-"),
          field("status", "מצב", "select", {
            i18n: "duplicate",
            default: "shipped",
            options: [
              { label: "מוכן", value: "shipped" },
              { label: "בעבודה", value: "in_progress" },
              { label: "בקרוב", value: "upcoming" },
            ],
          }),
          str("title", "כותרת"),
          str("ticker", "שורה לרצועה הרצה"),
          optional(strings("tickerMore", "שורות נוספות לרצועה")),
          optional(text("summary", "טקסט פתיחה")),
          optional(
            cards("sections", "חלקים", [str("title", "כותרת"), strings("bullets", "נקודות", { long: true })], {
              summary: "{{title}}",
              label_singular: "חלק",
            }),
          ),
          optional(
            cards("stills", "תמונות", [image("image", "תמונה"), optional(alt())], {
              summary: "{{alt}}",
              thumbnail: "image",
              label_singular: "תמונה",
            }),
          ),
          toggle("imagesCarousel", "להציג את התמונות כקרוסלה"),
          optional(image("banner", "באנר רחב")),
          optional(alt("bannerAlt", "תיאור הבאנר")),
          optional(videoId()),
          optional(str("videoTitle", "כותרת הסרטון")),
          optional(
            group(
              "carousel",
              "קרוסלה עם הסברים",
              [
                str("label", "שם הקרוסלה"),
                cards("slides", "שקופיות", [id(), image("image", "תמונה"), str("title", "כותרת"), text("text", "טקסט"), alt()], {
                  summary: "{{title}}",
                  thumbnail: "image",
                  label_singular: "שקופית",
                }),
              ],
              { required: false },
            ),
          ),
          optional(same("href", "קישור", { hint: "כתובת פנימית כמו /guide או קישור מלא" })),
          optional(str("cta", "טקסט כפתור הקישור")),
        ],
        { summary: "{{title}}", label_singular: "עדכון", add_to_top: true },
      ),
    ], "/he/updates"),
    file("page", "כותרות עמוד העדכונים", "updates/page", [
      str("navLabel", "שם בתפריט"),
      str("pageKicker", "שורה קטנה"),
      str("pageTitle", "כותרת"),
      text("pageIntro", "פתיח"),
      str("tickerLabel", "כיתוב הרצועה הרצה"),
      group("statusLabels", "שמות המצבים", [str("in_progress", "בעבודה"), str("upcoming", "בקרוב"), str("shipped", "מוכן")]),
      group("sections", "כותרות הקבוצות", [str("in_progress", "בעבודה"), str("upcoming", "בקרוב"), str("shipped", "מוכן")]),
    ], "/he/updates"),
    file("sound-guide", "מדריך הצלילים", "updates/sound-guide", [
      str("kicker", "שורה קטנה"),
      str("title", "כותרת"),
      text("body", "טקסט"),
      cards(
        "carousels",
        "קרוסלות",
        [
          str("title", "כותרת"),
          cards(
            "slides",
            "שקופיות",
            [id(), str("title", "כותרת"), text("text", "טקסט"), str("open", "כיתוב פתיחה"), alt(), image("image", "תמונה")],
            { summary: "{{title}}", thumbnail: "image", label_singular: "שקופית" },
          ),
        ],
        { summary: "{{title}}", label_singular: "קרוסלה" },
      ),
      str("openLabel", "כפתור פתיחה"),
      str("enlarge", "כפתור הגדלה"),
      str("close", "כפתור סגירה"),
      str("prev", "הקודם"),
      str("next", "הבא"),
    ], "/he/updates"),
  ],
};

const guideStep = () =>
  cards("steps", "צעדים", [text("text", "טקסט"), optional(image("img", "תמונה")), optional(alt())], {
    summary: "{{text}}",
    thumbnail: "img",
    label_singular: "צעד",
  });

const guideTopic = (slug: string, label: string) =>
  file(slug, label, `guide/${slug}`, [
    field("id", "מזהה", "hidden", { i18n: "duplicate", default: "{{uuid_short}}" }),
    str("title", "שם הנושא"),
    optional(
      cards("sections", "חלקים", [id(), str("title", "כותרת"), toggle("carousel", "להציג כקרוסלה"), guideStep()], {
        summary: "{{title}}",
        label_singular: "חלק",
      }),
    ),
    optional(guideStep()),
    strings("tipsBeginner", "טיפים למתחילים", { long: true }),
    text("tipAdvanced", "טיפ למתקדמים"),
  ], "/he/guide");

const guide: Collection = {
  name: "guide",
  label: "מדריך למשתמש",
  icon: "menu_book",
  files: [
    file("page", "כותרות המדריך", "guide/page", [
      str("eyebrow", "שורה קטנה"),
      str("title", "כותרת"),
      str("titleEm", "חלק מודגש בכותרת"),
      text("intro", "פתיח"),
      str("onThisPage", "כיתוב תוכן העניינים"),
      str("topicsLabel", "כיתוב נושאים"),
      str("levelsLabel", "כיתוב רמות"),
      str("screens", "כיתוב מסכים"),
      str("tipBeginner", "כיתוב טיפ למתחילים"),
      str("tipAdvanced", "כיתוב טיפ למתקדמים"),
      str("back", "חזרה"),
      str("home", "דף הבית"),
      str("features", "קישור יכולות"),
      str("architecture", "קישור איך זה עובד"),
      str("privacy", "קישור פרטיות"),
      str("terms", "קישור תנאים"),
    ], "/he/guide"),
    guideTopic("01-getting-started", "1. התחלה"),
    guideTopic("02-sound", "2. SOUND"),
    guideTopic("03-fx", "3. Sound FX"),
    guideTopic("04-pad", "4. PAD"),
    guideTopic("05-drum", "5. DRUM"),
    guideTopic("06-loop", "6. LOOP"),
    guideTopic("07-mic", "7. MIC"),
    guideTopic("08-mixer", "8. מיקסר"),
    guideTopic("09-mastering", "9. מאסטרינג"),
    guideTopic("10-settings-topic", "10. הגדרות"),
  ],
};

const demos = () =>
  optional(
    cards("demos", "סרטוני דמו", [same("style", "שם הסגנון (בדיוק כמו ברשימה)"), videoId()], {
      summary: "{{style}}",
      label_singular: "סרטון",
    }),
  );

const pageLinks = () => [
  str("back", "חזרה"),
  str("home", "דף הבית"),
  str("features", "קישור יכולות"),
  str("architecture", "קישור איך זה עובד"),
  str("guide", "קישור מדריך"),
  str("privacy", "קישור פרטיות"),
  str("terms", "קישור תנאים"),
];

const packs: Collection = {
  name: "packs",
  label: "חבילות ופריסטים",
  icon: "library_music",
  files: [
    file("factory64", "Factory 64", "packs/factory64", [
      str("eyebrow", "שורה קטנה"),
      str("title", "כותרת"),
      str("titleEm", "חלק מודגש בכותרת"),
      str("subtitle", "כותרת משנה"),
      strings("intro", "פסקאות פתיחה", { long: true }),
      str("includes", "שורת תכולה"),
      image("coverImage", "תמונת העטיפה"),
      alt("coverAlt"),
      cards(
        "pages",
        "עמודי פריסטים",
        [
          id(),
          str("name", "שם"),
          str("tagline", "תת כותרת"),
          text("body", "תיאור"),
          image("image", "תמונה"),
          cards("presets", "פריסטים", [str("name", "שם"), str("blurb", "תיאור")], { summary: "{{name}}" }),
        ],
        { summary: "{{name}}", thumbnail: "image", label_singular: "עמוד" },
      ),
      str("presetsHeading", "כותרת הפריסטים"),
      str("presetsButton", "כפתור לפריסטים"),
      str("pagesMeta", "כיתוב עמודים"),
      str("voicesMeta", "כיתוב קולות"),
      text("oneLineList", "רשימה בשורה אחת"),
      text("storeBlurb", "טקסט לחנות"),
      text("listenNote", "הערת האזנה"),
      str("synthsHeading", "כותרת הסינתים"),
      text("synthsIntro", "פתיח הסינתים"),
      str("launchNote", "הערת השקה"),
      str("navLabel", "שם בתפריט"),
      str("onThisPage", "כיתוב תוכן העניינים"),
      ...pageLinks(),
    ], "/he/factory-64"),
    file("drums", "ערכות תופים", "packs/drums", [
      str("eyebrow", "שורה קטנה"),
      str("title", "כותרת"),
      str("titleEm", "חלק מודגש בכותרת"),
      text("intro", "פתיח"),
      alt("imageAlt", "תיאור תמונות הערכות"),
      cards(
        "kits",
        "ערכות",
        [id(), str("name", "שם"), text("body", "תיאור"), str("tech", "שורה טכנית"), image("image", "תמונה"), strings("styles", "סגנונות"), demos()],
        { summary: "{{name}}", thumbnail: "image", label_singular: "ערכה" },
      ),
      str("stylesHeading", "כותרת הסגנונות"),
      str("demoLabel", "כפתור דמו"),
      str("closingTitle", "כותרת סיום"),
      text("closingBody", "טקסט סיום"),
      str("closingLine", "שורת סיום"),
      str("navLabel", "שם בתפריט"),
    ], "/he/factory-drums"),
    file("exclusive", "חבילות Exclusive", "packs/exclusive", [
      str("eyebrow", "שורה קטנה"),
      str("title", "כותרת"),
      str("titleEm", "חלק מודגש בכותרת"),
      text("intro", "פתיח"),
      str("comingSoon", "תגית זמינות"),
      str("presetsButton", "כפתור לפריסטים"),
      alt("imageAlt", "תיאור תמונות החבילות"),
      cards(
        "packs",
        "חבילות",
        [id(), str("name", "שם"), str("tagline", "תת כותרת"), str("meta", "שורת מידע"), image("image", "תמונה"), strings("styles", "סגנונות"), demos()],
        { summary: "{{name}}", thumbnail: "image", label_singular: "חבילה" },
      ),
      str("stylesHeading", "כותרת הסגנונות"),
      str("demoLabel", "כפתור דמו"),
      str("navLabel", "שם בתפריט"),
    ], "/he/exclusive"),
    file("presets-page", "עמוד הפריסטים הבלעדיים", "packs/presets-page", [
      str("eyebrow", "שורה קטנה"),
      str("title", "כותרת"),
      str("titleEm", "חלק מודגש בכותרת"),
      text("intro", "פתיח"),
      str("presetsHeading", "כותרת הפריסטים"),
      str("included", "תגית כלול"),
      alt("imageAlt", "תיאור התמונות"),
      str("navLabel", "שם בתפריט"),
      str("drumsLabel", "קישור לתופים"),
      str("onThisPage", "כיתוב תוכן העניינים"),
      ...pageLinks(),
    ], "/he/exclusive-presets"),
    shared("presets-banks", "בנקים של פריסטים (כל השפות)", "packs/presets-banks", [
      cards(
        "groups",
        "קבוצות",
        [
          id(),
          str("name", "שם"),
          cards("styles", "סגנונות", [id(), str("name", "שם"), strings("presets", "פריסטים"), image("image", "תמונה")], {
            summary: "{{name}}",
            thumbnail: "image",
            label_singular: "סגנון",
          }),
        ],
        { summary: "{{name}}", label_singular: "קבוצה" },
      ),
    ], "/he/exclusive-presets"),
  ],
};

const legalFields = (extra: Field[]) => [
  str("eyebrow", "שורה קטנה"),
  str("titleTop", "כותרת"),
  str("titleEm", "חלק מודגש בכותרת"),
  text("hero", "טקסט פתיחה"),
  str("date", "תאריך עדכון"),
  str("principle", "כותרת העיקרון"),
  text("principleBody", "טקסט העיקרון"),
  str("badgeTop", "תג עליון"),
  str("badgeBottom", "תג תחתון"),
  str("scopeKicker", "שורה קטנה להיקף"),
  str("scope", "שם ההיקף"),
  str("scopeTitle", "כותרת ההיקף"),
  text("scopeBody", "טקסט ההיקף"),
  str("page", "כיתוב עמוד"),
  strings("checks", "נקודות בדיקה"),
  ...extra,
  str("contactKicker", "שורה קטנה ליצירת קשר"),
  str("contact", "כותרת יצירת קשר"),
  text("contactBody", "טקסט יצירת קשר"),
  str("back", "חזרה"),
  str("home", "דף הבית"),
  str("features", "קישור יכולות"),
  str("architecture", "קישור איך זה עובד"),
  str("guide", "קישור מדריך"),
];

const pages: Collection = {
  name: "pages",
  label: "עמודים נוספים",
  icon: "description",
  files: [
    file("pro", "עמוד הרכישה", "pages/pro", [
      str("nav", "שם בתפריט"),
      str("kicker", "שורה קטנה"),
      str("titleLead", "כותרת"),
      str("titleEm", "חלק מודגש בכותרת"),
      text("lede", "פתיח"),
      text("body", "טקסט"),
      str("priceNote", "הערת מחיר"),
      strings("includes", "מה כלול"),
      text("checkoutNote", "הערה ליד התשלום"),
      str("loadingCheckout", "טוען תשלום"),
      str("checkoutUnavailable", "התשלום לא זמין"),
      str("payError", "שגיאת תשלום"),
      str("payCancelled", "התשלום בוטל"),
      str("successKicker", "הצלחה: שורה קטנה"),
      str("successTitleLead", "הצלחה: כותרת"),
      str("successTitleEm", "הצלחה: חלק מודגש"),
      str("missingTitleLead", "הזמנה חסרה: כותרת"),
      str("missingTitleEm", "הזמנה חסרה: חלק מודגש"),
      text("successBody", "הצלחה: טקסט"),
      str("downloadCta", "כפתור הורדה"),
      text("installNote", "הוראות התקנה"),
      text("emailSent", "מייל נשלח"),
      text("emailSkipped", "מייל לא נשלח"),
      text("emailFailed", "שליחת מייל נכשלה"),
      text("missingSession", "חסר מזהה רכישה"),
      str("supportLabel", "כיתוב תמיכה"),
      text("disclaimer", "הבהרה"),
      str("homeLink", "קישור לדף הבית"),
      str("orderLabel", "כיתוב מספר הזמנה"),
      ...pageLinks(),
    ], "/he/buy"),
    file("privacy", "מדיניות פרטיות", "pages/privacy", [
      ...legalFields([
        text("intro", "מבוא"),
        cards("sections", "סעיפים", [str("title", "כותרת"), text("body", "טקסט"), optional(text("callout", "הדגשה"))], {
          summary: "{{title}}",
          label_singular: "סעיף",
        }),
        str("privacyLabel", "כיתוב פרטיות"),
      ]),
      str("terms", "קישור תנאים"),
    ], "/he/privacy"),
    file("terms", "תנאי שימוש", "pages/terms", [
      ...legalFields([
        cards("sections", "סעיפים", [str("title", "כותרת"), text("body", "טקסט")], {
          summary: "{{title}}",
          label_singular: "סעיף",
        }),
        str("termsLabel", "כיתוב תנאים"),
      ]),
      str("privacy", "קישור פרטיות"),
    ], "/he/terms"),
    shared("not-found", "עמוד 404 (אנגלית)", "pages/not-found", [
      str("kicker", "שורה קטנה"),
      str("title", "כותרת"),
      str("titleEm", "חלק מודגש בכותרת"),
      str("cta", "כפתור"),
    ]),
  ],
};

const seoPage = (name: string, label: string) => group(name, label, [str("title", "כותרת"), text("description", "תיאור")]);

const general: Collection = {
  name: "general",
  label: "כללי והגדרות",
  icon: "settings",
  files: [
    shared("settings", "הגדרות האתר (כל השפות)", "general/settings", [
      image("logo", "לוגו"),
      str("logoTagline", "שורה מתחת ללוגו"),
      str("instagramUrl", "כתובת אינסטגרם"),
      str("facebookUrl", "כתובת פייסבוק"),
      str("supportEmail", "מייל תמיכה"),
      str("appVersion", "גרסת האפליקציה"),
      str("fileSize", "גודל הקובץ"),
      str("operatingSystem", "מערכת הפעלה"),
    ]),
    file("menu", "תפריט", "general/menu", [
      str("features", "יכולות"),
      str("architecture", "איך זה עובד"),
      str("vision", "החזון"),
      str("cta", "היכרות"),
      str("faq", "שאלות ותשובות"),
      str("guide", "מדריך"),
      str("updates", "עדכונים"),
      str("pro", "Pro"),
      str("exclusive", "Exclusive"),
      str("privacy", "פרטיות"),
      str("terms", "תנאי שימוש"),
    ]),
    file("footer", "תחתית האתר", "general/footer", [
      str("tagline", "סיסמה"),
      str("copyright", "זכויות יוצרים"),
      str("copyrightLong", "זכויות יוצרים (ארוך)"),
    ]),
    file("badges", "כפתור Google Play", "general/badges", [image("image", "תמונת הכפתור"), alt()]),
    file("carousel-labels", "כפתורי הקרוסלות", "general/carousel-labels", [
      str("poster", "כיתוב צילום מסך"),
      str("region", "שם האזור"),
      str("prev", "הקודם"),
      str("next", "הבא"),
      str("slide", "שקופית"),
    ]),
    file("seo", "כותרות לגוגל ולשיתוף", "general/seo", [
      seoPage("home", "דף הבית"),
      seoPage("updates", "עדכונים"),
      seoPage("guide", "מדריך"),
      seoPage("factory-64", "Factory 64"),
      seoPage("factory-drums", "ערכות תופים"),
      seoPage("exclusive", "Exclusive"),
      seoPage("exclusive-presets", "פריסטים בלעדיים"),
      seoPage("buy", "רכישה"),
      seoPage("buy-success", "אחרי רכישה"),
      seoPage("privacy", "פרטיות"),
      seoPage("terms", "תנאי שימוש"),
      seoPage("not-found", "404"),
    ]),
  ],
};

export const COLLECTIONS: Collection[] = [home, updates, guide, packs, pages, general];
