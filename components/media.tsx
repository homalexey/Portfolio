"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Expand, Play, ArrowUpRight, Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Img, imgSize } from "./common";
import type { Video } from "@/content/types";

function Lightbox({
  images,
  title,
  index,
  open,
  setOpen,
  setIndex,
}: {
  images: string[];
  title: string;
  index: number;
  open: boolean;
  setOpen: (o: boolean) => void;
  setIndex: (i: number) => void;
}) {
  const n = images.length;
  const go = (d: number) => setIndex((index + d + n) % n);
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent
        className="dark gap-3 bg-background p-3 pt-12 sm:max-w-[min(92vw,72rem)]"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(1);
          if (e.key === "ArrowLeft") go(-1);
        }}
      >
        <DialogTitle className="absolute top-4 left-4 max-w-[80%] truncate font-sans text-sm">{title}</DialogTitle>
        <div className="relative h-[72vh] w-full">
          <Img name={images[index]} alt={`${title}, изображение ${index + 1}`} fill sizes="92vw" className="object-contain" />
        </div>
        {n > 1 && (
          <div className="flex items-center justify-center gap-4">
            <Button variant="outline" size="icon-lg" className="rounded-full" onClick={() => go(-1)} aria-label="Предыдущее изображение">
              <ChevronLeft />
            </Button>
            <span className="eyebrow w-16 text-center" aria-live="polite">{index + 1} / {n}</span>
            <Button variant="outline" size="icon-lg" className="rounded-full" onClick={() => go(1)} aria-label="Следующее изображение">
              <ChevronRight />
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

export function Gallery({ images, title, fit = "cover" }: { images: string[]; title: string; fit?: "cover" | "contain" }) {
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const n = images.length;
  const go = (d: number) => setIndex((index + d + n) % n);
  const [w, h] = imgSize(images[0]);
  const ratio = fit === "contain" ? 4 / 3 : Math.min(2, Math.max(1.5, w / h));
  return (
    <div className="min-w-0">
      <div className="group relative overflow-hidden rounded-lg bg-muted" style={{ aspectRatio: ratio }}>
        <button type="button" onClick={() => setOpen(true)} className="absolute inset-0 cursor-zoom-in" aria-label={`Увеличить: ${title}`}>
          <Img name={images[index]} alt={title} fill className={fit === "contain" ? "object-contain p-4" : ""} sizes="(min-width: 1024px) 60vw, 100vw" />
          <span className="absolute top-3 right-3 grid size-9 place-items-center rounded-full bg-black/60 text-white opacity-80 transition-opacity group-hover:opacity-100">
            <Expand className="size-4" />
          </span>
        </button>
        {n > 1 && (
          <div className="absolute right-3 bottom-3 flex items-center gap-1 rounded-full bg-black/70 p-1 text-white">
            <Button variant="ghost" size="icon" className="rounded-full hover:bg-white/20 hover:text-white" onClick={() => go(-1)} aria-label="Назад">
              <ChevronLeft />
            </Button>
            <span className="eyebrow px-1">{index + 1} / {n}</span>
            <Button variant="ghost" size="icon" className="rounded-full hover:bg-white/20 hover:text-white" onClick={() => go(1)} aria-label="Вперёд">
              <ChevronRight />
            </Button>
          </div>
        )}
      </div>
      {n > 1 && (
        <div className="no-scrollbar mt-2 flex gap-2 overflow-x-auto p-0.5">
          {images.map((im, i) => (
            <button
              key={im}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Изображение ${i + 1}`}
              aria-current={i === index}
              className={cn("relative h-12 w-18 shrink-0 overflow-hidden rounded bg-muted transition-opacity", i === index ? "ring-2 ring-brand" : "opacity-55 hover:opacity-100")}
            >
              <Img name={im} alt="" fill sizes="80px" className="object-top" />
            </button>
          ))}
        </div>
      )}
      <Lightbox images={images} title={title} index={index} open={open} setOpen={setOpen} setIndex={setIndex} />
    </div>
  );
}

/** Одно или несколько изображений в натуральных пропорциях */
export function ZoomImages({ images, title, className, itemClass, crop }: { images: string[]; title: string; className?: string; itemClass?: string; crop?: string }) {
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  return (
    <div className={className}>
      {images.map((im, i) => (
        <button
          key={im}
          type="button"
          onClick={() => { setIndex(i); setOpen(true); }}
          aria-label={`Увеличить: ${title}`}
          className={cn("group relative block w-full cursor-zoom-in overflow-hidden rounded-lg bg-muted", crop, itemClass)}
        >
          {crop ? (
            <Img name={im} alt={title} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-center transition-transform duration-500 group-hover:scale-[1.03]" />
          ) : (
            <Img name={im} alt={title} className="h-auto w-full" sizes="(min-width: 1024px) 60vw, 100vw" />
          )}
        </button>
      ))}
      <Lightbox images={images} title={title} index={index} open={open} setOpen={setOpen} setIndex={setIndex} />
    </div>
  );
}

function Player({ video, vertical, playing, onPlay }: { video: Video; vertical?: boolean; playing: boolean; onPlay: () => void }) {
  return (
    <div className={cn("relative overflow-hidden rounded-lg bg-black", vertical ? "aspect-[9/16]" : "aspect-video")}>
      {playing ? (
        <iframe src={video.embed} title={video.title} className="absolute inset-0 size-full" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowFullScreen />
      ) : (
        <button type="button" onClick={onPlay} className="group absolute inset-0" aria-label={`Смотреть: ${video.title}`}>
          <Img name={video.poster} alt="" fill sizes={vertical ? "300px" : "(min-width: 1024px) 60vw, 100vw"} className="transition-transform duration-500 group-hover:scale-[1.03]" />
          <span className="absolute inset-0 bg-black/15 transition-colors group-hover:bg-black/30" />
          <span className="absolute top-1/2 left-1/2 grid size-16 -translate-1/2 place-items-center rounded-full bg-white text-black shadow-lg transition-transform group-hover:scale-110">
            <Play className="ml-1 size-6 fill-current" />
          </span>
        </button>
      )}
    </div>
  );
}

function Source({ video }: { video: Video }) {
  return (
    <a href={video.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-brand">
      Открыть {video.href.includes("youtube") ? "на YouTube" : "на Google Диске"} <ArrowUpRight className="size-3.5" />
    </a>
  );
}

export function Videos({ videos, vertical }: { videos: Video[]; vertical?: boolean }) {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState<number | null>(null);
  if (vertical) {
    return (
      <div className="grid max-w-xl grid-cols-2 gap-3 md:gap-4 lg:ml-auto">
        {videos.map((v, i) => (
          <figure key={v.embed} className="min-w-0 space-y-2">
            <Player video={v} vertical playing={playing === i} onPlay={() => setPlaying(i)} />
            <figcaption><Source video={v} /></figcaption>
          </figure>
        ))}
      </div>
    );
  }
  return (
    <div className="min-w-0 space-y-3">
      <Player key={active} video={videos[active]} playing={playing === active} onPlay={() => setPlaying(active)} />
      {videos.length > 1 && (
        <div className="flex flex-wrap gap-1.5">
          {videos.map((v, i) => (
            <Button key={v.embed} size="sm" variant={i === active ? "default" : "outline"} aria-pressed={i === active} className="h-8 rounded-full px-3" onClick={() => { setActive(i); setPlaying(i); }}>
              {v.title}
            </Button>
          ))}
        </div>
      )}
      <Source video={videos[active]} />
    </div>
  );
}

export function CopyEmail({ email }: { email: string }) {
  const [state, setState] = useState<"idle" | "ok" | "err">("idle");
  return (
    <Button
      variant="outline"
      size="xl"
      aria-live="polite"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(email);
          setState("ok");
        } catch {
          setState("err");
        }
        setTimeout(() => setState("idle"), 2500);
      }}
    >
      {state === "ok" ? <Check /> : <Copy />}
      {state === "ok" ? "Адрес скопирован" : state === "err" ? "Не вышло, выделите адрес" : "Скопировать адрес"}
    </Button>
  );
}

export function PhotoCarousel({ photos, name }: { photos: { image: string; position: string }[]; name: string }) {
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const n = photos.length;
  const go = (d: number) => setIndex((index + d + n) % n);
  return (
    <div
      className="max-lg:max-w-md"
      role="region"
      aria-roledescription="карусель"
      aria-label={`Фото: ${name}`}
      onKeyDown={(e) => {
        if (open) return;
        if (e.key === "ArrowRight") go(1);
        if (e.key === "ArrowLeft") go(-1);
      }}
    >
      <div className="relative aspect-[4/4.3] overflow-hidden rounded-lg bg-muted max-lg:aspect-[4/3.4]">
        {photos.map((p, i) => (
          <div key={p.image} aria-hidden={i !== index} className={cn("absolute inset-0 transition-opacity duration-500", i === index ? "opacity-100" : "opacity-0")}>
            <Img name={p.image} alt={i === index ? `${name}, фото ${i + 1} из ${n}` : ""} fill preload={i === 0} sizes="(min-width: 1024px) 40vw, 90vw" className="object-cover" style={{ objectPosition: p.position }} />
          </div>
        ))}
        <button type="button" onClick={() => setOpen(true)} className="absolute inset-0 cursor-zoom-in" aria-label="Увеличить фото" />
        <div className="absolute right-3 bottom-3 flex items-center gap-1 rounded-full bg-black/70 p-1 text-white">
          <Button variant="ghost" size="icon" className="rounded-full hover:bg-white/20 hover:text-white" onClick={() => go(-1)} aria-label="Предыдущее фото">
            <ChevronLeft />
          </Button>
          <span className="eyebrow px-1" aria-live="polite">{index + 1} / {n}</span>
          <Button variant="ghost" size="icon" className="rounded-full hover:bg-white/20 hover:text-white" onClick={() => go(1)} aria-label="Следующее фото">
            <ChevronRight />
          </Button>
        </div>
      </div>
      <div className="mt-2 grid grid-cols-4 gap-2">
        {photos.map((p, i) => (
          <button key={p.image} type="button" onClick={() => setIndex(i)} aria-label={`Фото ${i + 1}`} aria-current={i === index} className={cn("relative aspect-[4/3] overflow-hidden rounded bg-muted transition-opacity", i === index ? "ring-2 ring-brand" : "opacity-55 hover:opacity-100")}>
            <Img name={p.image} alt="" fill sizes="120px" className="object-cover" style={{ objectPosition: p.position }} />
          </button>
        ))}
      </div>
      <Lightbox images={photos.map((p) => p.image)} title={name} index={index} open={open} setOpen={setOpen} setIndex={setIndex} />
    </div>
  );
}
