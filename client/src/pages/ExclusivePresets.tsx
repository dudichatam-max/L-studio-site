import { useEffect, useState } from "react";
import { ArrowLeft } from "lucide-react";
import { Link } from "wouter";
import SiteLogo from "@/components/SiteLogo";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { useLanguage, type Language } from "@/contexts/LanguageContext";
import { exclusiveNavLabel } from "@/lib/exclusiveNav";
import { updatesNavLabel } from "@/lib/updatesCopy";
import PlayStoreBadge from "@/components/PlayStoreBadge";

type StylePack = {
  id: string;
  file: string;
  name: string;
  presets: string[];
};

type StyleGroup = {
  id: string;
  name: string;
  styles: StylePack[];
};

/** Names and banners match the Exclusive sound pack shipped in version 1.19. */
const GROUPS: StyleGroup[] = [
  {
    id: "rock",
    name: "Rock",
    styles: [
      { id: "classic", file: "01-classic", name: "Classic", presets: ["ROAD ORGAN", "GRAND HALL", "TINE KEYS", "TAPE CHOIR", "FUNK PLUCK", "BRASS STAB", "FUZZ LEAD", "STRING DECK"] },
      { id: "hard", file: "02-hard", name: "Hard", presets: ["RIFF BASS", "POWER ORGAN", "STACK LEAD", "WAR HORN", "IRON CHORD", "ARENA STRINGS", "SCREAM SIREN", "THUNDER SUB"] },
      { id: "punk", file: "03-punk", name: "Punk", presets: ["GARAGE BASS", "BUZZ GUITAR", "CHEAP ORGAN", "SHOUT LEAD", "ALARM STAB", "RIOT NOISE", "DIRTY SIREN", "KICK SUB"] },
      { id: "indie", file: "04-indie", name: "Indie", presets: ["JANGLE KEYS", "WARM TINES", "DREAM PAD", "FUZZ BASS", "CHIME ARP", "SOFT LEAD", "TREMOLO GLOW", "INDIE BELLS"] },
    ],
  },
  {
    id: "trance",
    name: "Trance",
    styles: [
      { id: "psytrance", file: "05-psytrance", name: "Psytrance", presets: ["ROLLING BASS", "ZAP BASS", "ACID LEAD", "MIND LEAD", "PSY PLUCK", "NIGHT PAD", "PSY STAB", "DEEP SWEEP"] },
      { id: "goa", file: "06-goa", name: "Goa", presets: ["GOA BASS", "SPIRAL ACID", "SITAR LEAD", "OM PAD", "BIRD FX", "GOA PLUCK", "MANTRA CHOIR", "TEMPLE BELL"] },
      { id: "hi-tech", file: "07-hi-tech", name: "Hi-Tech", presets: ["TECH BASS", "RAVE DIVE", "CYBER LEAD", "LASER ZAP", "GLASS ARP", "TECH STAB", "SPEED PAD", "WARP RISER"] },
      { id: "progressive", file: "08-progressive", name: "Progressive", presets: ["DEEP BASS", "WIDE SAW", "PROG PLUCK", "EVOLVE PAD", "SIDE PUMP PAD", "ARP GLOW", "BELL TOP", "LIFT NOISE"] },
    ],
  },
  {
    id: "rap",
    name: "Rap",
    styles: [
      { id: "boom-bap", file: "09-boom-bap", name: "Boom Bap", presets: ["DUSTY KEYS", "TINE SOUL", "UPRIGHT SUB", "LONG SUB", "STRING SAMPLE", "HORN HIT", "VINYL FLUTE", "CRATE BELL"] },
      { id: "trap", file: "10-trap", name: "Trap", presets: ["SLIDE SUB", "DARK BELL", "CHOIR PAD", "PLUCK LEAD", "DIRTY SAW", "HAT TEXTURE", "SCARY STAB", "RISE SWEEP"] },
      { id: "drill", file: "11-drill", name: "Drill", presets: ["DRILL SUB", "ICE PIANO", "STRING STAB", "COLD BELL", "GRIM PAD", "SIREN CALL", "RAZOR PLUCK", "TENSION BED"] },
      { id: "lo-fi", file: "12-lo-fi", name: "Lo-fi", presets: ["TAPE KEYS", "DUSTY UPRIGHT", "WARM SUB", "MELLOW PAD", "MUSIC BOX", "MELLOW LEAD", "VINYL TEXTURE", "DREAM CHORD"] },
    ],
  },
  {
    id: "techno",
    name: "Techno",
    styles: [
      { id: "detroit", file: "13-detroit", name: "Detroit", presets: ["DETROIT BASS", "STRING CHORD", "ACID LINE", "SPACE STAB", "FUTURE LEAD", "ROBOT VOICE", "ANALOG PERC", "NIGHT SWELL"] },
      { id: "minimal", file: "14-minimal", name: "Minimal", presets: ["CLICK BASS", "RUBBER BASS", "WOOD CLICK", "GLASS STAB", "DRY CHORD", "MICRO ARP", "HISS AIR", "DEEP DRONE"] },
      { id: "melodic", file: "15-melodic", name: "Melodic", presets: ["MELODIC BASS", "PLUCK ARP", "EPIC LEAD", "DEEP PAD", "ORGAN BREATH", "BELL LEAD", "STRING TOP", "AIR RISER"] },
      { id: "hard-techno", file: "16-hard-techno", name: "Hard Techno", presets: ["RUMBLE BASS", "MILL STAB", "ACID SCREAM", "RAVE ALARM", "METAL HIT", "DARK PAD", "DISTORT DRONE", "WAR RISER"] },
    ],
  },
];

