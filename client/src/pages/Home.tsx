import { useEffect, useState } from "react";
import { ArrowDownLeft, ArrowUpRight, AudioWaveform, ChevronRight, Disc3, Drum, Facebook, Menu, Mic2, Music2, PlayCircle, SlidersHorizontal, Sparkles, X, Instagram } from "lucide-react";
import { Link } from "wouter";
import SiteLogo from "@/components/SiteLogo";
import WaveScope from "@/components/WaveScope";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { useLanguage, type Language } from "@/contexts/LanguageContext";
import PlayCarousel from "@/components/PlayCarousel";
import type { PlayId } from "@/lib/carousel";
import { fetchSiteContent } from "@/lib/siteContent";
import { exclusiveNavLabel } from "@/lib/exclusiveNav";
import UpdatesTicker from "@/components/UpdatesTicker";
import { mergeUpdates, updatesNavLabel } from "@/lib/updatesCopy";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import YouTubeFacade from "@/components/YouTubeFacade";
import { APP_FACTS } from "@shared/seo";
import { isStructuredDrums, type FeatureBlock } from "@shared/prerender";
import { BidiText } from "@/components/BidiText";
import { DrumsCopy } from "@/components/DrumsCopy";
import PlayStoreBadge from "@/components/PlayStoreBadge";
import SoundGuide, { soundGuideDefaults, type SoundGuideCopy } from "@/components/SoundGuide";

const factoryHero = {
  webp800: `${import.meta.env.BASE_URL}assets/factory-pack-hero-v4-800.webp`,
  webp1254: `${import.meta.env.BASE_URL}assets/factory-pack-hero-v4-1254.webp`,
  jpg800: `${import.meta.env.BASE_URL}assets/factory-pack-hero-v4-800.jpg`,
};
const factoryBoxJpg = `${import.meta.env.BASE_URL}assets/factory-pack-box.jpg?v=108-packs`;
const factoryBoxWebp = `${import.meta.env.BASE_URL}assets/factory-pack-box.webp?v=108-packs`;
const factoryBoxWebp800 = `${import.meta.env.BASE_URL}assets/factory-pack-box-800.webp?v=108-packs`;
// Feature graphic (1024x500, the Google Play 1.17 header "00-header-1024x500.png", Drive "1.17 Smoked") from Google Play store assets (Drive, HE+EN). HE uses Hebrew; EN/RU/AR use English.
const FEATURE_GRAPHIC_VER = "fg-117";
function featureGraphicUrl(language: Language, width: 640 | 800 | 1024, ext: "jpg" | "webp") {
  return `${import.meta.env.BASE_URL}assets/feature-graphic-${language === "he" ? "he" : "en"}-${width}.${ext}?v=${FEATURE_GRAPHIC_VER}`;
}
// YouTube Short "L STUDIO FOR ANDROID" (David, 2026-10-23). Poster = the Short's YouTube cover (oardefault).
const DEMO_SHORT_ID = "H-IkJ1yFadA";
const demoPoster = {
  webp: `${import.meta.env.BASE_URL}assets/demo-short-poster.webp`,
  jpg: `${import.meta.env.BASE_URL}assets/demo-short-poster.jpg`,
};
const demoCopy = {
  he: { label: "סרטון", title: "L Studio לאנדרואיד" },
  en: { label: "Video", title: "L Studio for Android" },
  ru: { label: "Видео", title: "L Studio для Android" },
  ar: { label: "فيديو", title: "L Studio لأندرويد" },
} satisfies Record<Language, { label: string; title: string }>;
const featureGraphicAlt = {
  he: "L Studio, לאנשים אנלוגיים בעולם דיגיטלי. סינתיסייזר מיקרוטונאלי: עיצוב סאונד, אפקטים, לופר, פאד, תופים, הקלטה, מיקסר אנלוגי ומאסטרינג. שלושה מסכי טלפון: Sound, Pad וגם Drums. l-studio.studio",
  en: "L Studio, for analog people in a digital world. Microtonal synthesizer: sound design, effects, looper, drum pad, drums, recording, analog mixer and mastering. Three phone screens: Sound, Pad and Drums. l-studio.studio",
  ru: "L Studio, для аналоговых людей в цифровом мире. Микротональный синтезатор: дизайн звука, эффекты, лупер, драм пэд, ударные, запись, аналоговый микшер и мастеринг. Три экрана телефона: Sound, Pad и Drums. l-studio.studio",
  ar: "L Studio، للأشخاص التناظريين في عالم رقمي. مُركِّب صوت ميكروتوني: تصميم الصوت، المؤثرات، اللوبر، باد الطبول، الطبول، التسجيل، المكسر التناظري والماسترينغ. ثلاث شاشات هاتف: Sound وPad وDrums. l-studio.studio",
} satisfies Record<Language, string>;
const developerImage = {
  webp: `${import.meta.env.BASE_URL}assets/Developer-720.webp`,
  jpg: `${import.meta.env.BASE_URL}assets/Developer-720.jpg`,
};
// Hidden for now (David, 2026-10-09) until a new video with the new interface exists.
// To restore: set the flag back to true. Files, copy and styles are kept.
// SHOW_HERO_SHOT: hero app screenshot (assets/hero/app-looper-*).
// SHOW_MEET_VIDEO: the "Meet L-studio" section with the intro Short, the hero
// "Watch the short" button (hero.ctaPrimary) and the header button (nav.cta), all linking to #meet.
const SHOW_HERO_SHOT: boolean = false;
const SHOW_MEET_VIDEO: boolean = false;
const heroShot = {
  webp420: `${import.meta.env.BASE_URL}assets/hero/app-looper-420.webp`,
  webp720: `${import.meta.env.BASE_URL}assets/hero/app-looper-720.webp`,
  jpg720: `${import.meta.env.BASE_URL}assets/hero/app-looper-720.jpg`,
};
// Real 1.08 screenshot (LOOP tab), status bar and nav bar cropped off.
const heroShotAlt = {
  he: "מסך הלופר ב L Studio: עמודים 1 עד 8 עם צבעים, 4 ערוצים בעמוד, ומתחת הקלידים עם התדר של כל קליד.",
  en: "The L Studio looper: pages 1 to 8 with colors, 4 channels per page, and the keys below with each key's frequency.",
  ru: "Лупер в L Studio: страницы с 1 по 8 с цветами, 4 канала на странице, а внизу клавиши с частотой каждой клавиши.",
  ar: "اللوبر في L Studio: الصفحات من 1 إلى 8 بألوان، 4 قنوات في كل صفحة، وتحتها المفاتيح مع تردد كل مفتاح.",
} satisfies Record<Language, string>;
const meetPoster = {
  webp: `${import.meta.env.BASE_URL}assets/meet-short-poster.webp`,
  jpg: `${import.meta.env.BASE_URL}assets/meet-short-poster.jpg`,
};


// Small chrome-only labels that are not part of the editable site copy in content.json
// (menu open/close).
const chromeUi = {
  he: { close: "סגירת תפריט", open: "פתיחת תפריט" },
  en: { close: "Close menu", open: "Open menu" },
  ru: { close: "Закрыть меню", open: "Открыть меню" },
  ar: { close: "إغلاق القائمة", open: "فتح القائمة" },
} satisfies Record<Language, { close: string; open: string }>;

