import fs from "node:fs";
import path from "node:path";
import { Marked } from "marked";

export type Post = {
  slug: string;
  title: string;
  date: string;
  description: string;
  source?: string;
  sourceUrl?: string;
  enUrl?: string;
  minutes: number;
  html: string;
};

const dir = path.join(process.cwd(), "content", "blog");
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

const md = new Marked({
  gfm: true,
  renderer: {
    image({ href, text }) {
      return `<img src="${esc(href)}" alt="${esc(text)}" loading="lazy" />`;
    },
    link({ href, tokens }) {
      const ext = /^https?:/.test(href) ? ' target="_blank" rel="noopener noreferrer"' : "";
      return `<a href="${esc(href)}"${ext}>${this.parser.parseInline(tokens)}</a>`;
    },
  },
});

function read(file: string): Post {
  const raw = fs.readFileSync(path.join(dir, file), "utf8").replace(/\r\n/g, "\n");
  const m = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) throw new Error(`В ${file} нет заголовка между строками ---`);
  const meta: Record<string, string> = {};
  for (const line of m[1].split("\n")) {
    const i = line.indexOf(":");
    if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim().replace(/^"(.*)"$/, "$1");
  }
  if (!meta.title || !/^\d{4}-\d{2}-\d{2}$/.test(meta.date ?? "")) throw new Error(`В ${file} нужны title и date в формате ГГГГ-ММ-ДД`);
  const body = m[2];
  const first = body.split(/\n\s*\n/).map((p) => p.trim()).find((p) => p && !/^[#>]|^!\[/.test(p)) ?? "";
  const plain = first.replace(/\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/[*_`]/g, "");
  return {
    slug: file.replace(/\.md$/, ""),
    title: meta.title,
    date: meta.date,
    description: meta.description || (plain.length > 180 ? plain.slice(0, 180).replace(/\s+\S*$/, "") + "…" : plain),
    source: meta.source,
    sourceUrl: meta.sourceUrl,
    enUrl: meta.enUrl,
    minutes: Math.max(1, Math.round(body.split(/\s+/).length / 180)),
    html: md.parse(body, { async: false }),
  };
}

let posts: Post[] | undefined;

export function getPosts(): Post[] {
  posts ??= fs.readdirSync(dir).filter((f) => f.endsWith(".md")).map(read).sort((a, b) => b.date.localeCompare(a.date));
  return posts;
}

export function formatDate(d: string) {
  return new Date(d + "T00:00:00Z").toLocaleDateString("ru-RU", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).replace(" г.", "");
}
