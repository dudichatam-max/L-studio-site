import { useEffect, useState } from "react";
import { ArrowDownLeft, ArrowUpRight, AudioWaveform, ChevronRight, Disc3, Drum, Facebook, Menu, Mic2, Music2, PlayCircle, SlidersHorizontal, Sparkles, X, Instagram } from "lucide-react";
import { Link } from "wouter";
import SiteLogo from "@/components/SiteLogo";
import WaveScope from "@/components/WaveScope";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { useLanguage, type Language } from "@/contexts/LanguageContext";
import PlayCarousel from "@/components/PlayCarousel";
import { assetUrl, picture } from "@/lib/images";
import banner from "@content/home/banner.json";
import heroContent from "@content/home/hero.json";
import visionContent from "@content/home/vision.json";
import meetContent from "@content/home/meet.json";
import storyContent from "@content/home/story.json";
import tabSound from "@content/home/tab-sound.json";
import tabMic from "@content/home/tab-mic.json";
import tabLoop from "@content/home/tab-loop.json";
import tabPad from "@content/home/tab-pad.json";
import tabDrum from "@content/home/tab-drum.json";
import justStartContent from "@content/home/just-start.json";
import factoryContent from "@content/home/factory.json";
import exclusiveHome from "@content/home/exclusive.json";
import finalCtaContent from "@content/home/final-cta.json";
import footerContent from "@content/general/footer.json";
import settings from "@content/general/settings.json";
import { fetchSiteContent } from "@/lib/siteContent";
import { exclusiveNavLabel } from "@/lib/exclusiveNav";
import UpdatesTicker from "@/components/UpdatesTicker";
import UpdatesFilmstrip from "@/components/UpdatesFilmstrip";
import { mergeUpdates, updatesNavLabel } from "@/lib/updatesCopy";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import YouTubeFacade from "@/components/YouTubeFacade";
import { APP_FACTS } from "@shared/seo";
import { isStructuredDrums, type FeatureBlock } from "@shared/prerender";
import { BidiText } from "@/components/BidiText";
import { DrumsCopy } from "@/components/DrumsCopy";
import PlayStoreBadge from "@/components/PlayStoreBadge";
// Small chrome-only labels that are not part of the editable site copy in content.json
// (menu open/close).
const chromeUi = {
  he: { close: "סגירת תפריט", open: "פתיחת תפריט" },
  en: { close: "Close menu", open: "Open menu" },
  ru: { close: "Закрыть меню", open: "Открыть меню" },
  ar: { close: "إغلاق القائمة", open: "فتح القائمة" },
} satisfies Record<Language, { close: string; open: string }>;

const featureTabs = [
  { id: "sound", icon: SlidersHorizontal, content: tabSound },
  { id: "mic", icon: Mic2, content: tabMic },
  { id: "loop", icon: Disc3, content: tabLoop },
  { id: "pad", icon: SlidersHorizontal, content: tabPad },
  { id: "drum", icon: Drum, content: tabDrum },
];

// Fallback copy, used only if content.json fails to load.
const navDefault = { features: "What's inside", architecture: "How it works", vision: "Vision", faq: "FAQ", guide: "User guide", privacy: "Privacy", terms: "Terms", pro: "Pro", cta: "Meet L-Studio", exclusive: "Exclusive", updates: "Updates" };