const developerAlt = {
  he: "דוד חתם, המפתח של L Studio",
  en: "David Chatam, the developer of L Studio",
  ru: "Давид Хатам, разработчик L Studio",
  ar: "دافيد حاتام، مطوّر L Studio",
} satisfies Record<Language, string>;

const instagramLabel = {
  he: "הצטרפו לקהילה באינסטגרם",
  en: "Join the community on Instagram",
  ru: "Присоединиться к сообществу в Instagram",
  ar: "انضم إلى المجتمع على Instagram",
} satisfies Record<Language, string>;

const facebookLabel = {
  he: "הצטרפו לקהילה בפייסבוק",
  en: "Join the community on Facebook",
  ru: "Присоединиться к сообществу в Facebook",
  ar: "انضم إلى المجتمع على Facebook",
} satisfies Record<Language, string>;

const flowLabels = {
  he: ["פותחים", "נוגעים", "מקשיבים", "יוצרים"],
  en: ["OPEN", "TOUCH", "LISTEN", "CREATE"],
  ru: ["ОТКРЫТЬ", "КОСНУТЬСЯ", "СЛУШАТЬ", "СОЗДАВАТЬ"],
  ar: ["افتح", "المس", "استمع", "أنشئ"],
} satisfies Record<Language, string[]>;

