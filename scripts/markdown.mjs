// After `astro build`: a Markdown copy of every page, for AI agents and other
// readers that want the text without the layout. Each page's <main> becomes
// index.md next to its index.html (/features/ -> /features/index.md); nginx
// serves it to requests that ask for text/markdown (deploy/nginx.conf).
// llms-full.txt joins them all, after llms.txt's summary.
//
// The converter only knows the markup this site writes: Astro's output is
// well formed, so a small tag tokenizer is enough and no dependency is needed.

import { readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const DIST = new URL("../dist/", import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1");
const SITE = "https://calmboot.com";
/** The pages, in the order llms-full.txt gives them: the sitemap's list, read from the built sitemap.xml. */
const PAGES = [...(await readFile(join(DIST, "sitemap.xml"), "utf8")).matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) =>
  m[1].slice(SITE.length),
);

const VOID = new Set(["area", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source", "track", "wbr"]);
/** Drawn, not read: dropped with everything inside. */
const SKIP = new Set(["script", "style", "svg", "template", "noscript", "button", "picture", "canvas"]);
const BLOCK = new Set([
  "div", "section", "article", "header", "footer", "nav", "aside", "figure", "figcaption", "main",
  "p", "details", "summary", "dl", "table", "form", "fieldset", "blockquote",
]);

const ENTITIES = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", middot: "·", mdash: "—", ndash: "–", hellip: "…", rarr: "→", larr: "←", times: "×", copy: "©" };
const decode = (s) =>
  s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e) =>
    e[0] === "#" ? String.fromCodePoint(e[1] === "x" || e[1] === "X" ? parseInt(e.slice(2), 16) : +e.slice(1)) : ENTITIES[e] ?? m,
  );

/** The tag tree of an HTML fragment. */
function parse(html) {
  const root = { tag: "#root", attrs: {}, children: [] };
  const stack = [root];
  const re = /<!--[\s\S]*?-->|<(\/?)([a-zA-Z][a-zA-Z0-9-]*)((?:\s+[^\s=/>]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+))?)*)\s*(\/?)>|([^<]+|<)/g;
  for (const m of html.matchAll(re)) {
    const top = stack[stack.length - 1];
    if (m[5] !== undefined) {
      top.children.push({ text: decode(m[5]) });
    } else if (m[2]) {
      const tag = m[2].toLowerCase();
      if (m[1]) {
        const at = stack.findLastIndex((n) => n.tag === tag);
        if (at > 0) stack.length = at;
        continue;
      }
      const attrs = {};
      for (const a of m[3].matchAll(/([^\s=/>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g)) {
        attrs[a[1].toLowerCase()] = decode(a[2] ?? a[3] ?? a[4] ?? "");
      }
      const node = { tag, attrs, children: [] };
      top.children.push(node);
      if (!VOID.has(tag) && !m[4]) stack.push(node);
    }
  }
  return root;
}

// Hidden tab panels are kept: they hold the text of the tabs a reader would click.
// The breadcrumb repeats the page's title; the front matter already gives its address.
const hiddenFromReaders = (n) =>
  SKIP.has(n.tag) ||
  n.attrs["aria-hidden"] === "true" ||
  ("hidden" in n.attrs && n.attrs.role !== "tabpanel") ||
  (n.tag === "nav" && n.attrs["aria-label"] === "Breadcrumb");

const absolute = (href) => (href.startsWith("/") ? SITE + href : href);

/** Inline Markdown of a node's children, whitespace collapsed. */
function inline(node) {
  let out = "";
  let prev = null;
  for (const c of node.children) {
    // Two elements with nothing between them are cells of a layout
    // ("Spotify<b>212 MB</b>" reads as "Spotify 212 MB"), not one word.
    if (c.text === undefined && hiddenFromReaders(c)) continue;
    const before = prev;
    prev = c;
    if (c.tag && before?.tag && /\S$/.test(out)) out += " ";
    // And text followed straight by a note in a <small> or <span>: "OneDrive<span>Came back…</span>".
    if ((c.tag === "small" || c.tag === "span") && before?.text !== undefined && /[\p{L}\p{N}]$/u.test(out)) out += " ";
    if (c.text !== undefined) {
      // The same for a label followed straight by its text: "<span>Safe</span>to pause".
      if (before?.tag && /^[\p{L}\p{N}]/u.test(c.text) && /[\p{L}\p{N}*]$/u.test(out)) out += " ";
      out += c.text.replace(/\s+/g, " ");
    }
    else if (c.tag === "br") out += "\n";
    else if (c.tag === "code" || c.tag === "kbd") out += "`" + inline(c).trim() + "`";
    else if (c.tag === "b" || c.tag === "strong") {
      const t = inline(c).trim();
      out += t ? `**${t}**` : "";
    } else if (c.tag === "a") {
      const t = inline(c).trim();
      const href = c.attrs.href ?? "";
      out += !t ? "" : !href || href.startsWith("#") ? t : `[${t}](${absolute(href)})`;
    } else if (c.tag === "img") {
      if (c.attrs.alt) out += `![${c.attrs.alt}](${absolute(c.attrs.src ?? "")})`;
    } else out += inline(c);
  }
  return out;
}

const hasBlocks = (node) =>
  node.children.some((c) => c.tag && !hiddenFromReaders(c) && (BLOCK.has(c.tag) || /^(h[1-6]|ul|ol|li|pre|table|dl|img)$/.test(c.tag) || hasBlocks(c)));

const para = (s) => {
  const t = s.replace(/[ \t]+/g, " ").replace(/ *\n */g, "\n").trim();
  return t ? `\n\n${t}\n\n` : "";
};

/** Block Markdown of a node's children. */
function blocks(node, depth = 0) {
  let out = "";
  let run = { children: [] };
  const flush = () => {
    out += para(inline(run));
    run = { children: [] };
  };
  for (const c of node.children) {
    if (c.text !== undefined || (!hiddenFromReaders(c) && !BLOCK.has(c.tag) && !/^(h[1-6]|ul|ol|pre|table|dl|hr|li)$/.test(c.tag) && !hasBlocks(c))) {
      run.children.push(c);
      continue;
    }
    flush();
    if (hiddenFromReaders(c)) continue;
    out += block(c, depth);
  }
  flush();
  return out;
}

function block(c, depth) {
  const h = /^h([1-6])$/.exec(c.tag);
  if (h) return para("#".repeat(+h[1]) + " " + inline(c).trim());
  switch (c.tag) {
    case "hr":
      return "\n\n---\n\n";
    case "pre":
      return `\n\n\`\`\`\n${textOf(c).replace(/^\n|\n$/g, "")}\n\`\`\`\n\n`;
    case "summary":
      return para(`**${inline(c).trim()}**`);
    case "ul":
    case "ol": {
      let i = 0;
      const items = c.children
        .filter((li) => li.tag === "li" && !hiddenFromReaders(li))
        .map((li) => {
          const mark = c.tag === "ol" ? `${++i}. ` : "- ";
          const body = (hasBlocks(li) ? blocks(li, depth + 1) : inline(li)).trim().replace(/\n{3,}/g, "\n\n");
          return mark + body.replace(/\n/g, "\n" + " ".repeat(mark.length));
        });
      return items.length ? `\n\n${items.join("\n")}\n\n` : "";
    }
    case "dl": {
      const lines = [];
      const walk = (n) => {
        for (const x of n.children) {
          if (!x.tag || hiddenFromReaders(x)) continue;
          if (x.tag === "dt") lines.push(`- **${inline(x).trim()}**`);
          else if (x.tag === "dd") lines[lines.length - 1] = (lines[lines.length - 1] ?? "-") + ": " + inline(x).trim();
          else walk(x);
        }
      };
      walk(c);
      return lines.length ? `\n\n${lines.join("\n")}\n\n` : "";
    }
    case "table": {
      const rows = [];
      let head = false;
      const walk = (n) => {
        for (const x of n.children) {
          if (!x.tag || hiddenFromReaders(x)) continue;
          if (x.tag === "tr") {
            const cells = x.children.filter((td) => td.tag === "td" || td.tag === "th");
            if (rows.length === 0) head = cells.every((td) => td.tag === "th");
            rows.push("| " + cells.map((td) => inline(td).trim().replace(/\|/g, "\\|").replace(/\n/g, " ")).join(" | ") + " |");
          } else walk(x);
        }
      };
      walk(c);
      if (!rows.length) return "";
      const cols = rows[0].split(" | ").length;
      const sep = "| " + Array(cols).fill("---").join(" | ") + " |";
      if (head) rows.splice(1, 0, sep);
      else rows.unshift("| " + Array(cols).fill(" ").join(" | ") + " |", sep);
      return `\n\n${rows.join("\n")}\n\n`;
    }
    default:
      return blocks(c, depth);
  }
}

const textOf = (n) => (n.text !== undefined ? n.text : hiddenFromReaders(n) ? "" : n.children.map(textOf).join(""));

function toMarkdown(html, url) {
  const title = decode(/<title>([\s\S]*?)<\/title>/.exec(html)?.[1] ?? "").trim();
  const description = decode(/<meta name="description" content="([^"]*)"/.exec(html)?.[1] ?? "");
  const main = /<main\b[^>]*>([\s\S]*)<\/main>/.exec(html)?.[1] ?? "";
  const body = blocks(parse(main)).replace(/[ \t]+\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim();
  return `---\ntitle: ${JSON.stringify(title)}\ndescription: ${JSON.stringify(description)}\nurl: ${url}\n---\n\n${body}\n`;
}

const pages = [];
for (const page of PAGES) {
  const dir = join(DIST, page);
  const html = await readFile(join(dir, "index.html"), "utf8");
  const md = toMarkdown(html, SITE + page);
  await writeFile(join(dir, "index.md"), md);
  pages.push(md);
}
const summary = await readFile(join(DIST, "llms.txt"), "utf8");
await writeFile(join(DIST, "llms-full.txt"), [summary.trim(), ...pages.map((p) => p.trim())].join("\n\n") + "\n");
console.log(`markdown: ${pages.length} pages, llms-full.txt`);