const heroDefault = { kicker: `Android music app · Version ${APP_FACTS.softwareVersion}, on Google Play now`, title: "Make music on your phone.", body: "L Studio is a music-making app for your Android phone. Record loops, add drums, sing with the lyrics in front of you, and if you want to go beyond the usual notes, tune every key to its own frequency.", ctaPrimary: "Watch the short", ctaSecondary: "How it started", stat1: "160.5 MB", stat2: "Android 7.0+", stat3: "No ads" };
const launchDefaults: Record<Language, { headline: string; price: string; note: string }> = {
  he: {headline: "זמין עכשיו בחנות Google Play.", price: "L Studio Pro.", note: "זמין עכשיו בחנות Google Play. L Studio Pro."},
  en: {headline: "Available now on Google Play.", price: "L Studio Pro.", note: "Available now on Google Play. L Studio Pro."},
  ru: {headline: "Уже в Google Play.", price: "L Studio Pro.", note: "Уже в Google Play. L Studio Pro."},
  ar: {headline: "متاح الآن على Google Play.", price: "L Studio Pro.", note: "متاح الآن على Google Play. L Studio Pro."},
};
const signalDefault = { text: "From key to sound to loop to recording", note: "All inside L-Studio" };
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
const exclusiveDefaults: Record<Language, { navLabel: string; comingSoon: string; homeKicker: string; homeTitle: string; homeBody: string; homeCta: string; homeImageAlt: string }> = {
  he: { navLabel: "בלעדי", comingSoon: "כלול ב Pro", homeKicker: "L-STUDIO / EXCLUSIVE", homeTitle: "אחת עשרה חבילות מיוחדות. כלול ב Pro.", homeBody: "אחת עשרה חבילות תופים בלעדיות יושבות מחוץ לערכות Factory Drums. שמונה ערוצים ושמונה סגנונות בכל חבילה. מי שקונה Pro מקבל גם את חבילת Exclusive בלי עלות נוספת, ואין כפתור הורדה.", homeCta: "לעמוד הבלעדי", homeImageAlt: "מניפה של תשע כרזות לחבילות תופים בלעדיות של L Studio" },
  en: { navLabel: "Exclusive", comingSoon: "Included with Pro", homeKicker: "L-STUDIO / EXCLUSIVE", homeTitle: "Eleven special packs. Included with Pro.", homeBody: "Eleven Exclusive drum packs sit outside the Factory Drums set. Eight channels and eight styles in each pack. Whoever buys Pro also gets the Exclusive pack at no extra cost, and there is no download button.", homeCta: "See Exclusive", homeImageAlt: "Fan of nine L Studio Exclusive drum pack posters" },
  ru: { navLabel: "Эксклюзив", comingSoon: "Входит в Pro", homeKicker: "L-STUDIO / EXCLUSIVE", homeTitle: "Одиннадцать особых паков. Входит в Pro.", homeBody: "Одиннадцать эксклюзивных ударных паков стоят вне набора Factory Drums. Восемь каналов и восемь стилей в каждом паке. Кто покупает Pro, получает пак Exclusive без доплаты, и кнопки скачивания нет.", homeCta: "Смотреть эксклюзив", homeImageAlt: "Веер из девяти постеров эксклюзивных ударных паков L Studio" },
  ar: { navLabel: "حصري", comingSoon: "مع Pro", homeKicker: "L-STUDIO / EXCLUSIVE", homeTitle: "إحدى عشرة حزمة خاصة. مع Pro.", homeBody: "إحدى عشرة حزمة طبول حصرية خارج مجموعة Factory Drums. ثماني قنوات وثمانية أساليب في كل حزمة. من يشتري Pro يحصل أيضاً على حزمة Exclusive بلا تكلفة إضافية، ولا يوجد زر تنزيل.", homeCta: "شاهد الحصري", homeImageAlt: "مروحة من تسعة ملصقات لحزم طبول حصرية من L Studio" },
};
const visionDefault = { kicker: "01 / THE VISION", title: "I built the app I needed.", author: "David Chatam, L-Studio developer", body: ["I just love music and wanted to control sound in a way that felt natural to me."], mainLine: "It's for analog people in a digital world.", cards: [{ no: "01", title: "Just start", body: "Open the app and start creating." }, { no: "02", title: "Play with sound", body: "Touch the sound, change it, and discover things you didn't plan." }, { no: "03", title: "Take your music with you", body: "Creating shouldn't have to wait for a computer." }] };
const faqDefault = { kicker: "06 / FAQ", title: "Questions and answers", items: [] as Array<{ question: string; answer: string[] }> };
const finalCtaDefault = { kicker: "07 / YOUR SOUND", title: "Maybe it's time to find your sound.", body: "You can start from one sound, a beat, a loop, or a small idea." };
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
  worlds = false,
}: {
  lines: { name: string; text: string }[];
  language: Language;
  rtl: boolean;
  worlds?: boolean;
}) {
  return (
    <ul className={worlds ? "fx-lines fx-lines--worlds" : "fx-lines"}>
      {lines.map(line => (
        <li key={line.name}>
          <b><BidiText text={line.name} language={language} rtl={rtl} /></b>
          {worlds ? null : " "}
          <span><BidiText text={line.text} language={language} rtl={rtl} /></span>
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
  const worlds = feature.id === "sound-fx";
  return (
    <>
      <p><BidiText text={feature.body} language={language} rtl={rtl} /></p>
      {feature.lines?.length ? <FeatureLineList lines={feature.lines} language={language} rtl={rtl} worlds={worlds} /> : null}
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
  const footer = copy.footer ?? footerDefault;
  const chrome = chromeUi[language];

  const features = featureTabs.map(({ id, icon, content }) => ({ id, icon, ...content[language] }));
  const graphic = banner[language];
  const graphicImage = picture(graphic.image);
  const demoPoster = picture(graphic.videoPoster);
  const shot = heroContent[language];
  const shotImage = picture(shot.shotImage);
  const founder = visionContent[language];
  const portrait = picture(founder.portrait);
  const intro = meetContent[language];
  const introPoster = picture(intro.videoPoster);
  const storyVisual = storyContent[language];
  const storyImage = picture(storyVisual.image);
  const flow = justStartContent[language].flow;
  const factoryArt = factoryContent[language];
  const factoryImage = picture(factoryArt.image);
  const exclusiveArt = exclusiveHome[language];
  const fanImage = picture(exclusiveArt.homeImage);
  const teaser = finalCtaContent[language];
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
            {intro.show && <a className="button button--small button--light" href="#meet"><span>{nav.cta}</span><ArrowUpRight size={15} /></a>}
            <button className="menu-toggle" type="button" aria-label={mobileOpen ? chrome.close : chrome.open} onClick={() => setMobileOpen((value) => !value)}>{mobileOpen ? <X size={20} /> : <Menu size={20} />}</button>
          </div>
        </div>
        {mobileOpen && (
          <nav className="mobile-nav" aria-label={nav.features}>
            <LanguageSwitcher />
            {intro.show && <a href="#meet" onClick={() => setMobileOpen(false)}>{nav.cta}</a>}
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
          <source srcSet={graphicImage.webpSet} sizes="(max-width: 1024px) 100vw, 1024px" type="image/webp" />
          <img src={graphicImage.src} srcSet={graphicImage.srcSet} sizes="(max-width: 1024px) 100vw, 1024px" alt={graphic.imageAlt} width={graphicImage.width} height={graphicImage.height} loading="eager" decoding="async" />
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
              <span className="feature-label">{graphic.videoLabel}</span>
              <ChevronRight size={16} />
            </button>
            {demoOpen && (
              <div className="demo-video-panel" id="demo-video-panel">
                <div className="demo-video-frame">
                  <YouTubeFacade videoId={graphic.videoId} title={graphic.videoTitle} poster={{ webp: demoPoster.webp ?? demoPoster.src, jpg: demoPoster.src }} />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <main>
        <section className="home-lead" aria-labelledby="hero-title">
          <div className="hero container hero--solo home-lead__head">
            <div className="hero-copy">
              <h1 id="hero-title"><Headline text={hero.title} /></h1>
            </div>
          </div>
          <UpdatesFilmstrip />
          <div className={`hero container${shot.showShot ? "" : " hero--solo"} home-lead__body`}>
            <div className="hero-copy">
              <PlayStoreBadge language={language} className="home-lead__badge" />
              <div className="eyebrow"><span className="eyebrow-dot" /> {hero.kicker}</div>
              <p className="hero-lede">{hero.body}</p>
              <div className="hero-actions">
                {intro.show && <a className="button button--primary" href="#meet">{hero.ctaPrimary} <ArrowUpRight size={17} /></a>}
                <a className="text-link" href="#story">{hero.ctaSecondary} <ChevronRight size={16} /></a>
              </div>
              <div className="hero-proof">
                <span><b>{hero.stat1}</b></span>
                <span><b>{hero.stat2}</b></span>
                <span><b>{hero.stat3}</b></span>
              </div>
            </div>
            {shot.showShot && <figure className="hero-shot">
              <picture>
                <source srcSet={shotImage.webpSet} sizes="(max-width: 1000px) min(78vw, 340px), 360px" type="image/webp" />
                <img src={shotImage.src} alt={shot.shotAlt} width={shotImage.width} height={shotImage.height} fetchPriority="high" decoding="async" />
              </picture>
            </figure>}
          </div>
        </section>

        <section className="vision-section" id="vision" dir={dir}>
          <div className="container vision-grid">
            <div className="vision-copy">
              <div className="vision-portrait"><picture><source srcSet={portrait.webp} type="image/webp" /><img src={portrait.src} alt={founder.portraitAlt} loading="eager" decoding="async" /></picture></div>
              <span className="kicker">{vision.kicker}</span>
              <h2><Headline text={vision.title} /></h2>
              <span className="vision-author">{vision.author}</span>
              {vision.body.map((paragraph: string, index: number) => <p key={index}>{paragraph}</p>)}
              <p className="lead-line">{vision.mainLine}</p>
              <div className="social-links">
                <a className="instagram-link" href={settings.instagramUrl} target="_blank" rel="noreferrer"><Instagram size={17} /> {founder.instagramLabel} <ArrowUpRight size={15} /></a>
                <a className="instagram-link" href={settings.facebookUrl} target="_blank" rel="noreferrer"><Facebook size={17} /> {founder.facebookLabel} <ArrowUpRight size={15} /></a>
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


        {intro.show && <section className="meet-section container" id="meet" dir={dir} aria-labelledby="meet-title">
          <div className="meet-copy">
            <span className="kicker">{meet.kicker}</span>
            <h2 id="meet-title"><Headline text={meet.title} /></h2>
            <p>{meet.body}</p>
          </div>
          <div className="meet-short">
            <YouTubeFacade videoId={intro.videoId} title={meet.videoTitle} poster={{ webp: introPoster.webp ?? introPoster.src, jpg: introPoster.src }} />
          </div>
        </section>}

        {/* Signal strip: hero → story bridge */}
        <div className="signal-strip"><div className="container signal-inner"><b>{signal.text}</b><span className="strip-note">{signal.note}</span></div></div>

        {/* 2. The story of L-Studio */}
        <section className="story-section container" id="story" dir={dir}>
          <div className="editorial-copy">
            <span className="kicker">{story.kicker}</span>
            <figure className="story-visual">
              <picture>
                <source srcSet={storyImage.webp} type="image/webp" />
                <img src={storyImage.src} alt={storyVisual.imageAlt} width={storyImage.width} height={storyImage.height} loading="lazy" decoding="async" />
              </picture>
            </figure>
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
                        <PlayCarousel slides={feature.slides} language={language} isRtl={isRtl} copy={copy.carousel}>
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
              <div className="architecture-core"><AudioWaveform size={42} /><span>{hood.coreTop ?? "REAL-TIME"}</span><b>{hood.coreLabel ?? "LOCAL AUDIO"}</b><small>{hood.coreBottom ?? "ANDROID 7.0+"}</small></div>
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
          <div className="start-flow" aria-label={flow.join(" → ")}>
            <div className="start-flow-line"><span className="start-flow-pulse" /></div>
            <div className="start-flow-steps">{flow.map((label, index) => <span key={label}><i>0{index + 1}</i><b>{label}</b></span>)}</div>
          </div>
        </section>

        {/* 6. Factory Pack */}
        <section className="factory-pack-section container" id="factory-pack" dir={dir}>
          <div className="factory-pack-content">
            <span className="kicker">{factory.kicker}</span>
            <div className="factory-pack-cover">
              <picture>
                <source srcSet={factoryImage.webpSet} sizes="(max-width: 600px) calc(100vw - 40px), 560px" type="image/webp" />
                <img src={factoryImage.src} alt={factory.coverAlt ?? "L Studio Pro pack covers side by side: Factory 64 with 64 presets on 8 pages, Drum Kits with 8 kits and 8 styles, and Exclusive with 11 drum packs"} width={factoryImage.width} height={factoryImage.height} loading="lazy" decoding="async" />
              </picture>
            </div>
            <p className="factory-pack-lede">{factory.lede}</p>
            <p>{factory.shortText}</p>
            <p>{factory.description}</p>
            <div className="factory-scales">{factoryArt.scales.map((scale, index) => <span key={index}>{scale}</span>)}</div>
            <div className="factory-pack-actions">
              <Link className="button button--primary" href="/factory-64">{factory.detailCta ?? "Explore Factory 64"} <ArrowUpRight size={17} /></Link>
              <Link className="button button--light" href="/factory-64/drums">{factory.drumsCta ?? "Drum kits"} <ArrowUpRight size={17} /></Link>
              <Link className="button button--light" href="/exclusive-presets">{factoryArt.presetsCta} <ArrowUpRight size={17} /></Link>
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
              <Link className="button button--light" href="/exclusive-presets">{exclusiveArt.presetsCta} <ArrowUpRight size={17} /></Link>
            </div>
          </div>
          <Link className="exclusive-home-fan" href="/exclusive">
            <picture>
              <source srcSet={fanImage.webpSet} sizes="(max-width: 1240px) calc(100vw - 40px), 1200px" type="image/webp" />
              <img src={fanImage.src} alt={exclusive.homeImageAlt ?? exclusiveDefaults[language].homeImageAlt} width={fanImage.width} height={fanImage.height} loading="lazy" decoding="async" />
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
          <div className="teaser-video"><video controls playsInline preload="metadata" src={assetUrl(teaser.video)} aria-label={teaser.videoAlt} /></div>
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
          <span className="footer-copy">{footerContent[language].copyright}</span>
        </div>
      </footer>
    </div>
  );
}