const featureData = {
  he: [
    { id: "sound", label: "SOUND", title: "תכנת את הקלידים בדרך שלך.", description: "8 קלידים, לכל אחד תדר בהרץ עד שתי ספרות אחרי הנקודה, שמונה סולמות מוכנים ו 8 משבצות לכוונונים משלכם. הגלים Sine, Square, Triangle, Saw וגם Noise מנגנים יחד, לכל גל עד ארבעה מתנדים, ויש 20 עולמות Sound FX בשרשרת של עד ארבעה, 64 פריסטים של Factory, 128 פריסטי Exclusive, ועוד משבצות Custom. לא צריך להבין הכול לפני שמתחילים.", icon: SlidersHorizontal, meta: "SOUND / KEYS" },
    { id: "mic", label: "MIC", title: "תכניס את הקול שלך פנימה.", description: "שישה ערוצי מיקרופון, עם Gain, HPF, Gate, Low, Pres וגם Comp שמעצבים את הטייק כבר בהקלטה, עד 30 דקות לטייק, וחלון מילים שנגלל בזמן שאתם שרים. המיקרופון נמצא בתוך האפליקציה, כך שלא צריך לעבור לאפליקציה אחרת כדי להמשיך ליצור.", icon: Mic2, meta: "MIC / RECORD" },
    { id: "loop", label: "LOOP", title: "יש רעיון? אל תיתן לו לברוח.", description: "לופר של אודיו אמיתי עם 32 ערוצים, בשמונה עמודים של ארבעה. מתחילים ממשהו קטן, מוסיפים עוד שכבה, ורואים לאן זה הולך. כל ערוץ נשמר כמו שהוא נשמע או כטייק הגולמי.", icon: Disc3, meta: "LOOP / LAYERS / WAV" },
    { id: "pad", label: "PAD", title: "לשחק עם הסאונד בזמן אמת.", description: "פד ההופעה שולט בסאונד בזמן הנגינה. על הסינתיסייזר הוא נותן Wah, אוקטבה, Chorus, Vibrato, Stutter, אקורד, חיתוך והקפאה, וגם SUB, WARM וגם VIBE. בתופים, בלופר ובמיקרופון שמסומנים בפד, התזוזה שולטת בימין ושמאל, בעוצמת LFO, בבס ובאפקט Stutter.", icon: SlidersHorizontal, meta: "PAD / PLAY LIVE" },
    { id: "drum", label: "DRUM", title: "התופים שלך. החוקים שלך.", description: "התופים עובדים על שמונה ערוצים ושישה עשר צעדים, עם עד 88 מקצבים בכל ערכה, ולכל ערוץ Pan וגם Pitch משלו. כפתור Random כותב מקצב חדש בכל הקשה, לפי אחד משישה עשר הסגנונות: Rock (Classic, Hard, Punk, Indie), Trance (Psytrance, Goa, Hi-Tech, Progressive), Rap (Boom Bap, Trap, Drill, Lo-fi) וגם Techno (Detroit, Minimal, Melodic, Hard Techno). כשהמתג Auto דולק, הסגנון קובע גם BPM, Swing, Ratchet וגם Humanize. לכל סגנון יש 33 סאמפלים בכל ערוץ, ועם Pro מקבלים גם 8 חבילות Factory ועוד 11 חבילות Exclusive, 152 ערכות בסך הכול, שמורות בטלפון.", icon: Drum, meta: "DRUM / BEATS / BPM" },
  ],
  en: [
    { id: "sound", label: "SOUND", title: "Program the keys your way.", description: "8 keys, each with its own frequency in Hz, editable to two decimals, eight ready scales and 8 slots for your own tunings. Sine, Square, Triangle, Saw and Noise play together, each with up to 4 oscillators, plus 20 Sound FX worlds in chains of up to four, 64 Factory presets, 128 Exclusive presets, and Custom slots. You don't need to understand it all before you start.", icon: SlidersHorizontal, meta: "SOUND / KEYS" },
    { id: "mic", label: "MIC", title: "Bring your voice in.", description: "Six mic channels. Gain, HPF, Gate, Low, Pres and Comp shape the take as it is recorded, up to 30 minutes, with a lyrics teleprompter that scrolls while you sing. The microphone lives inside the app, so you never have to switch apps to keep creating.", icon: Mic2, meta: "MIC / RECORD" },
    { id: "loop", label: "LOOP", title: "Got an idea? Don't let it get away.", description: "A 32-channel real-audio looper, in 8 pages of 4. Start with something small, add another layer, and see where it goes. Save any channel as you hear it, or as the raw take.", icon: Disc3, meta: "LOOP / LAYERS / WAV" },
    { id: "pad", label: "PAD", title: "Play with the sound in real time.", description: "The Performance Pad shapes the sound while you play. On the synth it gives Wah, octave, Chorus, Vibrato, Stutter, chord, chop and freeze, plus SUB, WARM and VIBE. On the drums, looper and mic you select, movement steers pan, LFO, bass and Stutter.", icon: SlidersHorizontal, meta: "PAD / PLAY LIVE" },
    { id: "drum", label: "DRUM", title: "Your drums. Your rules.", description: "Drums run on 8 channels and 16 steps, with up to 88 rhythms in every kit, and each channel has its own Pan and Pitch. The Random button writes a fresh rhythm on every tap, in one of 16 styles: Rock (Classic, Hard, Punk, Indie), Trance (Psytrance, Goa, Hi-Tech, Progressive), Rap (Boom Bap, Trap, Drill, Lo-fi) and Techno (Detroit, Minimal, Melodic, Hard Techno). With Auto on, the style also sets BPM, Swing, Ratchet and Humanize. Every style has 33 samples per channel, and Pro also includes 8 Factory drum packs and 11 Exclusive drum packs, 152 kits in all, stored on the phone.", icon: Drum, meta: "DRUM / BEATS / BPM" },
  ],
  ru: [
    { id: "sound", label: "SOUND", title: "Настрой клавиши по-своему.", description: "8 клавиш, у каждой своя частота в Гц до двух знаков после запятой, восемь готовых гамм и 8 ячеек для своих настроек. Sine, Square, Triangle, Saw и Noise звучат вместе, у каждой волны до 4 осцилляторов, плюс 20 миров Sound FX в цепочках до четырёх, 64 пресета Factory, 128 пресетов Exclusive и ячейки Custom. Не нужно понимать всё сразу.", icon: SlidersHorizontal, meta: "SOUND / KEYS" },
    { id: "mic", label: "MIC", title: "Впусти свой голос.", description: "Шесть каналов микрофона. Gain, HPF, Gate, Low, Pres и Comp формируют тейк уже при записи, до 30 минут, а телесуфлёр текста прокручивается, пока ты поёшь. Микрофон живёт внутри приложения, так что не нужно переключаться в другое приложение, чтобы продолжать творить.", icon: Mic2, meta: "MIC / RECORD" },
    { id: "loop", label: "LOOP", title: "Есть идея? Не дай ей уйти.", description: "32-канальный лупер реального аудио, 8 страниц по 4 канала. Начинаешь с малого, добавляешь ещё слой и смотришь, куда это приведёт. Любой канал можно сохранить так, как он звучит, или как исходный тейк.", icon: Disc3, meta: "LOOP / LAYERS / WAV" },
    { id: "pad", label: "PAD", title: "Играй со звуком в реальном времени.", description: "Performance Pad формирует звук во время игры. На синтезаторе он даёт Wah, октаву, Chorus, Vibrato, Stutter, аккорд, нарезку и заморозку, а также SUB, WARM и VIBE. На выбранных ударных, лупере и микрофоне движение управляет панорамой, LFO, басом и Stutter.", icon: SlidersHorizontal, meta: "PAD / PLAY LIVE" },
    { id: "drum", label: "DRUM", title: "Твои барабаны. Твои правила.", description: "Ударные работают на 8 каналах и 16 шагах, до 88 ритмов в каждом наборе, и у каждого канала свои Pan и Pitch. Кнопка Random пишет новый ритм при каждом нажатии, в одном из 16 стилей: Rock (Classic, Hard, Punk, Indie), Trance (Psytrance, Goa, Hi-Tech, Progressive), Rap (Boom Bap, Trap, Drill, Lo-fi) и Techno (Detroit, Minimal, Melodic, Hard Techno). Если включён Auto, стиль также задаёт BPM, Swing, Ratchet и Humanize. В каждом стиле по 33 семпла на канал, а в Pro также входят 8 паков Factory и 11 паков Exclusive, всего 152 набора, они хранятся в телефоне.", icon: Drum, meta: "DRUM / BEATS / BPM" },
  ],
  ar: [
    { id: "sound", label: "SOUND", title: "برمج المفاتيح بطريقتك.", description: "8 مفاتيح، لكل منها تردده بالهرتز حتى منزلتين عشريتين، وثمانية سلالم جاهزة و8 خانات لضبطك الخاص. Sine وSquare وTriangle وSaw وNoise تعزف معاً، ولكل موجة حتى 4 مذبذبات، إضافة إلى 20 عالماً في Sound FX بسلاسل حتى أربعة، و64 إعداداً من Factory و128 إعداداً من Exclusive وخانات Custom. لا تحتاج لفهم كل شيء قبل أن تبدأ.", icon: SlidersHorizontal, meta: "SOUND / KEYS" },
    { id: "mic", label: "MIC", title: "أدخل صوتك إلى الداخل.", description: "ست قنوات ميكروفون. Gain وHPF وGate وLow وPres وComp تشكّل المقطع أثناء التسجيل، حتى 30 دقيقة، مع نافذة كلمات تمرّ وأنت تغني. الميكروفون موجود داخل التطبيق، لذا لا تحتاج للانتقال إلى تطبيق آخر لمواصلة الإبداع.", icon: Mic2, meta: "MIC / RECORD" },
    { id: "loop", label: "LOOP", title: "لديك فكرة؟ لا تدعها تفلت.", description: "لوبر صوت حقيقي بـ32 قناة، في 8 صفحات من 4. تبدأ بشيء صغير، تضيف طبقة أخرى، وترى إلى أين يأخذك ذلك. احفظ أي قناة كما تُسمع، أو كالمقطع الخام.", icon: Disc3, meta: "LOOP / LAYERS / WAV" },
    { id: "pad", label: "PAD", title: "العب بالصوت في الوقت الفعلي.", description: "تشكّل Performance Pad الصوت أثناء العزف. على السنث تمنح Wah والأوكتاف وChorus وVibrato وStutter والكورد والتقطيع والتجميد، إضافة إلى SUB وWARM وVIBE. على الطبول واللوبر والميكروفون المحددة، تتحكم الحركة بالبان وLFO والباس وStutter.", icon: SlidersHorizontal, meta: "PAD / PLAY LIVE" },
    { id: "drum", label: "DRUM", title: "إيقاعاتك. قواعدك.", description: "تعمل الطبول على 8 قنوات و16 خطوة، مع حتى 88 إيقاعاً في كل مجموعة، ولكل قناة Pan وPitch خاصان. زر Random يكتب إيقاعاً جديداً مع كل ضغطة، في أحد 16 أسلوباً: Rock (Classic, Hard, Punk, Indie)، وTrance (Psytrance, Goa, Hi-Tech, Progressive)، وRap (Boom Bap, Trap, Drill, Lo-fi)، وTechno (Detroit, Minimal, Melodic, Hard Techno). عندما يكون Auto مشغّلاً، يضبط الأسلوب أيضاً BPM وSwing وRatchet وHumanize. لكل أسلوب 33 عيّنة لكل قناة، ويشمل Pro أيضاً 8 حزم Factory و11 حزمة Exclusive، أي 152 مجموعة إجمالاً، محفوظة على الهاتف.", icon: Drum, meta: "DRUM / BEATS / BPM" },
  ],
} satisfies Record<Language, Array<{ id: PlayId; label: string; title: string; description: string; icon: typeof SlidersHorizontal; meta: string }>>;

// Fallback copy, used only if content.json fails to load.
const navDefault = { features: "What's inside", architecture: "How it works", vision: "Vision", faq: "FAQ", guide: "User guide", privacy: "Privacy", terms: "Terms", pro: "Pro", cta: "Meet L-Studio", exclusive: "Exclusive", updates: "Updates" };
// Official Google Play badge, localized (David 2026-10-21: the one store link on the site).
const PLAY_HL: Record<Language, string> = { he: "iw", en: "en", ru: "ru", ar: "ar" };
const PLAY_ALT: Record<Language, string> = {
  he: "כעת ב Google Play",
  en: "Get it on Google Play",
  ru: "Скачать из Google Play",
  ar: "احصل عليه من Google Play",
};