type PageCopy = {
  eyebrow: string;
  title: string;
  titleEm: string;
  intro: string;
  presetsHeading: string;
  included: string;
  imageAlt: string;
  back: string;
  home: string;
  features: string;
  architecture: string;
  guide: string;
  privacy: string;
  terms: string;
  navLabel: string;
  drumsLabel: string;
  onThisPage: string;
};

const copyFor = (language: Language): PageCopy => {
  if (language === "he") {
    return {
      eyebrow: "L-STUDIO / פריסטי EXCLUSIVE",
      title: "שישה עשר סגנונות.",
      titleEm: "כלול ב Pro.",
      intro: "גרסה 1.20 בחנות Google Play כוללת 128 פריסטי סאונד Exclusive. שישה עשר סגנונות, שמונה פריסטים בכל עמוד. מי שקונה Pro מקבל את החבילה בלי עלות נוספת, ואין כפתור הורדה. אפשר לערוך כל פריסט. Reset מחזיר את החבילה. פריסט לא משנה את הסולם ולא את ערכי ההרץ.",
      presetsHeading: "פריסטים",
      included: "כלול ב Pro",
      imageAlt: "באנר פריסטי Exclusive",
      back: "חזרה לאתר",
      home: "דף הבית",
      features: "יכולות",
      architecture: "איך זה עובד",
      guide: "מדריך למשתמש",
      privacy: "פרטיות",
      terms: "תנאי שימוש",
      navLabel: "128 פריסטים",
      drumsLabel: "חבילות תופים",
      onThisPage: "בעמוד הזה",
    };
  }
  if (language === "ru") {
    return {
      eyebrow: "L-STUDIO / ПРЕСЕТЫ EXCLUSIVE",
      title: "Шестнадцать стилей.",
      titleEm: "Входит в Pro.",
      intro: "Версия 1.20 в Google Play включает 128 звуковых пресетов Exclusive. Шестнадцать стилей, по восемь пресетов на странице. Кто покупает Pro, получает этот пак без доплаты, и кнопки скачивания нет. Любой пресет можно править. Reset возвращает пак. Пресет не меняет строй клавиатуры и герцы клавиш.",
      presetsHeading: "Пресеты",
      included: "Входит в Pro",
      imageAlt: "Баннер пресетов Exclusive",
      back: "Вернуться на сайт",
      home: "Главная",
      features: "Возможности",
      architecture: "Как это работает",
      guide: "Руководство",
      privacy: "Приватность",
      terms: "Условия",
      navLabel: "128 пресетов",
      drumsLabel: "Ударные паки",
      onThisPage: "На этой странице",
    };
  }
  if (language === "ar") {
    return {
      eyebrow: "L-STUDIO / إعدادات EXCLUSIVE",
      title: "ستة عشر أسلوباً.",
      titleEm: "مع Pro.",
      intro: "يتضمن الإصدار 1.20 على Google Play ‏128 إعداد صوت Exclusive. ستة عشر أسلوباً، وثمانية إعدادات في كل صفحة. من يشتري Pro يحصل على الحزمة بلا تكلفة إضافية، ولا يوجد زر تنزيل. يمكن تعديل أي إعداد. Reset يعيد الحزمة. الإعداد لا يغيّر سلم لوحة المفاتيح ولا قيم الهرتز.",
      presetsHeading: "الإعدادات",
      included: "مع Pro",
      imageAlt: "بانر إعدادات Exclusive",
      back: "العودة إلى الموقع",
      home: "الرئيسية",
      features: "المزايا",
      architecture: "كيف يعمل",
      guide: "دليل المستخدم",
      privacy: "الخصوصية",
      terms: "الشروط",
      navLabel: "128 إعداداً",
      drumsLabel: "حزم الطبول",
      onThisPage: "في هذه الصفحة",
    };
  }
  return {
    eyebrow: "L-STUDIO / EXCLUSIVE PRESETS",
    title: "Sixteen styles.",
    titleEm: "Included with Pro.",
    intro: "Version 1.20 on Google Play includes 128 Exclusive sound presets. Sixteen styles, eight presets on each page. Whoever buys Pro gets this pack at no extra cost, and there is no download button. You can edit any preset. Reset restores the pack. A preset does not change the keyboard scale or the Hz of the keys.",
    presetsHeading: "Presets",
    included: "Included with Pro",
    imageAlt: "Exclusive preset banner",
    back: "Back to site",
    home: "Home",
    features: "Features",
    architecture: "How it works",
    guide: "User guide",
    privacy: "Privacy",
    terms: "Terms",
    navLabel: "128 presets",
    drumsLabel: "Drum packs",
    onThisPage: "On this page",
  };
};

