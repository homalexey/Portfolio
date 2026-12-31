import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import sizes from "@/content/images.json";
import type { Link as L } from "@/content/types";

export function imgSize(name: string): [number, number] {
  const s = (sizes as Record<string, number[]>)[name];
  if (!s) throw new Error(`Нет изображения: ${name}`);
  return [s[0], s[1]];
}

export function Img({
  name,
  alt,
  className,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  preload,
  fill,
  style,
}: {
  name: string;
  alt: string;
  className?: string;
  sizes?: string;
  preload?: boolean;
  fill?: boolean;
  style?: React.CSSProperties;
}) {
  const [width, height] = imgSize(name);
  const src = `/img/${name}.webp`;
  return fill ? (
    <Image src={src} alt={alt} fill sizes={sizes} preload={preload} style={style} className={cn("object-cover", className)} />
  ) : (
    <Image src={src} alt={alt} width={width} height={height} sizes={sizes} preload={preload} style={style} className={className} />
  );
}

type BtnProps = {
  href: string;
  children: React.ReactNode;
  variant?: "default" | "outline" | "brand" | "ghost" | "secondary";
  size?: "xl" | "pill";
  className?: string;
};

export function BtnLink({ href, children, variant = "default", size = "pill", className }: BtnProps) {
  const cls = cn(buttonVariants({ variant, size }), variant === "outline" && "border-foreground/25 bg-transparent", className);
  if (href.startsWith("http")) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {children}
        <ArrowUpRight />
      </a>
    );
  }
  if (href.startsWith("mailto:") || href.startsWith("#")) {
    return <a href={href} className={cls}>{children}</a>;
  }
  return <Link href={href} className={cls}>{children}</Link>;
}

export function Links({ links, className }: { links?: L[]; className?: string }) {
  if (!links?.length) return null;
  return (
    <div className={cn("flex flex-wrap gap-2", className)}>
      {links.map((l, i) => (
        <BtnLink key={l.href} href={l.href} variant={i === 0 ? "default" : "outline"}>
          {l.label}
        </BtnLink>
      ))}
    </div>
  );
}

export function TextLink({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn("inline-flex items-center gap-1 font-medium underline decoration-foreground/30 underline-offset-4 transition-colors hover:text-brand hover:decoration-brand", className)}
    >
      {children}
      <ArrowUpRight className="size-4 shrink-0" />
    </a>
  );
}

export function ArticleList({ items }: { items: { title: string; href: string; source: string; note?: string }[] }) {
  return (
    <ul className="border-t border-foreground/80">
      {items.map((a) => (
        <li key={a.href} className="border-b">
          <a href={a.href} target="_blank" rel="noopener noreferrer" className="group flex items-start gap-4 py-4 transition-colors hover:text-brand">
            <span className="flex-1">
              <span className="block text-base leading-snug font-medium md:text-lg">{a.title}</span>
              <span className="eyebrow mt-1.5 block text-muted-foreground">
                {a.source}
                {a.note && ` · ${a.note}`}
              </span>
            </span>
            <ArrowUpRight className="mt-1 size-5 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </li>
      ))}
    </ul>
  );
}
