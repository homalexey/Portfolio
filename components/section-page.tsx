import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { sections } from "@/content";
import type { Section } from "@/content/types";
import { BtnLink } from "@/components/common";
import { Works } from "@/components/works";

export function SectionPage({ s }: { s: Section }) {
  const i = sections.indexOf(s);
  const n = sections[i + 1];
  const next = n ? { title: n.title, href: `/works/${n.slug}` } : { title: "Блог", href: "/blog" };
  return (
    <>
      <div className="wrap pt-8 pb-10 md:pt-12 md:pb-14">
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-brand">
          <ArrowLeft className="size-4" /> На главную
        </Link>
        <div className="mt-8 grid grid-cols-1 items-end gap-6 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
          <h1 className="display text-[clamp(2.5rem,11.5vw,4.5rem)] lg:text-7xl xl:text-[5.25rem]">{s.title}</h1>
          <div className="space-y-5">
            <p className="max-w-xl text-lg leading-relaxed text-muted-foreground">{s.intro}</p>
            {s.resume && <BtnLink href={s.resume.href} variant="outline">{s.resume.label}</BtnLink>}
          </div>
        </div>
      </div>
      <Works key={s.slug} groups={s.groups} />
      <div className="wrap pb-16">
        <Link href={next.href} className="group flex items-end justify-between gap-4 border-t border-foreground/80 pt-6">
          <span>
            <span className="eyebrow block text-muted-foreground">Следующий раздел</span>
            <span className="display mt-2 block text-4xl transition-colors group-hover:text-brand md:text-6xl">{next.title}</span>
          </span>
          <ArrowRight className="size-9 transition-transform group-hover:translate-x-2" />
        </Link>
      </div>
    </>
  );
}
