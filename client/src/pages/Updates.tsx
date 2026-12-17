import { useEffect, useState } from "react";
import { ArrowLeft } from "lucide-react";
import { Link } from "wouter";
import SiteLogo from "@/components/SiteLogo";
import PlayCarousel from "@/components/PlayCarousel";
import UpdateStillsCarousel from "@/components/UpdateStillsCarousel";
import UpdatesFilmstrip from "@/components/UpdatesFilmstrip";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { useLanguage, type Language } from "@/contexts/LanguageContext";
import { POSTER_VER } from "@/lib/posters";
import { fetchSiteContent } from "@/lib/siteContent";
import { exclusiveNavLabel } from "@/lib/exclusiveNav";
import { groupUpdates, mergeUpdates, updateScreenshots, type UpdatesCopy } from "@/lib/updatesCopy";
import { BidiText } from "@/components/BidiText";
import PlayStoreBadge from "@/components/PlayStoreBadge";
import SoundGuide, { soundGuideDefaults, type SoundGuideCopy } from "@/components/SoundGuide";

type ChromeCopy = {
  back: string;
  home: string;
  features: string;
  architecture: string;
  guide: string;
  privacy: string;
  terms: string;
  onThisPage: string;
};

type GuideChrome = Partial<ChromeCopy>;

function assetUrl(path: string) {
  const version = /^\/?assets\/posters\//.test(path) ? `?v=${POSTER_VER}` : "";
  return `${import.meta.env.BASE_URL}${path.replace(/^\//, "")}${version}`;
}

function webpUrl(path: string) {
  return assetUrl(path.replace(/\.jpe?g$/i, ".webp"));
}

/** Natural size of each still, so the reserved box matches the file after cropping. */
const STILL_SIZE: Record<string, { width: number; height: number }> = {
  "/assets/updates/drum-fx.jpg": { width: 720, height: 1348 },
  "/assets/guide/drum-loaded-trim-phone.jpg": { width: 720, height: 1472 },
  "/assets/guide/keep-playing-phone.jpg": { width: 720, height: 1472 },
  "/assets/updates/looper-back.jpg": { width: 720, height: 1468 },
  "/assets/updates/looper-fx.jpg": { width: 688, height: 1092 },
  "/assets/updates/genre-random-114.jpg": { width: 720, height: 1478 },
  "/assets/updates/genre-style-114.jpg": { width: 720, height: 1478 },
  "/assets/updates/drum-main-114.jpg": { width: 720, height: 1478 },
  "/assets/updates/genre-hihat-114.jpg": { width: 720, height: 1478 },
  "/assets/updates/genre-snare-114.jpg": { width: 720, height: 1478 },
  "/assets/updates/genre-bass-114.jpg": { width: 720, height: 1478 },
  "/assets/updates/genre-voice-114.jpg": { width: 720, height: 1478 },
  "/assets/updates/sound-piano-114.jpg": { width: 720, height: 1478 },
  "/assets/updates/piano-pedal-114.jpg": { width: 720, height: 1470 },
  "/assets/updates/pad-intensity-114-sub.jpg": { width: 720, height: 1470 },
  "/assets/updates/pad-intensity-114-warm.jpg": { width: 720, height: 1470 },
  "/assets/updates/loop-editor-114.jpg": { width: 720, height: 1470 },
  "/assets/updates/mic-editor-114.jpg": { width: 720, height: 1470 },
  "/assets/updates/sound-fx-113-fm.jpg": { width: 720, height: 1478 },
  "/assets/updates/sound-fx-113-algos.jpg": { width: 720, height: 1478 },
  "/assets/updates/user-guide-style-random.jpg": { width: 640, height: 857 },
  "/assets/updates/exclusive-packs-poster.jpg": { width: 1024, height: 1536 },
};

