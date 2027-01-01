import Link from "next/link";
import { ArrowDown, ArrowRight } from "lucide-react";
import { sections } from "@/content";
import { awards, chain, courses, education, experience, facts, featured, otherResumes, profile, tracks } from "@/content/profile";
import { BtnLink, Img, TextLink } from "@/components/common";
import { PostList } from "@/components/post-list";
import { getPosts } from "@/lib/blog";
import { PhotoCarousel, ZoomImages } from "@/components/media";

function Head({ n, label, title }: { n: string; label: string; title: string }) {
  return (
    <div className="mb-10 md:mb-14">
      <p className="eyebrow text-muted-foreground"><span className="text-brand">{n}</span> / {label}</p>
      <h2 className="display mt-3 text-4xl md:text-5xl">{title}</h2>
    </div>
  );
}

function Study({ items, narrow }: { items: { when: string; title: string; sub: string }[]; narrow?: boolean }) {
  return (
    <ul className="border-t border-foreground/80">
      {items.map((c) => (
        <li key={c.title} className={`grid gap-x-3 gap-y-1 border-b py-4 ${narrow ? "grid-cols-[3.5rem_1fr]" : "sm:grid-cols-[7.5rem_1fr]"}`}>
          <span className="eyebrow pt-0.5 text-muted-foreground">{c.when}</span>
          <span><span className="block leading-snug font-medium">{c.title}</span><span className="mt-1 block text-sm text-muted-foreground">{c.sub}</span></span>
        </li>
      ))}
    </ul>
  );
}

const typeCovers: Record<string, { big: string; small: string; cls: string }> = {
  "«Пора баиньки»": { big: "45 000+", small: "слушателей подкаста за 2026 год", cls: "bg-[#1f2a44] text-[#f3efe6]" },
  "Блог агентства «БезНебес»": { big: "Как получить 1 миллион просмотров на скучном B2B-продукте?", small: "Один из заголовков для блога", cls: "bg-[#c2361a] text-white" },
};

