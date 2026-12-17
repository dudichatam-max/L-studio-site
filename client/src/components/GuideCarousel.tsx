import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Language } from "@/contexts/LanguageContext";

export type GuideCarouselSlide = {
  text: string;
  img?: string;
  alt?: string;
  size?: [number, number];
};

const chrome: Record<Language, { region: string; prev: string; next: string; slide: string }> = {
  he: { region: "קרוסלה", prev: "השקופית הקודמת", next: "השקופית הבאה", slide: "שקופית {n} מתוך {total}" },
  en: { region: "Carousel", prev: "Previous slide", next: "Next slide", slide: "Slide {n} of {total}" },
  ru: { region: "Карусель", prev: "Предыдущий слайд", next: "Следующий слайд", slide: "Слайд {n} из {total}" },
  ar: { region: "عرض", prev: "الشريحة السابقة", next: "الشريحة التالية", slide: "الشريحة {n} من {total}" },
};

const fmt = (tpl: string, n: number, total: number) => tpl.replace("{n}", String(n)).replace("{total}", String(total));

function mediaUrl(path: string) {
  return `${import.meta.env.BASE_URL}${path.replace(/^\//, "")}`;
}

/** One guide topic shown as a swipeable set of slides, with arrows, dots, and keyboard. */
export default function GuideCarousel({
  slides,
  label,
  language,
  isRtl,
  className,
}: {
  slides: GuideCarouselSlide[];
  label: string;
  language: Language;
  isRtl: boolean;
  className?: string;
}) {
  const total = slides.length;
  const labels = chrome[language];
  const trackRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const indexRef = useRef(0);
  const raf = useRef(0);
  const sign = isRtl ? -1 : 1;
  indexRef.current = index;

  const goTo = useCallback(
    (next: number) => {
      const el = trackRef.current;
      if (!el) return;
      const i = Math.max(0, Math.min(total - 1, next));
      const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
      el.scrollTo({ left: sign * i * el.clientWidth, behavior: reduce ? "auto" : "smooth" });
      setIndex(i);
    },
    [sign, total],
  );

  const onScroll = useCallback(() => {
    cancelAnimationFrame(raf.current);
    raf.current = requestAnimationFrame(() => {
      const el = trackRef.current;
      if (!el || !el.clientWidth) return;
      const i = Math.max(0, Math.min(total - 1, Math.round(Math.abs(el.scrollLeft) / el.clientWidth)));
      setIndex((current) => (current === i ? current : i));
    });
  }, [total]);

  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(() => {
      el.scrollTo({ left: sign * indexRef.current * el.clientWidth, behavior: "auto" });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [sign]);

  const onKeyDown = (event: React.KeyboardEvent) => {
    const visual = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!visual) return;
    event.preventDefault();
    goTo(index + visual * sign);
  };

  const current = slides[index];

  return (
    <div className={className ? `guide-carousel ${className}` : "guide-carousel"} dir={isRtl ? "rtl" : "ltr"}>
      {total > 1 ? (
        <div className="guide-carousel__nav">
          <button
            type="button"
            className="guide-carousel__arrow"
            aria-label={labels.prev}
            disabled={index === 0}
            onClick={() => goTo(index - 1)}
          >
            {isRtl ? <ChevronRight size={20} aria-hidden="true" /> : <ChevronLeft size={20} aria-hidden="true" />}
          </button>
          <span className="guide-carousel__count" dir="ltr">{index + 1} / {total}</span>
          <div className="guide-carousel__dots">
            {slides.map((slide, i) => (
              <button
                type="button"
                key={slide.img || `${i}-${slide.text}`}
                className={i === index ? "is-active" : ""}
                aria-label={fmt(labels.slide, i + 1, total)}
                aria-current={i === index ? "true" : undefined}
                onClick={() => goTo(i)}
              >
                <span />
              </button>
            ))}
          </div>
          <button
            type="button"
            className="guide-carousel__arrow"
            aria-label={labels.next}
            disabled={index === total - 1}
            onClick={() => goTo(index + 1)}
          >
            {isRtl ? <ChevronLeft size={20} aria-hidden="true" /> : <ChevronRight size={20} aria-hidden="true" />}
          </button>
        </div>
      ) : null}
      {current ? <p className="guide-carousel__caption" aria-live="polite">{current.text}</p> : null}
      <div className="guide-carousel__stage">
        <div
          className="guide-carousel__track"
          ref={trackRef}
          onScroll={onScroll}
          onKeyDown={onKeyDown}
          tabIndex={0}
          role="group"
          aria-roledescription="carousel"
          aria-label={label || labels.region}
        >
          {slides.map((slide, i) => (
            <figure
              className="guide-carousel__slide"
              key={slide.img || `${i}-${slide.text}`}
              role="group"
              aria-roledescription="slide"
              aria-label={fmt(labels.slide, i + 1, total)}
              aria-hidden={i === index ? undefined : true}
            >
              {slide.img ? (
                <picture>
                  <source type="image/webp" srcSet={mediaUrl(slide.img.replace(/\.jpe?g$/i, ".webp"))} />
                  <img
                    src={mediaUrl(slide.img)}
                    alt={slide.alt || slide.text}
                    width={slide.size?.[0]}
                    height={slide.size?.[1]}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                  />
                </picture>
              ) : (
                <p>{slide.text}</p>
              )}
            </figure>
          ))}
        </div>
      </div>
    </div>
  );
}