function stillSizeFor(src: string) {
  if (/\/assets\/updates\/115\/[^/]+\/00-feature\.jpg$/.test(src)) return { width: 1024, height: 500 };
  if (/\/assets\/updates\/115\//.test(src)) return { width: 1080, height: 1920 };
  // 1.19 feed posters, 4:5.
  if (/\/assets\/updates\/119\//.test(src)) return { width: 1080, height: 1350 };
  if (/\/assets\/updates\/121\/phone\/visualizer\.jpg$/.test(src)) return { width: 676, height: 414 };
  if (/\/assets\/updates\/121\/phone\//.test(src)) return { width: 720, height: 1464 };
  // 1.16 Sound FX posters, full 4:5 frame resized to the -w630 variant (630 x 788).
  if (/\/assets\/updates\/116\//.test(src)) return { width: 630, height: 788 };
  return /^\/?assets\/posters\//.test(src) ? { width: 630, height: 1120 } : STILL_SIZE[src] ?? { width: 720, height: 1348 };
}

function stillSize(src: string) {
  return stillSizeFor(src);
}

function hashHref(href: string) {
  return href.startsWith("#") || href.startsWith("/#");
}

const emptyChrome = (language: Language): ChromeCopy => ({
  back: language === "he" ? "חזרה לאתר" : language === "ru" ? "Вернуться на сайт" : language === "ar" ? "العودة إلى الموقع" : "Back to site",
  home: language === "he" ? "דף הבית" : language === "ru" ? "Главная" : language === "ar" ? "الرئيسية" : "Home",
  features: language === "he" ? "יכולות" : language === "ru" ? "Возможности" : language === "ar" ? "المزايا" : "Features",
  architecture: language === "he" ? "איך זה עובד" : language === "ru" ? "Как это работает" : language === "ar" ? "كيف يعمل" : "How it works",
  guide: language === "he" ? "מדריך למשתמש" : language === "ru" ? "Руководство" : language === "ar" ? "دليل المستخدم" : "User guide",
  privacy: language === "he" ? "פרטיות" : language === "ru" ? "Приватность" : language === "ar" ? "الخصوصية" : "Privacy",
  terms: language === "he" ? "תנאי שימוש" : language === "ru" ? "Условия" : language === "ar" ? "الشروط" : "Terms",
  onThisPage: language === "he" ? "בעמוד הזה" : language === "ru" ? "На этой странице" : language === "ar" ? "في هذه الصفحة" : "On this page",
});

/** The three Sound-window carousels belong on the previous shipped note, 1.19. */
const SOUND_GUIDE_UPDATE_ID = "app-1-19";

export default function Updates() {
  const { language, isRtl } = useLanguage();
  const [copy, setCopy] = useState<UpdatesCopy>(() => mergeUpdates(language));
  const [chrome, setChrome] = useState<ChromeCopy>(() => emptyChrome(language));
  const [soundGuide, setSoundGuide] = useState<SoundGuideCopy>(() => soundGuideDefaults[language]);

  useEffect(() => {
    let cancelled = false;
    setCopy(mergeUpdates(language));
    setChrome(emptyChrome(language));
    setSoundGuide(soundGuideDefaults[language]);
    fetchSiteContent()
      .then((response) => (response.ok ? response.json() : null))
      .then((data) => {
        if (cancelled || !data) return;
        const lang = data.languages?.[language];
        const guide = lang?.guide as GuideChrome | undefined;
        setCopy(mergeUpdates(language, lang?.updates));
        setSoundGuide({ ...soundGuideDefaults[language], ...(lang?.soundGuide ?? {}) });
        if (guide) {
          const base = emptyChrome(language);
          setChrome({
            back: guide.back || base.back,
            home: guide.home || base.home,
            features: guide.features || base.features,
            architecture: guide.architecture || base.architecture,
            guide: base.guide,
            privacy: guide.privacy || base.privacy,
            terms: guide.terms || base.terms,
            onThisPage: guide.onThisPage || base.onThisPage,
          });
        }
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, [language]);

  const dir = isRtl ? "rtl" : "ltr";
  const groups = groupUpdates(copy);

  return (
    <div className="site-shell factory64-page updates-page">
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
            <Link className="nav-exclusive" href="/exclusive">{exclusiveNavLabel[language]}</Link>
            <span className="nav-current">{copy.navLabel}</span>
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
        <section className="exclusive-hero updates-hero container" dir={dir}>
          <div className="eyebrow">
            <span className="eyebrow-dot" /> {copy.pageKicker}
          </div>
          <h1><BidiText text={copy.pageTitle} language={language} rtl={isRtl} /></h1>
          {copy.pageIntro ? <p><BidiText text={copy.pageIntro} language={language} rtl={isRtl} /></p> : null}
          <nav className="updates-jump" aria-label={chrome.onThisPage}>
            {groups.map((group) => (
              <a key={group.status} href={`#updates-${group.status}`}>
                {group.title}
              </a>
            ))}
          </nav>
        </section>

        <UpdatesFilmstrip href="#app-1-21" />

        <div className="container updates-groups" dir={dir}>
          {groups.map((group, index) => (
            <section className="updates-group" id={`updates-${group.status}`} key={group.status} aria-labelledby={`updates-heading-${group.status}`}>
              <header className="updates-group-head">
                <span className="updates-index">{String(index + 1).padStart(2, "0")}</span>
                <h2 id={`updates-heading-${group.status}`}>{group.title}</h2>
              </header>
              <div className="updates-list">
                {group.items.map((item) => {
                  const shots = updateScreenshots(item);
                  const hasMedia = Boolean(shots.length || item.videoId || item.carousel || item.banner);
                  const stillsClass = item.id === "app-1-15-in-development" ? " updates-carousel--115" : item.id === "app-1-16-sfx" || item.id === "app-1-19" ? " updates-carousel--45" : "";
                  const cardClass = [
                    "updates-card",
                    hasMedia ? "updates-card--media" : "",
                    item.banner ? "updates-card--banner" : "",
                  ].filter(Boolean).join(" ");
                  const bannerSize = item.banner ? stillSize(item.banner) : null;
                  return (
                    <article className={cardClass} id={item.id} key={item.id}>
                      {item.banner && bannerSize ? (
                        <figure className="updates-card-banner">
                          <picture>
                            {/\.jpe?g$/i.test(item.banner) ? <source srcSet={webpUrl(item.banner)} type="image/webp" /> : null}
                            <img
                              src={assetUrl(item.banner)}
                              alt={item.bannerAlt || item.title}
                              width={bannerSize.width}
                              height={bannerSize.height}
                              loading="eager"
                              decoding="async"
                            />
                          </picture>
                        </figure>
                      ) : null}
                      <div className="updates-card-copy">
                        <div className="updates-card-head">
                          <h3><BidiText text={item.title} language={language} rtl={isRtl} /></h3>
                          <span className="exclusive-badge">{item.badge ?? copy.statusLabels?.[item.status] ?? group.title}</span>
                        </div>
                        {item.summary ? <p><BidiText text={item.summary} language={language} rtl={isRtl} /></p> : null}
                        {item.detail ? <p className="updates-detail"><BidiText text={item.detail} language={language} rtl={isRtl} /></p> : null}
                        {Array.isArray(item.sections) && item.sections.length ? (
                          <div className="updates-sections">
                            {item.sections.map((section) =>
                              section && section.title && Array.isArray(section.bullets) && section.bullets.length ? (
                                <section className="updates-section" key={section.title}>
                                  <h4><BidiText text={section.title} language={language} rtl={isRtl} /></h4>
                                  <ul>
                                    {section.bullets.map((bullet) => (
                                      <li key={bullet}><BidiText text={bullet} language={language} rtl={isRtl} /></li>
                                    ))}
                                  </ul>
                                </section>
                              ) : null,
                            )}
                          </div>
                        ) : null}
                        {item.href && item.cta ? (
                          hashHref(item.href) ? (
                            <a className="button button--small button--light updates-cta" href={item.href}>{item.cta}</a>
                          ) : (
                            <Link className="button button--small button--light updates-cta" href={item.href}>{item.cta}</Link>
                          )
                        ) : null}
                        {item.dateLabel ? <p className="updates-date">{item.dateLabel}</p> : null}
                      </div>
                      {item.videoId || item.carousel ? (
                        <div className="updates-card-shots">
                          {item.carousel ? (
                            <div className="updates-carousel">
                              <PlayCarousel
                                tab={item.carousel.id}
                                language={language}
                                isRtl={isRtl}
                                copy={{ region: item.carousel.label, slides: item.carousel.slides }}
                                className="updates-carousel__inner"
                              />
                            </div>
                          ) : null}
                          {item.videoId ? (
                          <figure className="updates-shot updates-video">
                            <iframe
                              src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(item.videoId)}?playsinline=1&rel=0`}
                              title={item.videoTitle ?? item.title}
                              loading="lazy"
                              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                              allowFullScreen
                              referrerPolicy="strict-origin-when-cross-origin"
                            />
                          </figure>
                          ) : null}
                        </div>
                      ) : null}
                      {shots.length && item.imagesCarousel ? (
                        <div className="updates-card-shots">
                          <div className={`updates-carousel updates-carousel--stills${stillsClass}`}>
                            <UpdateStillsCarousel
                              slides={shots.map((shot) => ({
                                src: shot.src,
                                alt: shot.alt,
                                width: stillSize(shot.src).width,
                                height: stillSize(shot.src).height,
                              }))}
                              language={language}
                              isRtl={isRtl}
                              label={item.title}
                            />
                          </div>
                        </div>
                      ) : shots.length ? (
                        <div className="updates-card-shots">
                          {shots.map((shot) => (
                            <figure className="updates-shot" key={shot.src}>
                              <picture>
                                {/\.jpe?g$/i.test(shot.src) ? <source srcSet={webpUrl(shot.src)} type="image/webp" /> : null}
                                <img src={assetUrl(shot.src)} alt={shot.alt} width={stillSize(shot.src).width} height={stillSize(shot.src).height} loading="lazy" decoding="async" />
                              </picture>
                            </figure>
                          ))}
                        </div>
                      ) : null}
                      {item.id === SOUND_GUIDE_UPDATE_ID ? (
                        <SoundGuide copy={soundGuide} language={language} isRtl={isRtl} embedded />
                      ) : null}
                    </article>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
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
            <Link className="nav-exclusive" href="/exclusive">{exclusiveNavLabel[language]}</Link>
            <span>{copy.navLabel}</span>
          </div>
          <span className="footer-copy">© 2026 L Studio / BUILT FOR SOUND</span>
        </div>
      </footer>
    </div>
  );
}
