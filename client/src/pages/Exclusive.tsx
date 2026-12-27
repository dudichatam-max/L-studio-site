import { useEffect, useState } from "react";
import { ArrowLeft, ChevronDown } from "lucide-react";
import { Link } from "wouter";
import SiteLogo from "@/components/SiteLogo";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { useLanguage, type Language } from "@/contexts/LanguageContext";
import { fetchSiteContent } from "@/lib/siteContent";
import { exclusiveNavLabel } from "@/lib/exclusiveNav";
import { updatesNavLabel, updatesNavLabelFrom } from "@/lib/updatesCopy";
import PlayStoreBadge from "@/components/PlayStoreBadge";
import { picture } from "@/lib/images";
import packContent from "@content/packs/exclusive.json";
import footerContent from "@content/general/footer.json";

type ExclusivePack = {
  id: string;
  name: string;
  tagline: string;
  meta: string;
  styles: string[];
  image?: string;
  demos?: StyleDemo[];
};

type StyleDemo = { style: string; videoId: string };

type ExclusiveCopy = {
  eyebrow: string;
  title: string;
  titleEm: string;
  intro: string;
  navLabel: string;
  imageAlt: string;
  comingSoon: string;
  stylesHeading: string;
  demoLabel: string;
  packs: ExclusivePack[];
};

type ChromeCopy = {
  back: string;
  home: string;
  features: string;
  architecture: string;
  guide: string;
  privacy: string;
  terms: string;
  presetsLabel: string;
  drumsLabel: string;
  onThisPage: string;
};

function youtubeEmbedUrl(videoId: string) {
  return `https://www.youtube.com/embed/${videoId}`;
}

const emptyExclusive = (language: Language): ExclusiveCopy => ({
  eyebrow: "L-STUDIO / EXCLUSIVE",
  title: language === "he" ? "אחת עשרה חבילות." : language === "ru" ? "Одиннадцать паков." : language === "ar" ? "إحدى عشرة حزمة." : "Eleven packs.",
  titleEm: language === "he" ? "כלול ב Pro." : language === "ru" ? "Входит в Pro." : language === "ar" ? "مع Pro." : "Included with Pro.",
  intro:
    language === "he"
      ? "קו נפרד משמונה ערכות התופים של Factory. אחת עשרה חבילות תופים, ובכל אחת 8 ערוצים וגם 8 סגנונות. מי שקונה Pro מקבל גם את חבילת Exclusive בלי עלות נוספת, ואין כפתור הורדה."
      : language === "ru"
        ? "Отдельная линейка, не восемь наборов Factory Drums. Одиннадцать ударных паков, в каждом 8 каналов и 8 стилей. Кто покупает Pro, получает пак Exclusive без доплаты, и кнопки скачивания нет."
        : language === "ar"
          ? "خط منفصل عن حزم الطبول الثماني في Factory. إحدى عشرة حزمة طبول، وفي كل واحدة 8 قنوات و8 أساليب. من يشتري Pro يحصل أيضاً على حزمة Exclusive بلا تكلفة إضافية، ولا يوجد زر تنزيل."
          : "A separate line from the eight Factory Drums kits. Eleven drum packs, each with 8 channels and 8 styles. Whoever buys Pro also gets the Exclusive pack at no extra cost, and there is no download button.",
  navLabel: exclusiveNavLabel[language],
  imageAlt:
    language === "he"
      ? "כרזת חבילת תופים בלעדית"
      : language === "ru"
        ? "Постер эксклюзивного ударного пака"
        : language === "ar"
          ? "ملصق حزمة طبول حصرية"
          : "Exclusive drum pack poster",
  comingSoon: language === "he" ? "כלול ב Pro" : language === "ru" ? "Входит в Pro" : language === "ar" ? "مع Pro" : "Included with Pro",
  stylesHeading: language === "he" ? "סגנונות" : language === "ru" ? "Стили" : language === "ar" ? "الأساليب" : "Styles",
  demoLabel: language === "he" ? "סרטון" : language === "ru" ? "Видео" : language === "ar" ? "فيديو" : "Video",
  packs: packContent[language].packs,
});

