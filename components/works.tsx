"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, FileText } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { Group, Work } from "@/content/types";
import { ArticleList, Links, TextLink } from "./common";
import { Gallery, Videos, ZoomImages } from "./media";

function Result({ children }: { children?: string }) {
  if (!children) return null;
  return <p className="border-l-2 border-brand pl-3 leading-snug font-medium">{children}</p>;
}

function Info({ w }: { w: Work }) {
  return (
    <div className="space-y-5">
      <div>
        {w.format && <p className="eyebrow mb-3 text-muted-foreground">{w.format}</p>}
        <h3 className="display text-[1.75rem] md:text-4xl">{w.title}</h3>
      </div>
      <Result>{w.result}</Result>
      <div className="space-y-4 leading-relaxed text-foreground/80">
        {w.text.map((t) => <p key={t}>{t}</p>)}
        {w.bullets && (
          <ul className="list-disc space-y-1.5 pl-5 marker:text-brand">
            {w.bullets.map((b) => <li key={b}>{b}</li>)}
          </ul>
        )}
      </div>
      {w.credit && (
        <p className="leading-relaxed text-foreground/80">{w.credit.text} <TextLink href={w.credit.href} className="text-foreground">{w.credit.name}</TextLink></p>
      )}
      {w.role && (
        <p className="text-sm"><span className="eyebrow mr-2 text-muted-foreground">Моя роль</span> {w.role}</p>
      )}
      <Links links={w.links} className="pt-1" />
    </div>
  );
}

function Feature({ w }: { w: Work }) {
  return (
    <article id={w.id} className="grid grid-cols-1 items-start gap-7 lg:grid-cols-[1.35fr_1fr] lg:gap-14">
      <div className="min-w-0">
        {w.videos ? (
          <Videos videos={w.videos} vertical={w.vertical} />
        ) : w.images ? (
          <Gallery images={w.images} title={w.title} fit={w.fit} />
        ) : w.cover ? (
          <div className="flex aspect-video flex-col justify-end rounded-lg bg-[#1f2a44] p-7 text-[#f3efe6] md:p-10">
            <span className="display text-6xl md:text-8xl">{w.cover.big}</span>
            <span className="eyebrow mt-3 opacity-80">{w.cover.small}</span>
          </div>
        ) : null}
      </div>
      <Info w={w} />
    </article>
  );
}

function Card({ w, poster }: { w: Work; poster?: boolean }) {
  return (
    <article id={w.id} className="flex flex-col">
      {w.images && <ZoomImages images={w.images} title={w.title} crop={poster ? "aspect-[5/7]" : "aspect-[10/11]"} />}
      <div className="mt-5 flex flex-1 flex-col gap-3">
        {w.format && <Badge variant="secondary" className="h-auto rounded-md py-1 text-left whitespace-normal">{w.format}</Badge>}
        <h3 className="display text-2xl">{w.title}</h3>
        <Result>{w.result}</Result>
        {w.text.map((t) => <p key={t} className="leading-relaxed text-muted-foreground">{t}</p>)}
        <div className="mt-auto pt-2">
          {w.links?.map((l) => <TextLink key={l.href} href={l.href}>{l.label}</TextLink>)}
        </div>
      </div>
    </article>
  );
}

