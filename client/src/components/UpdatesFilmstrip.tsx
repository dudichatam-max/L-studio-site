import { useEffect, useRef, type ReactNode } from "react";
import { Link } from "wouter";
import { useLanguage } from "@/contexts/LanguageContext";
import { picture } from "@/lib/images";
import filmstrip from "@content/home/filmstrip.json";

const DRAG_THRESHOLD = 6;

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

export default function UpdatesFilmstrip({ href: hrefOverride }: { href?: string }) {
  const { language } = useLanguage();
  const { caption, slides, href: defaultHref } = filmstrip[language];
  const href = hrefOverride ?? defaultHref;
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
    <section className="updates-filmstrip" dir="ltr" aria-label={caption}>
      <p className="updates-filmstrip__caption">{caption}</p>
      <div className="updates-filmstrip__viewport" ref={viewportRef}>
        <div className="updates-filmstrip__track">
          {slides.map((slide, index) => {
            const image = picture(slide.image);
            return (
              <UpdateLink className="updates-filmstrip__slide" href={href} key={`${index}-${slide.image}`}>
                <picture>
                  <source srcSet={image.webp} type="image/webp" />
                  <img src={image.src} alt={slide.alt} width={image.width} height={image.height} draggable={false} decoding="async" />
                </picture>
              </UpdateLink>
            );
          })}
        </div>
      </div>
    </section>
  );
}
