import { useEffect } from "react";
import { ArrowLeft } from "lucide-react";
import { Link } from "wouter";
import SiteLogo from "@/components/SiteLogo";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { useLanguage } from "@/contexts/LanguageContext";
import { exclusiveNavLabel } from "@/lib/exclusiveNav";
import { updatesNavLabel } from "@/lib/updatesCopy";
import PlayStoreBadge from "@/components/PlayStoreBadge";
import { picture } from "@/lib/images";
import pageContent from "@content/packs/presets-page.json";
import banks from "@content/packs/presets-banks.json";
import footerContent from "@content/general/footer.json";

export default function ExclusivePresets() {
  const { language, isRtl } = useLanguage();
  const text = pageContent[language];

  useEffect(() => {
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, []);

  const dir = isRtl ? "rtl" : "ltr";

  return (
    <div className="site-shell factory64-page exclusive-page exclusive-presets-page">
      <div className="noise" aria-hidden="true" />
      <header className="site-header">
        <div className="container header-inner">
          <SiteLogo />
          <nav className="desktop-nav" aria-label={text.onThisPage}>
            <Link href="/">{text.home}</Link>
            <a href="/#features">{text.features}</a>
            <a href="/#architecture">{text.architecture}</a>
            <Link href="/guide">{text.guide}</Link>
            <Link href="/factory-64">Factory 64</Link>
            <Link href="/exclusive">{exclusiveNavLabel[language]}</Link>
            <Link href="/updates">{updatesNavLabel[language]}</Link>
            <span className="nav-current">{text.navLabel}</span>
          </nav>
          <div className="header-actions">
            <LanguageSwitcher />
            <Link className="button button--small button--light" href="/">
              {text.back} <ArrowLeft size={15} />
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
          <p>{text.intro}</p>
          <div className="factory64-hero-actions">
            <span className="exclusive-status" role="status">{text.included}</span>
            <Link className="button button--light" href="/exclusive">{text.drumsLabel}</Link>
            <Link className="button button--light" href="/factory-64">Factory 64</Link>
          </div>
        </section>

        <section className="container exclusive-grid exclusive-presets-grid" dir={dir} aria-label={text.navLabel}>
          {banks.groups.map((group) => (
            <div className="exclusive-presets-group" id={`exclusive-presets-${group.id}`} key={group.id}>
              <h2 dir="ltr">{group.name}</h2>
              {group.styles.map((style, styleIndex) => {
                const media = picture(style.image);
                return (
                  <article className="factory64-card" id={`exclusive-presets-${style.id}`} key={style.id || styleIndex}>
                    <figure className="factory64-card-media" dir="ltr">
                      <picture>
                        <source srcSet={media.webp} type="image/webp" />
                        <img
                          src={media.src}
                          alt={`${style.name}. ${text.imageAlt}`}
                          width={media.width}
                          height={media.height}
                          loading={group === banks.groups[0] && styleIndex === 0 ? "eager" : "lazy"}
                          decoding="async"
                        />
                      </picture>
                    </figure>
                    <div className="exclusive-card-body">
                      <div className="exclusive-card-head">
                        <h3 dir="ltr">{style.name}</h3>
                        <span className="exclusive-badge">{text.included}</span>
                      </div>
                      <p className="exclusive-meta" dir="ltr">{style.presets.length} PRESETS · {group.name.toUpperCase()}</p>
                      <h4>{text.presetsHeading}</h4>
                      <ul className="exclusive-styles">
                        {style.presets.map((preset) => (
                          <li key={preset} dir="ltr">{preset}</li>
                        ))}
                      </ul>
                      <span className="exclusive-status" role="status">{text.included}</span>
                    </div>
                  </article>
                );
              })}
            </div>
          ))}
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <SiteLogo compact />
          <PlayStoreBadge language={language} className="footer-play-badge" />
          <div className="footer-links">
            <Link href="/">{text.home}</Link>
            <a href="/#features">{text.features}</a>
            <Link href="/guide">{text.guide}</Link>
            <Link href="/privacy">{text.privacy}</Link>
            <Link href="/terms">{text.terms}</Link>
            <Link href="/factory-64">Factory 64</Link>
            <Link href="/exclusive">{exclusiveNavLabel[language]}</Link>
            <Link href="/updates">{updatesNavLabel[language]}</Link>
            <span>{text.navLabel}</span>
          </div>
          <span className="footer-copy">{footerContent[language].copyrightLong}</span>
        </div>
      </footer>
    </div>
  );
}
