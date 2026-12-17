import { useEffect, useRef, type ReactNode } from "react";
import { Link } from "wouter";
import { playStoreUrl } from "@/components/PlayStoreBadge";
import { useLanguage, type Language } from "@/contexts/LanguageContext";

/** English for every language. The posters are the English set. */
const SLIDES: { src: string; alt: string }[] = [
  {
    src: "/assets/updates/121/04-see-the-sounds.jpg",
    alt: "See the sounds. Every frequency you play draws a different shape.",
  },
  {
    src: "/assets/updates/121/01-space-pad-and-vinyl.jpg",
    alt: "Space Pad and Vinyl Record. Two pad pages: the live performance pad and the vinyl record.",
  },
  {
    src: "/assets/updates/121/02-design-your-sounds.jpg",
    alt: "Design your sounds. Amp envelope, unison, the Sound window, and an EQ for each wave.",
  },
  {
    src: "/assets/updates/121/03-drums-by-style.jpg",
    alt: "Drums built by style. 16 styles, and Random builds a beat for the style you pick.",
  },
  {
    src: "/assets/updates/121/05-looper-and-mic.jpg",
    alt: "Looper and Mic. Record, loop and sing, with lyrics on screen.",
  },
  {
    src: "/assets/updates/121/06-analog-mixer.jpg",
    alt: "Analog Mixer. Mix drums, looper, mic and keys, then master the song.",
  },
  {
    src: "/assets/updates/121/07-twenty-sound-fx-worlds.jpg",
    alt: "20 effect worlds. Up to four at once.",
  },
  {
    src: "/assets/updates/121/08-scales-and-presets.jpg",
    alt: "Tune every key. Scales, 64 Factory presets and 128 Exclusive presets.",
  },
];

const CAPTION: Record<Language, { soon: string; now: string }> = {
  he: { soon: "בקרוב: גרסה 1.21", now: "גרסה 1.20 זמינה עכשיו בחנות" },
  en: { soon: "Coming soon: version 1.21", now: "Version 1.20 is available now in the store" },
  ru: { soon: "Скоро: версия 1.21", now: "Версия 1.20 уже доступна в магазине" },
  ar: { soon: "قريباً: الإصدار 1.21", now: "الإصدار 1.20 متاح الآن في المتجر" },
};
const UPDATE_HREF = "/updates#app-1-21";
const DRAG_THRESHOLD = 6;

function assetUrl(path: string) {
  return `${import.meta.env.BASE_URL}${path.replace(/^\//, "")}`;
}

function UpdateLink({
  className,
  href,
  children,
}: {
  className: string;
  href: string;
  children: ReactNode;
}) {
  if (href.startsWith("#")) {
    return (
      <a className={className} href={href}>
        {children}
      </a>
    );
  }
  return (
    <Link className={className} href={href}>
      {children}
    </Link>
  );
}

export default function UpdatesFilmstrip({ href = UPDATE_HREF }: { href?: string }) {
  const { language, isRtl } = useLanguage();
  const caption = CAPTION[language];
  const viewportRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    let startX = 0;
    let startScroll = 0;
    let dragging = false;
    let suppressClick = false;

    const onPointerDown = (event: PointerEvent) => {
      if (event.button !== 0) return;
      dragging = true;
      suppressClick = false;
      startX = event.clientX;
      startScroll = viewport.scrollLeft;
    };

    const onPointerMove = (event: PointerEvent) => {
      if (!dragging) return;
      const dx = event.clientX - startX;
      if (!suppressClick && Math.abs(dx) < DRAG_THRESHOLD) return;
      suppressClick = true;
      viewport.classList.add("is-dragging");
      viewport.scrollLeft = startScroll - dx;
    };

    const onPointerUp = () => {
      dragging = false;
      viewport.classList.remove("is-dragging");
      if (!suppressClick) return;
      window.setTimeout(() => {
        suppressClick = false;
      }, 0);
    };

    const onClick = (event: MouseEvent) => {
      if (!suppressClick) return;
      event.preventDefault();
      event.stopPropagation();
      suppressClick = false;
    };

    viewport.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("pointercancel", onPointerUp);
    viewport.addEventListener("click", onClick, true);
    return () => {
      viewport.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
      viewport.removeEventListener("click", onClick, true);
    };
  }, []);

  return (
    <section className="updates-filmstrip" dir="ltr" aria-label={`${caption.soon}. ${caption.now}`}>
      <p className="updates-filmstrip__caption" dir={isRtl ? "rtl" : "ltr"}>
        <UpdateLink className="updates-filmstrip__caption-link" href={href}>
          {caption.soon}
        </UpdateLink>
        <a className="updates-filmstrip__caption-link updates-filmstrip__store" href={playStoreUrl(language)} target="_blank" rel="noopener">
          {caption.now}
        </a>
      </p>
      <div className="updates-filmstrip__viewport" ref={viewportRef}>
        <div className="updates-filmstrip__track">
          {SLIDES.map((slide) => (
            <UpdateLink className="updates-filmstrip__slide" href={href} key={slide.src}>
              <picture>
                <source srcSet={assetUrl(slide.src.replace(/\.jpe?g$/i, ".webp"))} type="image/webp" />
                <img src={assetUrl(slide.src)} alt={slide.alt} width={1080} height={1920} draggable={false} decoding="async" />
              </picture>
            </UpdateLink>
          ))}
        </div>
      </div>
    </section>
  );
}