const heroDefault = { kicker: `Android music app · Version ${APP_FACTS.softwareVersion}, on Google Play now`, title: "Make music on your phone.", body: "L Studio is a music-making app for your Android phone. Record loops, add drums, sing with the lyrics in front of you, and if you want to go beyond the usual notes, tune every key to its own frequency.", ctaPrimary: "Watch the short", ctaSecondary: "How it started", stat1: "160.5 MB", stat2: "Android 7.0+", stat3: "No ads" };
const launchDefaults: Record<Language, { headline: string; price: string; note: string }> = {
  he: {headline: "זמין עכשיו בחנות Google Play.", price: "L Studio Pro.", note: "זמין עכשיו בחנות Google Play. L Studio Pro."},
  en: {headline: "Available now on Google Play.", price: "L Studio Pro.", note: "Available now on Google Play. L Studio Pro."},
  ru: {headline: "Уже в Google Play.", price: "L Studio Pro.", note: "Уже в Google Play. L Studio Pro."},
  ar: {headline: "متاح الآن على Google Play.", price: "L Studio Pro.", note: "متاح الآن على Google Play. L Studio Pro."},
};
const signalDefault = { text: "From key to sound to loop to recording", note: "All inside L-Studio" };
const INTRO_SHORT_ID = "a2CGFDQkZ80";
const meetDefaults = {
  he: {
    kicker: "L-STUDIO / היכרות",
    title: "הכירו את L-studio",
    body: "פתחו את הסרטון הקצר והכירו את האפליקציה.",
    videoTitle: "היכרות עם L-studio",
  },
  en: {
    kicker: "L-STUDIO / INTRO",
    title: "Meet L-studio",
    body: "Open the short and meet the app.",
    videoTitle: "Meet L-studio intro",
  },
  ru: {
    kicker: "L-STUDIO / ЗНАКОМСТВО",
    title: "Знакомьтесь: L-studio",
    body: "Откройте короткое видео и познакомьтесь с приложением.",
    videoTitle: "Знакомство с L-studio",
  },
  ar: {
    kicker: "L-STUDIO / مقدمة",
    title: "تعرّف على L-studio",
    body: "افتحوا الفيديو القصير وتعرّفوا على التطبيق.",
    videoTitle: "تعرّف على L-studio",
  },
} satisfies Record<Language, { kicker: string; title: string; body: string; videoTitle: string }>;
const storyDefault = { kicker: "02 / THE EIGHTH NOTE", title: "It all started with a note that wasn't there.", body: ["I wanted to build a keyboard where I could set which frequency belongs to each key myself.", "From there it grew into recording, a looper, drums, a microphone and more."], closing: "What started as a search for the eighth note became L-Studio." };
const featuresIntroDefault = { kicker: "03 / PLAY WITH SOUND", title: "Just open it and play.", body: "You don't need to know music to start. Open it, touch it, change it, listen, and see what happens." };
const hoodDefault = { kicker: "04 / UNDER THE HOOD", title: "There's a lot going on behind the scenes.", body: "A local signal path for sound, performance and capture.", identity: "", features: [] as Array<{ id: string; title: string; body: string }>, closing: "The complexity lives in the engine. Not in the way you have to use it.", details: [] as Array<{ label: string; value: string }>, pipeline: ["KEYS", "SOUND", "FX", "WAV"], specsTitle: "Technical signal map", specsBody: "A practical view of what happens between touch and sound." };
const justStartDefault = { kicker: "05 / JUST START", title: "There's a lot to do. You don't need to know it all.", body: ["L-Studio was built differently. There's a lot here, but you can start without taking a course."], closing: "Start playing. The rest will come." };
const factoryDefault = { kicker: "L-STUDIO / FACTORY PACK", lede: "The sound is already waiting for you.", shortText: "8 preset pages. 8 drum kits. Ready to play.", description: "L Studio Pro comes with the full Factory Pack: 8 synth preset pages (64 voices), then 8 drum kits with 8 styles in each kit (64 styles in all, not 64 kits).", detailCta: "Explore Factory 64", drumsCta: "Drum kits", coverAlt: "L Studio Pro pack covers side by side: Factory 64 with 64 presets on 8 pages, Drum Kits with 8 kits and 8 styles, and Exclusive with 11 drum packs" };
const exclusivePresetsCta: Record<Language, string> = {
  he: "128 פריסטי Exclusive",
  en: "128 Exclusive presets",
  ru: "128 пресетов Exclusive",
  ar: "128 إعداد Exclusive",
};
const exclusiveFan = {
  jpg: `${import.meta.env.BASE_URL}assets/exclusive/exclusive-hero-homepage-fan.jpg`,
  webp: `${import.meta.env.BASE_URL}assets/exclusive/exclusive-hero-homepage-fan.webp`,
  webp960: `${import.meta.env.BASE_URL}assets/exclusive/exclusive-hero-homepage-fan-960.webp`,
};
const exclusiveDefaults: Record<Language, { navLabel: string; comingSoon: string; homeKicker: string; homeTitle: string; homeBody: string; homeCta: string; homeImageAlt: string }> = {
  he: { navLabel: "בלעדי", comingSoon: "כלול ב Pro", homeKicker: "L-STUDIO / EXCLUSIVE", homeTitle: "אחת עשרה חבילות מיוחדות. כלול ב Pro.", homeBody: "אחת עשרה חבילות תופים בלעדיות יושבות מחוץ לערכות Factory Drums. שמונה ערוצים ושמונה סגנונות בכל חבילה. מי שקונה Pro מקבל גם את חבילת Exclusive בלי עלות נוספת, ואין כפתור הורדה.", homeCta: "לעמוד הבלעדי", homeImageAlt: "מניפה של תשע כרזות לחבילות תופים בלעדיות של L Studio" },
  en: { navLabel: "Exclusive", comingSoon: "Included with Pro", homeKicker: "L-STUDIO / EXCLUSIVE", homeTitle: "Eleven special packs. Included with Pro.", homeBody: "Eleven Exclusive drum packs sit outside the Factory Drums set. Eight channels and eight styles in each pack. Whoever buys Pro also gets the Exclusive pack at no extra cost, and there is no download button.", homeCta: "See Exclusive", homeImageAlt: "Fan of nine L Studio Exclusive drum pack posters" },
  ru: { navLabel: "Эксклюзив", comingSoon: "Входит в Pro", homeKicker: "L-STUDIO / EXCLUSIVE", homeTitle: "Одиннадцать особых паков. Входит в Pro.", homeBody: "Одиннадцать эксклюзивных ударных паков стоят вне набора Factory Drums. Восемь каналов и восемь стилей в каждом паке. Кто покупает Pro, получает пак Exclusive без доплаты, и кнопки скачивания нет.", homeCta: "Смотреть эксклюзив", homeImageAlt: "Веер из девяти постеров эксклюзивных ударных паков L Studio" },
  ar: { navLabel: "حصري", comingSoon: "مع Pro", homeKicker: "L-STUDIO / EXCLUSIVE", homeTitle: "إحدى عشرة حزمة خاصة. مع Pro.", homeBody: "إحدى عشرة حزمة طبول حصرية خارج مجموعة Factory Drums. ثماني قنوات وثمانية أساليب في كل حزمة. من يشتري Pro يحصل أيضاً على حزمة Exclusive بلا تكلفة إضافية، ولا يوجد زر تنزيل.", homeCta: "شاهد الحصري", homeImageAlt: "مروحة من تسعة ملصقات لحزم طبول حصرية من L Studio" },
};
const visionDefault = { kicker: "01 / THE VISION", title: "I built the app I needed.", author: "David Chatam, L-Studio developer", body: ["I just love music and wanted to control sound in a way that felt natural to me."], mainLine: "It's for analog people in a digital world.", cards: [{ no: "01", title: "Just start", body: "Open the app and start creating." }, { no: "02", title: "Play with sound", body: "Touch the sound, change it, and discover things you didn't plan." }, { no: "03", title: "Take your music with you", body: "Creating shouldn't have to wait for a computer." }] };
const faqDefault = { kicker: "06 / FAQ", title: "Questions and answers", items: [] as Array<{ question: string; answer: string[] }> };
const finalCtaDefault = { kicker: "07 / YOUR SOUND", title: "Maybe it's time to find your sound.", body: "You can start from one sound, a beat, a loop, or a small idea." };
type TesterCopy = {
  kicker: string;
  title: string;
  body: string;
  status: string;
  spotsLabel: string;
  spotsStatus: string;
  imageAlt: string;
  freeAccess: string;
  localAudio: string;
};

