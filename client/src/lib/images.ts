import manifestJson from "@/generated/images.json";

type Variant = [width: number, path: string, version: string];
type Entry = { w: number; h: number; v: string; webp: Variant[]; orig: Variant[] };

const manifest = manifestJson as unknown as Record<string, Entry>;

export type Picture = {
  /** Largest version in the original format, for <img src>. */
  src: string;
  /** Largest webp version, when there is one. */
  webp?: string;
  /** srcset strings with width descriptors. */
  srcSet?: string;
  webpSet?: string;
  width?: number;
  height?: number;
};

const normalize = (path: string) => (path.startsWith("assets/") ? `/${path}` : path);

export function assetUrl(path: string, version?: string): string {
  if (/^https?:/.test(path)) return path;
  const url = encodeURI(`${import.meta.env.BASE_URL}${normalize(path).replace(/^\//, "")}`);
  return version ? `${url}?v=${version}` : url;
}

const variantSet = (variants: Variant[]) =>
  variants.map(([width, path, version]) => `${assetUrl(path, version)} ${width}w`).join(", ");

/** Size and responsive versions of an image chosen in the CMS (see scripts/build-content.ts). */
export function picture(path: string | undefined): Picture {
  if (!path) return { src: "" };
  const entry = manifest[normalize(path)];
  if (!entry) return { src: assetUrl(path) };
  const largestWebp = entry.webp[entry.webp.length - 1];
  return {
    src: assetUrl(path, entry.v),
    webp: largestWebp && assetUrl(largestWebp[1], largestWebp[2]),
    srcSet: entry.orig.length > 1 ? variantSet(entry.orig) : undefined,
    webpSet: largestWebp ? variantSet(entry.webp) : undefined,
    width: entry.w,
    height: entry.h,
  };
}