const emptyChrome = (language: Language): ChromeCopy => ({
  back: language === "he" ? "חזרה לאתר" : language === "ru" ? "Вернуться на сайт" : language === "ar" ? "العودة إلى الموقع" : "Back to site",
  home: language === "he" ? "דף הבית" : language === "ru" ? "Главная" : language === "ar" ? "الرئيسية" : "Home",
  features: language === "he" ? "יכולות" : language === "ru" ? "Возможности" : language === "ar" ? "المزايا" : "Features",
  architecture: language === "he" ? "איך זה עובד" : language === "ru" ? "Как это работает" : language === "ar" ? "كيف يعمل" : "How it works",
  guide: language === "he" ? "מדריך למשתמש" : language === "ru" ? "Руководство" : language === "ar" ? "دليل المستخدم" : "User guide",
  privacy: language === "he" ? "פרטיות" : language === "ru" ? "Приватность" : language === "ar" ? "الخصوصية" : "Privacy",
  terms: language === "he" ? "תנאי שימוש" : language === "ru" ? "Условия" : language === "ar" ? "الشروط" : "Terms",
  presetsLabel: "Factory 64",
  drumsLabel: language === "he" ? "ערכות תופים" : language === "ru" ? "Барабаны" : language === "ar" ? "الطبول" : "Drum kits",
  onThisPage: language === "he" ? "בעמוד הזה" : language === "ru" ? "На этой странице" : language === "ar" ? "في هذه الصفحة" : "On this page",
});