const testerDefaults = {
  he: {
    kicker: "EARLY ACCESS",
    title: "ההרשמה לבודקים נסגרה.",
    body: "כל 44 המקומות נתפסו. תודה לכל מי שהצטרף לבדיקה ב Google Play. L Studio Pro זמין עכשיו בחנות Google Play.",
    status: "ההרשמה לבודקים נסגרה. כל 44 המקומות נתפסו.",
    spotsLabel: "נתפסו",
    spotsStatus: "ההרשמה נסגרה",
    imageAlt: "קופסת L Studio Factory Pack שחורה עם הכיתוב GET THE PACK והמילים Small instrument. A lot of sound.",
    freeAccess: "ההרשמה נסגרה",
    localAudio: "אודיו מקומי",
  },
  en: {
    kicker: "EARLY ACCESS",
    title: "Tester signup is closed.",
    body: "All 44 spots are taken. Thank you to everyone who joined the Google Play test. L Studio Pro is available now on Google Play.",
    status: "Tester signup is closed. All 44 spots are taken.",
    spotsLabel: "taken",
    spotsStatus: "Signup closed",
    imageAlt: "Black L Studio Factory Pack box with the words GET THE PACK and Small instrument. A lot of sound.",
    freeAccess: "SIGNUP CLOSED",
    localAudio: "LOCAL AUDIO",
  },
  ru: {
    kicker: "РАННИЙ ДОСТУП",
    title: "Запись в тестеры закрыта.",
    body: "Все 44 места заняты. Спасибо всем, кто присоединился к тесту в Google Play. L Studio Pro уже доступен в Google Play.",
    status: "Запись в тестеры закрыта. Все 44 места заняты.",
    spotsLabel: "занято",
    spotsStatus: "Запись закрыта",
    imageAlt: "Чёрная коробка L Studio Factory Pack с надписью GET THE PACK и словами Small instrument. A lot of sound.",
    freeAccess: "ЗАПИСЬ ЗАКРЫТА",
    localAudio: "ЛОКАЛЬНЫЙ ЗВУК",
  },
  ar: {
    kicker: "وصول مبكر",
    title: "التسجيل للمختبرين مغلق.",
    body: "جميع الأماكن الـ44 محجوزة. شكراً لكل من انضم إلى الاختبار على Google Play. L Studio Pro متاح الآن على Google Play.",
    status: "التسجيل للمختبرين مغلق. جميع الأماكن الـ44 محجوزة.",
    spotsLabel: "محجوزة",
    spotsStatus: "التسجيل مغلق",
    imageAlt: "صندوق L Studio Factory Pack أسود مع عبارة GET THE PACK والكلمات Small instrument. A lot of sound.",
    freeAccess: "التسجيل مغلق",
    localAudio: "صوت محلي",
  },
} satisfies Record<Language, TesterCopy>;
const footerDefault = { tagline: "It's for analog people in a digital world." };

const visionIcons = [Sparkles, Music2, ArrowDownLeft];


// Renders a headline as "lead words" + a line break + the last word in the accent color,
// matching the site's existing typographic style (see h1 em / h2 em in index.css).

function Headline({ text }: { text: string }) {
  const words = text.trim().split(" ").filter(Boolean);
  if (words.length < 2) return <em>{text}</em>;
  const lead = words.slice(0, -1).join(" ");
  const tail = words[words.length - 1];
  return (
    <>
      {lead}
      {" "}<em>{tail}</em>
    </>
  );
}

function FeatureLineList({
  lines,
  language,
  rtl,
}: {
  lines: { name: string; text: string }[];
  language: Language;
  rtl: boolean;
}) {
  return (
    <ul className="fx-lines">
      {lines.map(line => (
        <li key={line.name}>
          <b><BidiText text={line.name} language={language} rtl={rtl} /></b>
          {" "}
          <BidiText text={line.text} language={language} rtl={rtl} />
        </li>
      ))}
    </ul>
  );
}

function FeatureLines({
  feature,
  language,
  rtl,
}: {
  feature: FeatureBlock;
  language: Language;
  rtl: boolean;
}) {
  return (
    <>
      <p><BidiText text={feature.body} language={language} rtl={rtl} /></p>
      {feature.lines?.length ? <FeatureLineList lines={feature.lines} language={language} rtl={rtl} /> : null}
      {feature.soonLabel && feature.soonLines?.length ? (
        <>
          <p className="fx-soon"><BidiText text={feature.soonLabel} language={language} rtl={rtl} /></p>
          <FeatureLineList lines={feature.soonLines} language={language} rtl={rtl} />
        </>
      ) : null}
    </>
  );
}

