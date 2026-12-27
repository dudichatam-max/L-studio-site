/**
 * Turns the CMS-edited files under content/ into what the site loads:
 *   content.json and client/public/content.json   (runtime copy, same shape as before)
 *   client/src/generated/images.json              (size and variants of every referenced image)
 *   client/public/assets/_gen/                    (variants generated for newly uploaded images)
 * All outputs are git-ignored. Run with `pnpm content`.
 */
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { basename, dirname, extname, join, posix } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { assembleContent, contentFiles, readContentFile } from "./content-files";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const publicDir = join(root, "client", "public");
const generatedDir = join(publicDir, "assets", "_gen");
const IMAGE_PATH = /^\/?assets\/.+\.(jpe?g|png|webp|gif|avif)$/i;
const WIDTH_SUFFIX = /-w?(\d{3,4})$/;

type Variant = [width: number, path: string, version: string];
export type ImageEntry = { w: number; h: number; v: string; webp: Variant[]; orig: Variant[] };

/** Files in root assets/ win over client/public/assets/, the same order the deploy copies them. */
function resolveAsset(publicPath: string): string | null {
  const relative = decodeURIComponent(publicPath.replace(/^\/?assets\//, ""));
  for (const base of [join(root, "assets"), join(publicDir, "assets")]) {
    const file = join(base, relative);
    if (existsSync(file)) return file;
  }
  return null;
}

const hash = (buffer: Buffer) => createHash("sha1").update(buffer).digest("hex").slice(0, 8);

async function thumbnail(file: string) {
  // Shrink-on-load differs per format enough to make identical pictures look different.
  return sharp(file).resize(24, 24, { fit: "fill", fastShrinkOnLoad: false }).flatten({ background: "#000" }).grayscale().raw().toBuffer();
}

/** A sibling file only counts as a variant if it still shows the same picture (not a stale copy of a replaced image). */
async function samePicture(source: Buffer, candidate: string) {
  const other = await thumbnail(candidate);
  let total = 0;
  for (let i = 0; i < source.length; i += 1) total += Math.abs(source[i] - other[i]);
  return total / source.length < 10;
}

const listings = new Map<string, string[]>();
function list(dir: string) {
  let names = listings.get(dir);
  if (!names) {
    names = existsSync(dir) ? readdirSync(dir) : [];
    listings.set(dir, names);
  }
  return names;
}

async function describe(publicPath: string): Promise<ImageEntry | null> {
  const file = resolveAsset(publicPath);
  if (!file) {
    console.warn(`content: missing image ${publicPath}`);
    return null;
  }
  const meta = await sharp(file).metadata();
  const rotated = (meta.orientation ?? 1) >= 5;
  const width = (rotated ? meta.height : meta.width) ?? 0;
  const height = (rotated ? meta.width : meta.height) ?? 0;
  const version = hash(readFileSync(file));
  const ext = extname(file);
  const name = basename(file, ext);
  const stem = name.replace(WIDTH_SUFFIX, "");
  const publicDirPath = posix.dirname("/" + publicPath.replace(/^\//, ""));
  const thumb = await thumbnail(file);

  const webp = new Map<number, Variant>();
  const orig = new Map<number, Variant>();
  const isWebp = ext.toLowerCase() === ".webp";
  (isWebp ? webp : orig).set(width, [width, publicPath, version]);

  const assetDirs = [join(root, "assets"), join(publicDir, "assets")];
  const relativeDir = decodeURIComponent(publicDirPath.replace(/^\/assets\/?/, ""));
  const seen = new Set<string>([basename(file)]);
  for (const assetDir of assetDirs) {
    for (const candidate of list(join(assetDir, relativeDir))) {
      if (seen.has(candidate)) continue;
      const candidateExt = extname(candidate).toLowerCase();
      if (candidateExt !== ".webp" && candidateExt !== ext.toLowerCase()) continue;
      const candidateName = basename(candidate, extname(candidate));
      const suffix = WIDTH_SUFFIX.exec(candidateName);
      const sameName = candidateName === name;
      const sibling = candidateName === stem || (suffix !== null && candidateName.replace(WIDTH_SUFFIX, "") === stem);
      if (!sameName && !sibling) continue;
      const candidateFile = join(assetDir, relativeDir, candidate);
      const info = await sharp(candidateFile).metadata();
      const candidateWidth = info.width ?? 0;
      if (!sameName && suffix && Number(suffix[1]) !== candidateWidth) continue;
      if (candidateWidth > width || Math.abs(candidateWidth / (info.height ?? 1) - width / height) > 0.02 * (width / height)) continue;
      if (!(await samePicture(thumb, candidateFile))) continue;
      seen.add(candidate);
      const variant: Variant = [candidateWidth, `${publicDirPath}/${candidate}`, hash(readFileSync(candidateFile))];
      const target = candidateExt === ".webp" ? webp : orig;
      if (!target.has(candidateWidth)) target.set(candidateWidth, variant);
    }
  }

  if (!webp.has(width) && meta.format !== "gif" && meta.format !== "svg") {
    const output = `${version}.webp`;
    const outputFile = join(generatedDir, output);
    if (!existsSync(outputFile)) await sharp(file).rotate().webp({ quality: 84 }).toFile(outputFile);
    webp.set(width, [width, `/assets/_gen/${output}`, version]);
  }

  const sorted = (map: Map<number, Variant>) => [...map.values()].sort((a, b) => a[0] - b[0]);
  return { w: width, h: height, v: version, webp: sorted(webp), orig: sorted(orig) };
}

function collectImagePaths(value: unknown, images: Set<string>) {
  if (typeof value === "string") {
    if (IMAGE_PATH.test(value)) images.add(value);
  } else if (value && typeof value === "object") {
    Object.values(value).forEach(item => collectImagePaths(item, images));
  }
}

async function main() {
  const content = assembleContent(root);
  const json = JSON.stringify(content, null, 1) + "\n";
  writeFileSync(join(root, "content.json"), json);
  writeFileSync(join(publicDir, "content.json"), json);

  const images = new Set<string>();
  const files = contentFiles(root);
  for (const file of files) collectImagePaths(readContentFile(root, file), images);

  mkdirSync(generatedDir, { recursive: true });
  const queue = [...images].sort();
  const entries: Record<string, ImageEntry> = {};
  await Promise.all(
    Array.from({ length: 8 }, async () => {
      for (let path = queue.pop(); path; path = queue.pop()) {
        const entry = await describe(path).catch(error => {
          console.warn(`content: could not read ${path}: ${error instanceof Error ? error.message : error}`);
          return null;
        });
        if (entry) entries[path] = entry;
      }
    }),
  );

  const ordered = Object.fromEntries(Object.keys(entries).sort().map(key => [key, entries[key]]));
  mkdirSync(join(root, "client", "src", "generated"), { recursive: true });
  writeFileSync(join(root, "client", "src", "generated", "images.json"), JSON.stringify(ordered));
  console.log(`content: ${files.length} files, ${images.size} images`);
}

main().catch(error => {
  console.error(error);
  process.exit(1);
});