function PackStyles({ packId, styles, demos, demoLabel }: { packId: string; styles: string[]; demos: StyleDemo[]; demoLabel: string }) {
  const [openStyle, setOpenStyle] = useState<string | null>(null);
  const styleDemoVideoId = (style: string) => demos.find((demo) => demo.style === style)?.videoId;
  const openVideoId = openStyle ? styleDemoVideoId(openStyle) : undefined;
  const panelId = `exclusive-demo-${packId}`;

  return (
    <>
      <ul className="exclusive-styles">
        {styles.map((style) => {
          const videoId = styleDemoVideoId(style);
          if (!videoId) {
            return (
              <li key={style} dir="ltr">
                {style}
              </li>
            );
          }
          const open = openStyle === style;
          return (
            <li key={style} dir="ltr" className={open ? "is-open" : undefined}>
              <button
                type="button"
                className="exclusive-style-toggle"
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setOpenStyle(open ? null : style)}
              >
                <span className="exclusive-style-toggle-name">
                  <span>{style}</span>
                  <ChevronDown className="exclusive-demo-chevron" size={14} aria-hidden="true" />
                </span>
                <span className="exclusive-demo-kicker" dir="auto">
                  {demoLabel}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      {openStyle && openVideoId ? (
        <div className="exclusive-demo" id={panelId} role="region" aria-label={`${openStyle}: ${demoLabel}`}>
          <div className="exclusive-demo-head">
            <strong dir="ltr">{openStyle}</strong>
            <span dir="auto">{demoLabel}</span>
          </div>
          <div className="exclusive-short">
            <iframe
              src={youtubeEmbedUrl(openVideoId)}
              title={`${openStyle}: ${demoLabel}`}
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>
        </div>
      ) : null}
    </>
  );
}

export default function Exclusive() {
  const { language, isRtl } = useLanguage();
  const [text, setText] = useState<ExclusiveCopy>(() => emptyExclusive(language));
  const [chrome, setChrome] = useState<ChromeCopy>(() => emptyChrome(language));
  const [updatesLabel, setUpdatesLabel] = useState(updatesNavLabel[language]);

  useEffect(() => {
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, []);

  useEffect(() => {
    let cancelled = false;
    setText(emptyExclusive(language));
    setChrome(emptyChrome(language));
    setUpdatesLabel(updatesNavLabel[language]);
    fetchSiteContent()
      .then((response) => (response.ok ? response.json() : null))
      .then((data) => {
        if (cancelled || !data) return;
        const lang = data.languages?.[language];
        setUpdatesLabel(updatesNavLabelFrom(language, lang));
        const block = lang?.exclusive as ExclusiveCopy | undefined;
        const presets = lang?.factory64 as { navLabel?: string; back?: string; home?: string; features?: string; architecture?: string; guide?: string; privacy?: string; terms?: string; onThisPage?: string } | undefined;
        const drumsNav = lang?.factoryDrums?.navLabel;
        if (block) {
          setText({
            ...emptyExclusive(language),
            ...block,
            packs: block.packs?.length ? block.packs : packContent[language].packs,
          });
        }
        setChrome({
          ...emptyChrome(language),
          back: presets?.back || emptyChrome(language).back,
          home: presets?.home || emptyChrome(language).home,
          features: presets?.features || emptyChrome(language).features,
          architecture: presets?.architecture || emptyChrome(language).architecture,
          guide: presets?.guide || emptyChrome(language).guide,
          privacy: presets?.privacy || emptyChrome(language).privacy,
          terms: presets?.terms || emptyChrome(language).terms,
          presetsLabel: presets?.navLabel || "Factory 64",
          drumsLabel: typeof drumsNav === "string" && drumsNav ? drumsNav : emptyChrome(language).drumsLabel,
          onThisPage: presets?.onThisPage || emptyChrome(language).onThisPage,
        });
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, [language]);

  const dir = isRtl ? "rtl" : "ltr";

  return (
    <div className="site-shell factory64-page exclusive-page">
      <div className="noise" aria-hidden="true" />
      <header className="site-header">
        <div className="container header-inner">
          <SiteLogo />
          <nav className="desktop-nav" aria-label={chrome.onThisPage}>
            <Link href="/">{chrome.home}</Link>
            <a href="/#features">{chrome.features}</a>
            <a href="/#architecture">{chrome.architecture}</a>
            <Link href="/guide">{chrome.guide}</Link>
            <Link href="/privacy">{chrome.privacy}</Link>
            <Link href="/terms">{chrome.terms}</Link>
            <Link href="/factory-64">{chrome.presetsLabel}</Link>
            <Link href="/factory-64/drums">{chrome.drumsLabel}</Link>
            <Link href="/updates">{updatesLabel}</Link>
            <span className="nav-current">{text.navLabel}</span>
          </nav>
          <div className="header-actions">
            <LanguageSwitcher />
            <Link className="button button--small button--light" href="/">
              {chrome.back} <ArrowLeft size={15} />
            </Link>
          </div>
        </div>
      </header>

      <main>
        <section className="exclusive-hero container" dir={dir}>
          <div className="eyebrow">
            <span className="eyebrow-dot" /> {text.eyebrow}
          </div>
          <h1>
            {text.title} <em>{text.titleEm}</em>
          </h1>
          {text.intro ? <p>{text.intro}</p> : null}
          <div className="factory64-hero-actions">
            <span className="exclusive-status" role="status">
              {text.comingSoon}
            </span>
            <Link className="button button--light" href="/factory-64/drums">
              {chrome.drumsLabel}
            </Link>
            <Link className="button button--light" href="/exclusive-presets">
              {packContent[language].presetsButton}
            </Link>
          </div>
        </section>

        <section className="container exclusive-grid" dir={dir} aria-label={text.navLabel}>
          {text.packs.map((pack, index) => {
            const media = pack.image ? picture(pack.image) : null;
            return (
              <article className="exclusive-card" id={pack.id} key={pack.id}>
                {media ? (
                  <figure>
                    <picture>
                      <source srcSet={media.webp} type="image/webp" />
                      <img
                        src={media.src}
                        alt={`${pack.name}. ${text.imageAlt}`}
                        width={media.width}
                        height={media.height}
                        loading={index === 0 ? "eager" : "lazy"}
                        decoding="async"
                      />
                    </picture>
                  </figure>
                ) : null}
                <div className="exclusive-card-body">
                  <div className="exclusive-card-head">
                    <h2 dir="ltr">{pack.name}</h2>
                    <span className="exclusive-badge">{text.comingSoon}</span>
                  </div>
                  <p className="exclusive-tagline" dir="ltr">
                    {pack.tagline}
                  </p>
                  <p className="exclusive-meta" dir="ltr">
                    {pack.meta}
                  </p>
                  <h3>{text.stylesHeading}</h3>
                  <PackStyles packId={pack.id} styles={pack.styles} demos={pack.demos ?? []} demoLabel={text.demoLabel} />
                  <span className="exclusive-status" role="status">
                    {text.comingSoon}
                  </span>
                </div>
              </article>
            );
          })}
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <SiteLogo compact />
          <PlayStoreBadge language={language} className="footer-play-badge" />
          <div className="footer-links">
            <Link href="/">{chrome.home}</Link>
            <a href="/#features">{chrome.features}</a>
            <Link href="/guide">{chrome.guide}</Link>
            <Link href="/privacy">{chrome.privacy}</Link>
            <Link href="/terms">{chrome.terms}</Link>
            <Link href="/factory-64">{chrome.presetsLabel}</Link>
            <Link href="/factory-64/drums">{chrome.drumsLabel}</Link>
            <Link href="/updates">{updatesLabel}</Link>
            <span>{text.navLabel}</span>
          </div>
          <span className="footer-copy">{footerContent[language].copyrightLong}</span>
        </div>
      </footer>
    </div>
  );
}
