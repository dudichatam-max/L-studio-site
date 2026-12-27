import { ArrowLeft, Check, FileText, Scale, ShieldCheck } from "lucide-react";
import { Link } from "wouter";
import SiteLogo from "@/components/SiteLogo";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { useLanguage, type Language } from "@/contexts/LanguageContext";
import { exclusiveNavLabel } from "@/lib/exclusiveNav";
import { updatesNavLabel } from "@/lib/updatesCopy";
import { APP_FACTS } from "@shared/seo";
import PlayStoreBadge from "@/components/PlayStoreBadge";
import pageContent from "@content/pages/terms.json";
import settings from "@content/general/settings.json";
import footerContent from "@content/general/footer.json";

const SUPPORT_EMAIL = settings.supportEmail;

type LegalSection = { title: string; body: string; callout?: string };

export default function Terms() {
  const { language, isRtl } = useLanguage();
  const text = pageContent[language];
  const sections: LegalSection[] = text.sections;
  const scopeParts = text.scopeTitle.split(" ");

  return (
    <div className="site-shell privacy-page" dir={isRtl ? "rtl" : "ltr"}>
      <div className="noise" aria-hidden="true" />
      <header className="site-header">
        <div className="container header-inner">
          <SiteLogo />
          <nav className="desktop-nav" aria-label={text.page}>
            <Link href="/">{text.home}</Link>
            <a href="/#features">{text.features}</a>
            <a href="/#architecture">{text.architecture}</a>
            <Link href="/guide">{text.guide}</Link>
            <Link href="/privacy">{text.privacy}</Link>
            <Link href="/updates">{updatesNavLabel[language]}</Link>
            <Link className="nav-exclusive" href="/exclusive">{exclusiveNavLabel[language]}</Link>
            <span className="nav-current">{text.termsLabel}</span>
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
        <section className="privacy-hero container">
          <div className="eyebrow">
            <span className="eyebrow-dot" /> {text.eyebrow}
          </div>
          <h1>{text.titleTop}<br /><em>{text.titleEm}</em></h1>
          <p>{text.hero}</p>
          <div className="privacy-date">
            {text.date} <span>·</span> L Studio {APP_FACTS.softwareVersion}
          </div>
        </section>
        <section className="privacy-intro container">
          <div className="privacy-intro-card">
            <Scale size={28} />
            <div>
              <strong>{text.principle}</strong>
              <p>{text.principleBody}</p>
            </div>
          </div>
          <div className="privacy-intro-side">
            <FileText size={18} />
            <span>
              {text.badgeTop}
              <br />
              {text.badgeBottom}
            </span>
          </div>
        </section>
        <section className="privacy-content container">
          <aside className="privacy-aside">
            <span className="kicker">{text.page}</span>
            <a href="#scope">{text.scope}</a>
            {sections.map((section, index) => (
              <a key={section.title} href={`#terms-${index + 1}`}>
                {String(index + 1).padStart(2, "0")} / {section.title}
              </a>
            ))}
            <div className="privacy-aside-note">
              {text.checks.map((check) => (
                <span key={check}>
                  <Check size={15} /> {check}
                </span>
              ))}
            </div>
          </aside>
          <article className="privacy-article" id="scope">
            <div className="article-lead">
              <span className="kicker">{text.scopeKicker}</span>
              <h2>
                {scopeParts[0]}
                <br />
                <em>{scopeParts.slice(1).join(" ")}</em>
              </h2>
              <p>{text.scopeBody}</p>
            </div>
            {sections.map((section, index) => (
              <section className="privacy-block" id={`terms-${index + 1}`} key={section.title}>
                <span className="privacy-number">{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{section.title}</h3>
                  <p>{section.body}</p>
                </div>
              </section>
            ))}
            <div className="privacy-contact">
              <span className="kicker">{text.contactKicker}</span>
              <h3>{text.contact}</h3>
              <p>
                {text.contactBody}{" "}
                <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.
              </p>
              <p style={{ marginTop: "0.75rem" }}>
                <ShieldCheck size={16} style={{ display: "inline", verticalAlign: "middle", marginInlineEnd: "0.35rem" }} />
                <Link href="/privacy">{text.privacy}</Link>
                {" · "}
                <Link href="/">{text.home}</Link>
              </p>
            </div>
          </article>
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
            <Link href="/updates">{updatesNavLabel[language]}</Link>
            <Link className="nav-exclusive" href="/exclusive">{exclusiveNavLabel[language]}</Link>
            <span>{text.termsLabel}</span>
          </div>
          <span className="footer-copy">{footerContent[language].copyrightLong}</span>
        </div>
      </footer>
    </div>
  );
}
