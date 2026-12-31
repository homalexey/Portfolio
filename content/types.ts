export type Link = { label: string; href: string };

export type Video = {
  title: string;
  poster: string;
  embed: string;
  href: string;
};

export type Article = { title: string; href: string; source: string; note?: string };

export type Work = {
  id: string;
  title: string;
  format?: string;
  /** Короткий измеримый результат */
  result?: string;
  text: string[];
  bullets?: string[];
  role?: string;
  /** Упоминание соавтора со ссылкой */
  credit?: { text: string; name: string; href: string };
  images?: string[];
  /** contain — не обрезать изображение (скриншоты, обложки) */
  fit?: "cover" | "contain";
  videos?: Video[];
  vertical?: boolean;
  /** Типографская обложка, если изображения нет */
  cover?: { big: string; small: string };
  articles?: Article[];
  posts?: { title: string; body: string; href: string }[];
  links?: Link[];
};

export type Group = {
  id: string;
  title: string;
  intro?: string;
  layout: "feature" | "cards" | "posters" | "list" | "docs";
  works: Work[];
  links?: Link[];
};

export type Section = {
  slug: string;
  title: string;
  summary: string;
  intro: string;
  resume?: Link;
  groups: Group[];
};

export const doc = (id: string, label = "Читать сценарий"): Link => ({
  label,
  href: `https://docs.google.com/document/d/${id}/preview`,
});

export const drive = (id: string, label: string): Link => ({
  label,
  href: `https://drive.google.com/file/d/${id}/view`,
});

export const range = (prefix: string, from: number, to: number) =>
  Array.from({ length: to - from + 1 }, (_, i) => `${prefix}-${from + i}`);

export const dv = (id: string, title: string): Video => ({
  title,
  poster: "v-" + id.slice(0, 6).replace(/[_-]/g, "x"),
  embed: `https://drive.google.com/file/d/${id}/preview`,
  href: `https://drive.google.com/file/d/${id}/view`,
});

export const yt = (id: string, title: string): Video => ({
  title,
  poster: "yt-" + id,
  embed: `https://www.youtube-nocookie.com/embed/${id}?autoplay=1`,
  href: `https://www.youtube.com/watch?v=${id}`,
});