export default function Home() {
  return (
    <>
      <section className="wrap grid items-center gap-10 pt-10 pb-12 md:pt-16 md:pb-16 lg:grid-cols-[1.45fr_1fr] lg:gap-16">
        <div>
          <p className="eyebrow text-brand">{profile.roles}</p>
          <h1 className="display mt-5 text-[clamp(2.3rem,11.5vw,2.9rem)] leading-[1.02] sm:text-7xl xl:text-[5.5rem]">
            Истории, которые <em className="text-brand">дочитывают</em> и досматривают
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted-foreground md:text-xl md:leading-relaxed">
            Я Алексей Хомячук. {profile.lead}
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <BtnLink href="#work" size="xl">Смотреть работы <ArrowDown /></BtnLink>
            <BtnLink href="#tracks" size="xl" variant="outline">Выбрать резюме</BtnLink>
          </div>
        </div>
        <PhotoCarousel photos={profile.photos} name={profile.name} />
      </section>

      <section aria-label="В цифрах" className="wrap">
        <dl className="grid grid-cols-2 border-y border-foreground/80 lg:grid-cols-4">
          {facts.map((f, i) => (
            <div key={f.value} className={`flex flex-col-reverse justify-end gap-2 py-6 pr-4 ${i % 2 ? "border-l pl-4" : ""} ${i > 1 ? "border-t lg:border-t-0" : ""} ${i === 2 ? "lg:border-l lg:pl-6" : ""} ${i ? "lg:pl-6" : ""}`}>
              <dt className="max-w-56 text-sm leading-snug text-muted-foreground">{f.label}</dt>
              <dd className="display text-[1.5rem] whitespace-nowrap sm:text-4xl lg:text-[2.1rem] xl:text-[2.6rem]">{f.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="tracks" className="wrap pt-20 md:pt-28">
        <Head n="01" label="Для рекрутеров" title="Я тот, кого вы ищете" />
        <div className="grid gap-4 md:grid-cols-3">
          {tracks.map((t) => (
            <div key={t.title} className="flex flex-col rounded-lg border bg-card p-6 md:p-5 lg:p-7">
              <h3 className="display text-2xl md:text-xl lg:text-[1.75rem]">{t.title}</h3>
              <p className="mt-3 mb-8 leading-relaxed text-muted-foreground">{t.text}</p>
              <div className="mt-auto flex flex-col items-start gap-4">
                <BtnLink href={t.href}>{t.cta} <ArrowRight /></BtnLink>
                <TextLink href={t.resume.href} className="text-sm">Резюме на hh.ru</TextLink>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
          Также: {otherResumes.map((r) => <TextLink key={r.href} href={r.href} className="text-foreground">{r.label}</TextLink>)}
        </p>
      </section>

      <section id="work" className="wrap pt-20 md:pt-28">
        <Head n="02" label="Избранное" title="С чего начать" />
        <div className="grid gap-x-8 gap-y-12 md:grid-cols-2">
          {featured.map((f) => {
            const c = typeCovers[f.title];
            return (
              <Link key={f.title} href={f.href} className="group block">
                <div className="relative aspect-video overflow-hidden rounded-lg bg-muted">
                  {f.image ? (
                    <Img name={f.image} alt="" fill className="transition-transform duration-700 group-hover:scale-[1.04]" />
                  ) : (
                    <div className={`flex size-full flex-col justify-between gap-3 p-5 sm:p-8 ${c.cls}`}>
                      <span className="eyebrow opacity-80">{c.small}</span>
                      <span className={`display transition-transform duration-500 group-hover:-translate-y-1 ${c.big.length < 10 ? "text-6xl sm:text-7xl lg:text-8xl" : "text-[1.4rem] sm:text-3xl md:text-2xl lg:text-[2.1rem]"}`}>{c.big}</span>
                    </div>
                  )}
                </div>
                <p className="eyebrow mt-5 text-muted-foreground">{f.tag}</p>
                <h3 className="display mt-2 flex items-start justify-between gap-4 text-2xl transition-colors group-hover:text-brand md:text-3xl">
                  {f.title}
                  <ArrowRight className="mt-1 size-6 shrink-0 transition-transform group-hover:translate-x-1" />
                </h3>
                <p className="mt-2 max-w-lg leading-relaxed text-muted-foreground">{f.text}</p>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="dark mt-20 bg-background py-20 text-foreground md:mt-28 md:py-28">
        <div className="wrap">
          <Head n="03" label="Трансмедиа" title="Одна история в трёх форматах" />
          <ol className="grid gap-px overflow-hidden rounded-lg bg-border md:grid-cols-3">
            {chain.map((c, i) => (
              <li key={c.kind} className="bg-background">
                <Link href={c.href} className="group flex h-full flex-col p-6 transition-colors hover:bg-card md:p-8">
                  <span className="eyebrow text-brand">0{i + 1} · {c.kind}</span>
                  <span className="display mt-10 text-3xl md:mt-16">{c.title}</span>
                  <span className="mt-3 mb-8 leading-relaxed text-muted-foreground">{c.text}</span>
                  <span className="mt-auto inline-flex items-center gap-2 text-sm font-medium">Подробнее <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" /></span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="about" className="wrap pt-20 md:pt-28">
        <Head n="04" label="Обо мне" title="Опыт" />
        <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
          <div className="space-y-5 text-lg leading-relaxed">
            {profile.about.map((p) => <p key={p}>{p}</p>)}
          </div>
          <ol className="border-t border-foreground/80">
            {experience.map((e) => (
              <li key={e.role} className="grid gap-3 border-b py-7 sm:grid-cols-[11rem_1fr] sm:gap-6">
                <span className="eyebrow pt-1.5 text-muted-foreground">{e.period}</span>
                <div>
                  <h3 className="display text-2xl">{e.role}</h3>
                  <p className="mt-1.5 text-brand">{e.company}</p>
                  <ul className="mt-4 list-disc space-y-1.5 pl-4 leading-relaxed text-muted-foreground marker:text-foreground/40">
                    {e.points.map((p) => <li key={p}>{p}</li>)}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-20 grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <h3 className="display mb-6 text-3xl">Образование</h3>
            <Study items={education.map((e) => ({ when: e.period, title: e.org, sub: e.degree }))} />
          </div>
          <div>
            <h3 className="display mb-6 text-3xl">Курсы</h3>
            <Study items={courses.map((c) => ({ when: c.year, title: c.title, sub: c.org }))} narrow />
          </div>
        </div>

        <div className="mt-20">
          <h3 className="display mb-6 text-3xl">Благодарности и сертификаты</h3>
          <ul className="grid grid-cols-2 gap-5 lg:grid-cols-4">
            {awards.map((a) => (
              <li key={a.image}>
                <ZoomImages images={[a.image]} title={a.title} crop="aspect-[4/3]" />
                <p className="mt-2.5 text-sm leading-snug text-muted-foreground">{a.title}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="wrap pt-20 md:pt-28">
        <Head n="05" label="Блог" title="Свежие статьи" />
        <PostList posts={getPosts().slice(0, 3)} />
        <BtnLink href="/blog" variant="outline" size="xl" className="mt-8">Все статьи <ArrowRight /></BtnLink>
      </section>

      <section className="wrap py-20 md:py-28">
        <Head n="06" label="Портфолио" title="Все разделы" />
        <ul className="border-t border-foreground/80">
          {sections.map((s) => (
            <li key={s.slug} className="border-b">
              <Link href={`/works/${s.slug}`} className="group grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1 py-6 md:grid-cols-[1fr_1fr_auto] md:py-8">
                <span className="display text-[1.75rem] transition-all group-hover:translate-x-2 group-hover:text-brand md:text-5xl">{s.title}</span>
                <span className="text-muted-foreground max-md:row-start-2">{s.summary}</span>
                <ArrowRight className="size-7 transition-transform group-hover:-rotate-45 group-hover:text-brand max-md:row-span-2 max-md:col-start-2 max-md:row-start-1" />
              </Link>
            </li>
          ))}
        </ul>
      </section>

    </>
  );
}
