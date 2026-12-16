import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { Language } from "@/contexts/LanguageContext";
import { BidiText } from "@/components/BidiText";
import soundGuideJson from "@shared/sound-guide.json";

export type SoundGuideSlide = { id: string; title: string; text: string; open: string; alt: string };
export type SoundGuideCopy = {
  kicker: string;
  title: string;
  body: string;
  openLabel: string;
  enlarge: string;
  close: string;
  prev: string;
  next: string;
  carousels: { title: string; slides: SoundGuideSlide[] }[];
};

const SOUND_GUIDE_VER = soundGuideJson.version;
export const soundGuideDefaults = soundGuideJson.languages as Record<Language, SoundGuideCopy>;

function slideUrl(language: Language, id: string, size: "w540" | "w1080", ext: "webp" | "jpg") {
  return `${import.meta.env.BASE_URL}assets/sound-guide/${language}/${id}-${size}.${ext}?v=${SOUND_GUIDE_VER}`;
}

function Headline({ text }: { text: string }) {
  const words = text.trim().split(" ").filter(Boolean);
  if (words.length < 2) return <em>{text}</em>;
  return (
    <>
      {words.slice(0, -1).join(" ")} <em>{words[words.length - 1]}</em>
    </>
  );
}

export default function SoundGuide({
  copy,
  language,
  isRtl,
  embedded = false,
}: {
  copy: SoundGuideCopy;
  language: Language;
  isRtl: boolean;
  /** Inside an update card the guide sits under that card's heading, so its titles step down. */
  embedded?: boolean;
}) {
  const slides = copy.carousels.flatMap((group) => group.slides);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastTrigger = useRef<HTMLElement | null>(null);

  const close = useCallback(() => {
    setOpenIndex(null);
    lastTrigger.current?.focus();
  }, []);
  const step = useCallback(
    (delta: number) => setOpenIndex((index) => (index === null ? index : (index + delta + slides.length) % slides.length)),
    [slides.length],
  );

  useEffect(() => {
    if (openIndex === null) return;
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") step(isRtl ? -1 : 1);
      if (event.key === "ArrowLeft") step(isRtl ? 1 : -1);
    };
    document.addEventListener("keydown", onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
    };
  }, [openIndex, close, step, isRtl]);

  const active = openIndex === null ? null : slides[openIndex];
  let position = 0;
  const TitleTag = embedded ? "h4" : "h2";
  const GroupTag = embedded ? "h5" : "h3";
  const WindowTag = embedded ? "h6" : "h4";
  const guide = (
    <>
      <div className="sound-guide-head">
        <span className="kicker">{copy.kicker}</span>
        <TitleTag id="sound-guide-title" className="sound-guide-title"><Headline text={copy.title} /></TitleTag>
        <p><BidiText text={copy.body} language={language} rtl={isRtl} /></p>
      </div>
      {copy.carousels.map((group) => (
        <div className="sound-guide-group" key={group.title}>
          <GroupTag className="sound-guide-group-title">{group.title}</GroupTag>
          <ol className="sound-guide-row">
            {group.slides.map((slide) => {
              const index = position++;
              return (
                <li className="sound-guide-card" key={slide.id}>
                  <button
                    type="button"
                    className="sound-guide-shot"
                    aria-label={`${copy.enlarge}: ${slide.title}`}
                    onClick={(event) => {
                      lastTrigger.current = event.currentTarget;
                      setOpenIndex(index);
                    }}
                  >
                    <picture>
                      <source
                        type="image/webp"
                        srcSet={`${slideUrl(language, slide.id, "w540", "webp")} 540w, ${slideUrl(language, slide.id, "w1080", "webp")} 1080w`}
                        sizes="(max-width: 760px) 84vw, (max-width: 1280px) 31vw, 400px"
                      />
                      <img src={slideUrl(language, slide.id, "w1080", "jpg")} alt={slide.alt} width={1080} height={1350} loading="lazy" decoding="async" />
                    </picture>
                  </button>
                  <div className="sound-guide-caption">
                    <WindowTag className="sound-guide-window" dir="ltr">{slide.title}</WindowTag>
                    <p><BidiText text={slide.text} language={language} rtl={isRtl} /></p>
                    <p className="sound-guide-open">
                      <span>{copy.openLabel}:</span> <BidiText text={slide.open} language={language} rtl={isRtl} />
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      ))}
    </>
  );

  return (
    <section className={`sound-guide-section${embedded ? " sound-guide-section--embed" : ""}`} id="sound-guide" dir={isRtl ? "rtl" : "ltr"} aria-labelledby="sound-guide-title">
      {embedded ? guide : <div className="container">{guide}</div>}

      {active && (
        <div className="sound-guide-lightbox" role="dialog" aria-modal="true" aria-label={active.title} onClick={close}>
          <div className="sound-guide-lightbox-inner" onClick={(event) => event.stopPropagation()}>
            <button ref={closeRef} type="button" className="sound-guide-close" aria-label={copy.close} onClick={close}><X size={22} /></button>
            <button type="button" className="sound-guide-nav sound-guide-nav--prev" aria-label={copy.prev} onClick={() => step(-1)}>{isRtl ? <ChevronRight size={26} /> : <ChevronLeft size={26} />}</button>
            <picture>
              <source type="image/webp" srcSet={slideUrl(language, active.id, "w1080", "webp")} />
              <img src={slideUrl(language, active.id, "w1080", "jpg")} alt={active.alt} width={1080} height={1350} />
            </picture>
            <button type="button" className="sound-guide-nav sound-guide-nav--next" aria-label={copy.next} onClick={() => step(1)}>{isRtl ? <ChevronLeft size={26} /> : <ChevronRight size={26} />}</button>
          </div>
        </div>
      )}
    </section>
  );
}
