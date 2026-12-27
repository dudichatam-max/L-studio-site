import { useEffect, useState } from "react";
import { ArrowLeft } from "lucide-react";
import { Link } from "wouter";
import SiteLogo from "@/components/SiteLogo";
import PlayCarousel from "@/components/PlayCarousel";
import UpdateStillsCarousel from "@/components/UpdateStillsCarousel";
import UpdatesFilmstrip from "@/components/UpdatesFilmstrip";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { useLanguage, type Language } from "@/contexts/LanguageContext";
import { picture } from "@/lib/images";
import filmstrip from "@content/home/filmstrip.json";
import footerContent from "@content/general/footer.json";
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

        <UpdatesFilmstrip href={`#${filmstrip[language].href.split("#")[1] ?? ""}`} />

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
                  const banner = item.banner ? picture(item.banner) : null;
                  return (
                    <article className={cardClass} id={item.id} key={item.id}>
                      {banner ? (
                        <figure className="updates-card-banner">
                          <picture>
                            {banner.webp ? <source srcSet={banner.webp} type="image/webp" /> : null}
                            <img
                              src={banner.src}
                              alt={item.bannerAlt || item.title}
                              width={banner.width}
                              height={banner.height}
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
                                slides={item.carousel.slides ?? []}
                                language={language}
                                isRtl={isRtl}
                                copy={{ region: item.carousel.label }}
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
                              slides={shots}
                              language={language}
                              isRtl={isRtl}
                              label={item.title}
                            />
                          </div>
                        </div>
                      ) : shots.length ? (
                        <div className="updates-card-shots">
                          {shots.map((shot, shotIndex) => {
                            const image = picture(shot.src);
                            return (
                              <figure className="updates-shot" key={`${shotIndex}-${shot.src}`}>
                                <picture>
                                  {image.webp ? <source srcSet={image.webp} type="image/webp" /> : null}
                                  <img src={image.src} alt={shot.alt} width={image.width} height={image.height} loading="lazy" decoding="async" />
                                </picture>
                              </figure>
                            );
                          })}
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
          <span className="footer-copy">{footerContent[language].copyrightLong}</span>
        </div>
      </footer>
    </div>
  );
}