function ListItem({ w }: { w: Work }) {
  const wide = w.images?.length === 2;
  return (
    <article id={w.id} className="grid grid-cols-1 items-start gap-7 lg:grid-cols-[1fr_1.6fr] lg:gap-14">
      <Info w={w} />
      <div className="min-w-0">
        {w.articles && <ArticleList items={w.articles} />}
        {w.images && <ZoomImages images={w.images} title={w.title} className={cn("grid gap-3", !wide && "grid-cols-2 sm:grid-cols-3")} crop={wide ? undefined : "aspect-[4/5]"} />}
        {w.posts && (
          <div className="grid gap-4 md:grid-cols-2">
            {w.posts.map((p, i) => (
              <a key={p.href} href={p.href} target="_blank" rel="noopener noreferrer" className={cn("group flex flex-col rounded-lg border bg-card p-5 transition-colors hover:border-brand", i === 0 && "md:row-span-2")}>
                <span className="leading-snug font-semibold">{p.title}</span>
                <span className="mt-3 mb-5 text-sm leading-relaxed whitespace-pre-line text-muted-foreground">{p.body}</span>
                <span className="mt-auto inline-flex items-center gap-1 text-sm font-medium group-hover:text-brand">Читать в Telegram <ArrowUpRight className="size-4" /></span>
              </a>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}

function Doc({ w }: { w: Work }) {
  return (
    <li id={w.id} className="border-b">
      <a href={w.links?.[0].href} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4 py-5 transition-colors hover:text-brand">
        <FileText className="size-5 shrink-0 text-muted-foreground" />
        <span className="flex-1">
          <span className="block text-lg leading-snug font-medium">{w.title}</span>
          {w.format && <span className="mt-1 block text-sm text-muted-foreground">{w.format}</span>}
        </span>
        <ArrowUpRight className="size-5 shrink-0" />
      </a>
    </li>
  );
}

function GroupView({ g, single }: { g: Group; single: boolean }) {
  return (
    <section id={g.id} aria-label={g.title}>
      {!single && (
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-foreground/80 pb-5">
          <div>
            <h2 className="display text-[1.75rem] md:text-5xl">{g.title}</h2>
            {g.intro && <p className="mt-3 max-w-2xl text-muted-foreground">{g.intro}</p>}
          </div>
          <Links links={g.links} />
        </div>
      )}
      {g.layout === "docs" ? (
        <ul className="-mt-10">{g.works.map((w) => <Doc key={w.id} w={w} />)}</ul>
      ) : g.layout === "cards" || g.layout === "posters" ? (
        <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {g.works.map((w) => <Card key={w.id} w={w} poster={g.layout === "posters"} />)}
        </div>
      ) : (
        <div className="space-y-16 md:space-y-24">
          {g.works.map((w) => (g.layout === "list" ? <ListItem key={w.id} w={w} /> : <Feature key={w.id} w={w} />))}
        </div>
      )}
    </section>
  );
}

export function Works({ groups }: { groups: Group[] }) {
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    const apply = () => {
      const [g, w] = window.location.hash.slice(1).split("/");
      if (!groups.some((x) => x.id === g)) return;
      setFilter(g);
      setTimeout(() => document.getElementById(w || "works")?.scrollIntoView({ behavior: "instant" }), 60);
    };
    apply();
    window.addEventListener("hashchange", apply);
    return () => window.removeEventListener("hashchange", apply);
  }, [groups]);

  const pick = (id: string) => {
    setFilter(id);
    history.replaceState(null, "", id === "all" ? location.pathname : `#${id}`);
    const el = document.getElementById("works");
    if (el && el.getBoundingClientRect().top < 64) el.scrollIntoView({ behavior: "instant" });
  };

  const shown = filter === "all" ? groups : groups.filter((g) => g.id === filter);
  const many = groups.length > 1;

  return (
    <div id="works" className="scroll-mt-[-5rem]">
      {many && (
        <div className="sticky top-16 z-30 border-y bg-background/90 backdrop-blur-md">
          <div className="wrap no-scrollbar flex gap-2 overflow-x-auto py-3 lg:flex-wrap" role="group" aria-label="Фильтр по категориям">
            {[{ id: "all", title: "Все работы" }, ...groups].map((g) => (
              <Button key={g.id} size="pill" variant={filter === g.id ? "default" : "ghost"} aria-pressed={filter === g.id} onClick={() => pick(g.id)} className="h-9">
                {g.title}
              </Button>
            ))}
          </div>
        </div>
      )}
      <div className={cn("wrap space-y-24 pb-24", many ? "pt-12 md:pt-16" : "pt-4")}>
        {shown.map((g) => <GroupView key={g.id} g={g} single={!many} />)}
      </div>
    </div>
  );
}