export default function Home() {
  const { language, isRtl } = useLanguage();
  const [editableContent, setEditableContent] = useState<any>(null);
  useEffect(() => {
    fetchSiteContent()
      .then((response) => (response.ok ? response.json() : null))
      .then((data) => {
        setEditableContent(data);
      })
      .catch(() => undefined);
  }, []);

  const copy = editableContent?.languages?.[language] ?? {};
  const nav = copy.nav ?? navDefault;
  const hero = { ...heroDefault, ...(copy.hero ?? {}) };
  const launch = { ...launchDefaults[language], ...(copy.launch ?? {}) };
  const meet = { ...meetDefaults[language], ...(copy.meet ?? {}) };
  const signal = copy.signalStrip ?? signalDefault;
  const story = copy.story ?? storyDefault;
  const featuresIntro = copy.featuresIntro ?? featuresIntroDefault;
  const hood = copy.underHood ?? hoodDefault;
  const justStart = copy.justStart ?? justStartDefault;
  const factory = copy.factoryPack ?? factoryDefault;
  const exclusive = { ...exclusiveDefaults[language], ...(copy.exclusive ?? {}) };
  const updates = mergeUpdates(language, copy.updates);
  const vision = copy.vision ?? visionDefault;
  const faq = copy.faq ?? faqDefault;
  const finalCta = copy.finalCta ?? finalCtaDefault;
  const tester: TesterCopy = { ...testerDefaults[language], ...(copy.tester ?? {}) };
  const footer = copy.footer ?? footerDefault;
  const soundGuide: SoundGuideCopy = { ...soundGuideDefaults[language], ...(copy.soundGuide ?? {}) };
  const chrome = chromeUi[language];

  const features = featureData[language];
  const drumsFeature = (hood.features as FeatureBlock[] | undefined)?.find(item => item.id === "drums");
  const [mobileOpen, setMobileOpen] = useState(false);
  // First feature open so a real screenshot shows without a click.
  const [activeFeature, setActiveFeature] = useState("sound");
  const [demoOpen, setDemoOpen] = useState(false);
  const dir = isRtl ? "rtl" : "ltr";

  return (
    <div className="site-shell" dir={dir}>
      <div className="noise" aria-hidden="true" />
      <header className={`site-header${mobileOpen ? " site-header--open" : ""}`}>
        <div className="container header-inner">
          <SiteLogo />
          <nav className="desktop-nav" aria-label={nav.features}>
            <a href="#features">{nav.features}</a>
            <a href="#architecture">{nav.architecture}</a>
            <a href="#vision">{nav.vision}</a>
            <a href="#faq">{nav.faq}</a>
            <Link href="/guide">{nav.guide ?? "User guide"}</Link>
            <Link href="/privacy">{nav.privacy}</Link>
            <Link href="/terms">{nav.terms ?? "Terms"}</Link>
            <Link href="/updates">{nav.updates ?? updates.navLabel ?? updatesNavLabel[language]}</Link>
            <Link className="nav-exclusive" href="/exclusive">{nav.exclusive ?? exclusiveNavLabel[language]}</Link>
          </nav>
          <div className="header-actions">
            <LanguageSwitcher />
            {SHOW_MEET_VIDEO && <a className="button button--small button--light" href="#meet"><span>{nav.cta}</span><ArrowUpRight size={15} /></a>}
            <button className="menu-toggle" type="button" aria-label={mobileOpen ? chrome.close : chrome.open} onClick={() => setMobileOpen((value) => !value)}>{mobileOpen ? <X size={20} /> : <Menu size={20} />}</button>
          </div>
        </div>
        {mobileOpen && (
          <nav className="mobile-nav" aria-label={nav.features}>
            <LanguageSwitcher />
            {SHOW_MEET_VIDEO && <a href="#meet" onClick={() => setMobileOpen(false)}>{nav.cta}</a>}
            <a href="#features" onClick={() => setMobileOpen(false)}>{nav.features}</a>
            <a href="#architecture" onClick={() => setMobileOpen(false)}>{nav.architecture}</a>
            <a href="#vision" onClick={() => setMobileOpen(false)}>{nav.vision}</a>
            <a href="#faq" onClick={() => setMobileOpen(false)}>{nav.faq}</a>
            <Link href="/guide" onClick={() => setMobileOpen(false)}>{nav.guide ?? "User guide"}</Link>
            <Link href="/privacy" onClick={() => setMobileOpen(false)}>{nav.privacy}</Link>
            <Link href="/terms" onClick={() => setMobileOpen(false)}>{nav.terms ?? "Terms"}</Link>
            <Link href="/updates" onClick={() => setMobileOpen(false)}>{nav.updates ?? updates.navLabel ?? updatesNavLabel[language]}</Link>
            <Link className="nav-exclusive" href="/exclusive" onClick={() => setMobileOpen(false)}>{nav.exclusive ?? exclusiveNavLabel[language]}</Link>
          </nav>
        )}
      </header>


      <UpdatesTicker copy={updates} isRtl={isRtl} />

      {/* Feature graphic under the ticker (David, 2026-10-10). Image used as is. */}
      <div className="container feature-graphic-wrap">
      <figure className="feature-graphic">
        <picture>
          <source srcSet={`${featureGraphicUrl(language, 640, "webp")} 640w, ${featureGraphicUrl(language, 800, "webp")} 800w, ${featureGraphicUrl(language, 1024, "webp")} 1024w`} sizes="(max-width: 1024px) 100vw, 1024px" type="image/webp" />
          <img src={featureGraphicUrl(language, 1024, "jpg")} srcSet={`${featureGraphicUrl(language, 640, "jpg")} 640w, ${featureGraphicUrl(language, 1024, "jpg")} 1024w`} sizes="(max-width: 1024px) 100vw, 1024px" alt={featureGraphicAlt[language]} width={1024} height={500} loading="eager" decoding="async" />
        </picture>
      </figure>
      </div>
      {/* Demo video toggle (David, 2026-10-11): same tab style as the windows menu, starts closed. */}
      <div className="container demo-video-wrap" dir={dir}>
        <div className="interface-feature-list demo-video-list">
          <div className={`interface-feature-item ${demoOpen ? "is-active" : ""}`}>
            <button
              type="button"
              aria-expanded={demoOpen}
              aria-controls="demo-video-panel"
              className="interface-feature"
              onClick={() => setDemoOpen((open) => !open)}
            >
              <span className="feature-index">▶</span>
              <span className="feature-icon"><PlayCircle size={20} /></span>
              <span className="feature-label">{demoCopy[language].label}</span>
              <ChevronRight size={16} />
            </button>
            {demoOpen && (
              <div className="demo-video-panel" id="demo-video-panel">
                <div className="demo-video-frame">
                  <YouTubeFacade videoId={DEMO_SHORT_ID} title={demoCopy[language].title} poster={demoPoster} />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 1.19 Sound guide: the nine Sound windows, three carousels of three (David, 2026-12-07). */}
      <SoundGuide copy={soundGuide} language={language} isRtl={isRtl} />

      <main>
        {/* 1. The vision: first on the page (David, 2026-11-25) */}
        <section className="vision-section" id="vision" dir={dir}>
          <div className="container vision-grid">
            <div className="vision-copy">
              <div className="vision-portrait"><picture><source srcSet={developerImage.webp} type="image/webp" /><img src={developerImage.jpg} alt={developerAlt[language]} loading="eager" decoding="async" /></picture></div>
              <span className="kicker">{vision.kicker}</span>
              <h2><Headline text={vision.title} /></h2>
              <span className="vision-author">{vision.author}</span>
              {vision.body.map((paragraph: string, index: number) => <p key={index}>{paragraph}</p>)}
              <p className="lead-line">{vision.mainLine}</p>
              <div className="social-links">
                <a className="instagram-link" href="https://www.instagram.com/lstudio.app?stkn=MTJ2Ym1vdHBpMTA5Nw==" target="_blank" rel="noreferrer"><Instagram size={17} /> {instagramLabel[language]} <ArrowUpRight size={15} /></a>
                <a className="instagram-link" href="https://www.facebook.com/share/1C6rrsvgem/" target="_blank" rel="noreferrer"><Facebook size={17} /> {facebookLabel[language]} <ArrowUpRight size={15} /></a>
              </div>
            </div>
            <div className="vision-cards">
              {vision.cards.map((card: { no: string; title: string; body: string }, index: number) => {
                const Icon = visionIcons[index] ?? Sparkles;
                return (
                  <div className="vision-card" key={card.no}>
                    <span className="vision-card-no">{card.no}</span>
                    <Icon size={21} />
                    <h3>{card.title}</h3>
                    <p>{card.body}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>


        {/* 2. Hero: title "Make music on your phone", then the Google Play 1.17 slides 01-08, directly under the vision */}
        <section className={`hero container${SHOW_HERO_SHOT ? "" : " hero--solo"}`} aria-labelledby="hero-title">
          <div className="hero-copy">
            <h1 id="hero-title"><Headline text={hero.title} /></h1>
            {/* Google Play 1.17 store images 01-08 (Drive "1.17 Smoked"), FIG. 01-08 baked into each image. */}
            <PlayCarousel tab="home112" language={language} isRtl={isRtl} copy={copy.carousel} className="hero-store-carousel" />
            <div className="eyebrow"><span className="eyebrow-dot" /> {hero.kicker}</div>
            <div className="hero-offer hero-offer--static">
              <strong>{launch.headline}</strong>
              <span>{launch.price}</span>
              <a className="play-badge" href={`https://play.google.com/store/apps/details?id=com.microtonal.synth&hl=${PLAY_HL[language]}`} target="_blank" rel="noopener">
                <img src={`/assets/badges/google-play-${language}.png`} alt={PLAY_ALT[language]} width={202} height={60} decoding="async" />
              </a>
            </div>
            <p className="hero-lede">{hero.body}</p>
            <div className="hero-actions">
              {SHOW_MEET_VIDEO && <a className="button button--primary" href="#meet">{hero.ctaPrimary} <ArrowUpRight size={17} /></a>}
              <a className="text-link" href="#story">{hero.ctaSecondary} <ChevronRight size={16} /></a>
            </div>
            <div className="hero-proof">
              <span><b>{hero.stat1}</b></span>
              <span><b>{hero.stat2}</b></span>
              <span><b>{hero.stat3}</b></span>
            </div>
          </div>
          {SHOW_HERO_SHOT && <figure className="hero-shot">
            <picture>
              <source srcSet={`${heroShot.webp420} 420w, ${heroShot.webp720} 720w`} sizes="(max-width: 1000px) min(78vw, 340px), 360px" type="image/webp" />
              <img src={heroShot.jpg720} alt={heroShotAlt[language]} width={720} height={1478} fetchPriority="high" decoding="async" />
            </picture>
          </figure>}
        </section>

        {SHOW_MEET_VIDEO && <section className="meet-section container" id="meet" dir={dir} aria-labelledby="meet-title">
          <div className="meet-copy">
            <span className="kicker">{meet.kicker}</span>
            <h2 id="meet-title"><Headline text={meet.title} /></h2>
            <p>{meet.body}</p>
          </div>
          <div className="meet-short">
            <YouTubeFacade videoId={INTRO_SHORT_ID} title={meet.videoTitle} poster={meetPoster} />
          </div>
        </section>}

        {/* Signal strip: hero → story bridge */}
        <div className="signal-strip"><div className="container signal-inner"><b>{signal.text}</b><span className="strip-note">{signal.note}</span></div></div>

        {/* 2. The story of L-Studio */}
        <section className="story-section container" id="story" dir={dir}>
          <div className="editorial-copy">
            <span className="kicker">{story.kicker}</span>
            <h2><Headline text={story.title} /></h2>
            <div className="story-body">{story.body.map((paragraph: string, index: number) => <p key={index}>{paragraph}</p>)}</div>
            <p className="lead-line">{story.closing}</p>
          </div>
          <WaveScope />
        </section>

        {/* 3. Product capabilities: SOUND / MIC / LOOP / PAD / DRUM */}
        <section className="interface-section container" id="features">
          <div className="section-heading">
            <div><span className="kicker">{featuresIntro.kicker}</span><h2><Headline text={featuresIntro.title} /></h2></div>
            <p>{featuresIntro.body}</p>
          </div>
          <div className="interface-grid">
            <div className="interface-feature-list">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                const isActive = activeFeature === feature.id;
                return (
                  <div className={`interface-feature-item ${isActive ? "is-active" : ""}`} key={feature.id}>
                    <button
                      type="button"
                      aria-expanded={isActive}
                      aria-pressed={isActive}
                      aria-controls={`feature-panel-${feature.id}`}
                      className="interface-feature"
                      onClick={() => setActiveFeature((current) => current === feature.id ? "" : feature.id)}
                    >
                      <span className="feature-index">0{index + 1}</span>
                      <span className="feature-icon"><Icon size={20} /></span>
                      <span className="feature-label">{feature.label}</span>
                      <ChevronRight size={16} />
                    </button>
                    {isActive && (
                      <div className="interface-preview" id={`feature-panel-${feature.id}`}>
                        <PlayCarousel tab={feature.id as PlayId} language={language} isRtl={isRtl} copy={copy.carousel}>
                          {(caption) => (
                            <div className="preview-copy">
                              <span className="kicker">{feature.meta}</span>
                              <h3><BidiText text={feature.title} language={language} rtl={isRtl} /></h3>
                              {feature.id === "drum" && drumsFeature && isStructuredDrums(drumsFeature) ? (
                                <DrumsCopy feature={drumsFeature} language={language} rtl={isRtl} />
                              ) : (
                                <p><BidiText text={feature.description} language={language} rtl={isRtl} /></p>
                              )}
                              {caption?.title && (
                                <div className="play-caption" aria-live="polite">
                                  <h4><BidiText text={caption.title} language={language} rtl={isRtl} /></h4>
                                  {caption.text && <p><BidiText text={caption.text} language={language} rtl={isRtl} /></p>}
                                </div>
                              )}
                            </div>
                          )}
                        </PlayCarousel>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 4. How the engine works */}
        <section className="architecture-section" id="architecture" dir={dir}>
          <div className="container architecture-grid">
            <div className="architecture-copy">
              <div className="architecture-brand"><SiteLogo compact /></div>
              <span className="kicker">{hood.kicker}</span>
              <h2><Headline text={hood.title} /></h2>
              <p><BidiText text={hood.body} language={language} rtl={isRtl} /></p>
              {hood.identity ? <p className="architecture-identity"><BidiText text={hood.identity} language={language} rtl={isRtl} /></p> : null}
              <p className="lead-line">{hood.closing}</p>
              <div className="pipeline">{hood.pipeline.map((item: string, index: number) => <span key={item}>{index > 0 && <i>→</i>}{item}</span>)}</div>
              <div className="engine-specs">
                <div className="engine-specs-heading"><span>{hood.specsTitle}</span><small>{hood.specsBody}</small></div>
                <div className="engine-spec-grid">{hood.details.map((detail: { label: string; value: string }) => <div className="engine-spec" key={detail.label}><span>{detail.label}</span><p>{detail.value}</p></div>)}</div>
              </div>
            </div>
            <div className="architecture-art">
              <div className="orbit orbit-one" /><div className="orbit orbit-two" />
              <div className="architecture-core"><AudioWaveform size={42} /><span>REAL-TIME</span><b>{tester.localAudio}</b><small>ANDROID 7.0+</small></div>
            </div>
          </div>
          {Array.isArray(hood.features) && hood.features.length > 0 ? (
            <div className="container studio-features">
              {hood.features.map((feature: FeatureBlock) => (
                <article key={feature.id} id={`studio-${feature.id}`}>
                  <h3><BidiText text={feature.title} language={language} rtl={isRtl} /></h3>
                  {isStructuredDrums(feature) ? (
                    <DrumsCopy feature={feature} language={language} rtl={isRtl} />
                  ) : (
                    <FeatureLines feature={feature} language={language} rtl={isRtl} />
                  )}
                </article>
              ))}
            </div>
          ) : null}
        </section>

        {/* 5. Why it doesn't feel scary */}
        <section className="notscary-section container" id="just-start" dir={dir}>
          <div className="editorial-copy">
            <span className="kicker">{justStart.kicker}</span>
            <h2><Headline text={justStart.title} /></h2>
            <div className="story-body">{justStart.body.map((paragraph: string, index: number) => <p key={index}>{paragraph}</p>)}</div>
            <p className="lead-line">{justStart.closing}</p>
          </div>
          <div className="start-flow" aria-label={flowLabels[language].join(" → ")}>
            <div className="start-flow-line"><span className="start-flow-pulse" /></div>
            <div className="start-flow-steps">{flowLabels[language].map((label, index) => <span key={label}><i>0{index + 1}</i><b>{label}</b></span>)}</div>
          </div>
        </section>

        {/* 6. Factory Pack */}
        <section className="factory-pack-section container" id="factory-pack" dir={dir}>
          <div className="factory-pack-content">
            <span className="kicker">{factory.kicker}</span>
            <div className="factory-pack-cover">
              <picture>
                <source srcSet={`${factoryBoxWebp800} 800w, ${factoryBoxWebp} 1120w`} sizes="(max-width: 600px) calc(100vw - 40px), 560px" type="image/webp" />
                <img src={factoryBoxJpg} alt={factory.coverAlt ?? "L Studio Pro pack covers side by side: Factory 64 with 64 presets on 8 pages, Drum Kits with 8 kits and 8 styles, and Exclusive with 11 drum packs"} width={1120} height={740} loading="lazy" decoding="async" />
              </picture>
            </div>
            <p className="factory-pack-lede">{factory.lede}</p>
            <p>{factory.shortText}</p>
            <p>{factory.description}</p>
            <div className="factory-scales"><span>222</span><span>299</span><span>333</span><span>355</span><span>396</span><span>444</span><span>463</span><span>477 Hz</span></div>
            <div className="factory-pack-actions">
              <Link className="button button--primary" href="/factory-64">{factory.detailCta ?? "Explore Factory 64"} <ArrowUpRight size={17} /></Link>
              <Link className="button button--light" href="/factory-64/drums">{factory.drumsCta ?? "Drum kits"} <ArrowUpRight size={17} /></Link>
              <Link className="button button--light" href="/exclusive-presets">{exclusivePresetsCta[language]} <ArrowUpRight size={17} /></Link>
            </div>
          </div>
        </section>

        <section className="exclusive-home container" id="exclusive" dir={dir} aria-labelledby="exclusive-title">
          <div className="exclusive-home-head">
            <div className="exclusive-home-copy">
              <span className="kicker">{exclusive.homeKicker}</span>
              <h2 id="exclusive-title"><Headline text={exclusive.homeTitle} /></h2>
              <p>{exclusive.homeBody}</p>
            </div>
            <div className="exclusive-home-actions">
              <span className="exclusive-status" role="status">{exclusive.comingSoon}</span>
              <Link className="button button--primary" href="/exclusive">{exclusive.homeCta} <ArrowUpRight size={17} /></Link>
              <Link className="button button--light" href="/exclusive-presets">{exclusivePresetsCta[language]} <ArrowUpRight size={17} /></Link>
            </div>
          </div>
          <Link className="exclusive-home-fan" href="/exclusive">
            <picture>
              <source srcSet={`${exclusiveFan.webp960} 960w, ${exclusiveFan.webp} 1920w`} sizes="(max-width: 1240px) calc(100vw - 40px), 1200px" type="image/webp" />
              <img src={exclusiveFan.jpg} alt={exclusive.homeImageAlt ?? exclusiveDefaults[language].homeImageAlt} width={1920} height={1080} loading="lazy" decoding="async" />
            </picture>
          </Link>
        </section>

        {/* 7b. FAQ */}
        <section className="faq-section container" id="faq" dir={dir}>
          <div className="faq-heading">
            <span className="kicker">{faq.kicker}</span>
            <h2><Headline text={faq.title} /></h2>
          </div>
          <Accordion type="single" collapsible className="faq-accordion">
            {(faq.items ?? []).map((item: { question: string; answer: string[] }, index: number) => (
              <AccordionItem className="faq-item" value={`faq-${index}`} key={`faq-${index}`}>
                <AccordionTrigger className="faq-trigger">{item.question}</AccordionTrigger>
                <AccordionContent className="faq-answer">
                  {(item.answer ?? []).map((paragraph: string, pIndex: number) => (
                    <p key={pIndex}>{paragraph}</p>
                  ))}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>

        {/* 9. Final CTA */}
        <section className="final-cta container">
          <span className="kicker">{finalCta.kicker}</span>
          <h2><Headline text={finalCta.title} /></h2>
          <p>{finalCta.body}</p>
          <div className="teaser-video"><video controls playsInline preload="metadata" src={`${import.meta.env.BASE_URL}assets/teaser.mp4`} aria-label="L Studio Factory Pack teaser" /></div>
          <p className="launch-note"><strong>{launch.headline}</strong> <span>{launch.price}</span></p>
        </section>
      </main>

      {/* 10. Footer */}
      <footer className="site-footer">
        <div className="container footer-inner">
          <SiteLogo compact />
          <PlayStoreBadge language={language} className="footer-play-badge" />
          <div className="footer-links"><a href="#features">{nav.features}</a><a href="#vision">{nav.vision}</a><a href="#faq">{nav.faq}</a><Link href="/guide">{nav.guide ?? "User guide"}</Link><Link href="/updates">{nav.updates ?? updates.navLabel ?? updatesNavLabel[language]}</Link><Link className="nav-exclusive" href="/exclusive">{nav.exclusive ?? exclusiveNavLabel[language]}</Link><Link href="/privacy">{nav.privacy}</Link><Link href="/terms">{nav.terms ?? "Terms"}</Link></div>
          <span className="footer-tagline">{footer.tagline}</span>
          <span className="footer-copy">© 2026 L Studio</span>
        </div>
      </footer>
    </div>
  );
}
