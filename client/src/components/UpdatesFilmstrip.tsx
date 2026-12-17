import { useEffect, useRef, useState, type CSSProperties, type ReactNode, type Ref } from "react";
import { Link } from "wouter";

/** English for every language. The posters are the English set. */
const SLIDES: { src: string; alt: string }[] = [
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
    src: "/assets/updates/121/04-see-the-sounds.jpg",
    alt: "See the sounds. Every frequency you play draws a different shape.",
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

const CAPTION = "Coming soon on Google Play";
const PIXELS_PER_SECOND = 36;

function copyCount(groupWidth: number, viewportWidth: number) {
  if (groupWidth <= 0) return 2;
  return Math.max(2, Math.ceil(viewportWidth / groupWidth) + 1);
}

function assetUrl(path: string) {
  return `${import.meta.env.BASE_URL}${path.replace(/^\//, "")}`;
}

const UPDATE_HREF = "/updates#app-1-21";

function UpdateLink({
  className,
  href,
  tabIndex,
  children,
}: {
  className: string;
  href: string;
  tabIndex?: number;
  children: ReactNode;
}) {
  if (href.startsWith("#")) {
    return (
      <a className={className} href={href} tabIndex={tabIndex}>
        {children}
      </a>
    );
  }
  return (
    <Link className={className} href={href} tabIndex={tabIndex}>
      {children}
    </Link>
  );
}

function SlideGroup({ clone, groupRef, href }: { clone?: boolean; groupRef?: Ref<HTMLDivElement>; href: string }) {
  return (
    <div
      className={`updates-filmstrip__group${clone ? " updates-filmstrip__group--clone" : ""}`}
      aria-hidden={clone ? true : undefined}
      ref={groupRef}
    >
      {SLIDES.map((slide) => (
        <UpdateLink className="updates-filmstrip__slide" href={href} key={slide.src} tabIndex={clone ? -1 : undefined}>
          <picture>
            <source srcSet={assetUrl(slide.src.replace(/\.jpe?g$/i, ".webp"))} type="image/webp" />
            <img src={assetUrl(slide.src)} alt={slide.alt} width={1080} height={1920} draggable={false} decoding="async" />
          </picture>
        </UpdateLink>
      ))}
    </div>
  );
}

export default function UpdatesFilmstrip({ href = UPDATE_HREF }: { href?: string }) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const groupRef = useRef<HTMLDivElement>(null);
  const [loop, setLoop] = useState({ shift: 0, copies: 2 });

  useEffect(() => {
    const viewport = viewportRef.current;
    const group = groupRef.current;
    if (!viewport || !group) return;
    const measure = () => {
      const groupWidth = group.getBoundingClientRect().width;
      const viewportWidth = viewport.getBoundingClientRect().width;
      if (groupWidth <= 0) return;
      const shift = Math.round(groupWidth * 100) / 100;
      const copies = copyCount(shift, viewportWidth);
      setLoop((prev) => {
        if (prev.copies === copies && Math.abs(prev.shift - shift) < 0.5) return prev;
        return { shift, copies };
      });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(viewport);
    observer.observe(group);
    return () => observer.disconnect();
  }, []);

  const ready = loop.shift > 0;
  const duration = ready ? Math.max(28, loop.shift / PIXELS_PER_SECOND) : 48;
  const style = {
    "--updates-filmstrip-duration": `${duration.toFixed(2)}s`,
    "--updates-filmstrip-shift": `${ready ? loop.shift : 0}px`,
  } as CSSProperties;

  return (
    <section
      className={`updates-filmstrip${ready ? " updates-filmstrip--ready" : ""}`}
      dir="ltr"
      style={style}
      aria-label={CAPTION}
    >
      <UpdateLink className="updates-filmstrip__caption" href={href}>
        {CAPTION}
      </UpdateLink>
      <div className="updates-filmstrip__viewport" ref={viewportRef}>
        <div className="updates-filmstrip__track">
          {Array.from({ length: ready ? loop.copies : 2 }, (_, index) => (
            <SlideGroup key={index} clone={index > 0} href={href} groupRef={index === 0 ? groupRef : undefined} />
          ))}
        </div>
      </div>
    </section>
  );
}
