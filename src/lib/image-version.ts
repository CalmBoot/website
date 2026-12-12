// In `astro dev` an optimized image's address names only the source file and
// the size, and the dev server tells the browser to keep it for a year: a new
// screenshot under the same name would stay hidden behind the old one. In dev,
// add a short hash of the file's contents to the address. A build names its
// files by content already, so this does nothing there.
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import type { ImageMetadata } from "astro";

export function versioner(src: ImageMetadata): (url: string) => string {
  if (!import.meta.env.DEV) return (url) => url;
  const path = /\/@fs\/([^?]+)/.exec(src.src)?.[1];
  if (!path) return (url) => url;
  let v: string;
  try {
    v = createHash("sha1").update(readFileSync(decodeURIComponent(path))).digest("hex").slice(0, 10);
  } catch {
    return (url) => url;
  }
  return (url) => `${url}${url.includes("?") ? "&" : "?"}v=${v}`;
}