function banner(file: string) {
  const base = `${import.meta.env.BASE_URL}assets/exclusive-presets/${file}`;
  return { jpg: `${base}.jpg`, webp: `${base}.webp` };
}

export default function ExclusivePresets() {
  const { language, isRtl } = useLanguage();
  const [text, setText] = useState<PageCopy>(() => copyFor(language));

  useEffect(() => {
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, []);

  useEffect(() => {
    setText(copyFor(language));
  }, [language]);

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
          {GROUPS.map((group) => (
            <div className="exclusive-presets-group" id={`exclusive-presets-${group.id}`} key={group.id}>
              <h2 dir="ltr">{group.name}</h2>
              {group.styles.map((style) => {
                const media = banner(style.file);
                return (
                  <article className="factory64-card" id={`exclusive-presets-${style.id}`} key={style.id}>
                    <figure className="factory64-card-media" dir="ltr">
                      <picture>
                        <source srcSet={media.webp} type="image/webp" />
                        <img
                          src={media.jpg}
                          alt={`${style.name}. ${text.imageAlt}`}
                          width={810}
                          height={180}
                          loading={style.id === "classic" ? "eager" : "lazy"}
                          decoding="async"
                        />
                      </picture>
                    </figure>
                    <div className="exclusive-card-body">
                      <div className="exclusive-card-head">
                        <h3 dir="ltr">{style.name}</h3>
                        <span className="exclusive-badge">{text.included}</span>
                      </div>
                      <p className="exclusive-meta" dir="ltr">8 PRESETS · {group.name.toUpperCase()}</p>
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
          <span className="footer-copy">© 2026 L Studio / BUILT FOR SOUND</span>
        </div>
      </footer>
    </div>
  );
}
