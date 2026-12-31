"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button, buttonVariants } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

export function Header({ nav }: { nav: { href: string; label: string }[] }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur-md">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Link href="/" className="font-heading text-lg font-semibold tracking-tight whitespace-nowrap">
          Алексей Хомячук<span className="text-brand">.</span>
        </Link>
        <nav aria-label="Разделы" className="hidden items-center gap-1 lg:flex">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              aria-current={path.startsWith(n.href) ? "page" : undefined}
              className={cn("rounded-full px-2.5 py-1.5 xl:px-3 text-[15px] transition-colors hover:bg-muted", path.startsWith(n.href) && "bg-foreground text-background hover:bg-foreground")}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href="#contact" className={cn(buttonVariants({ variant: "brand", size: "pill" }), "max-sm:hidden")}>Связаться</a>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger render={<Button variant="outline" size="icon-lg" className="size-10 rounded-full lg:hidden" aria-label="Открыть меню" />}>
              <Menu className="size-5" />
            </SheetTrigger>
            <SheetContent className="overflow-y-auto bg-background p-6">
              <SheetTitle className="eyebrow text-muted-foreground">Разделы</SheetTitle>
              <nav aria-label="Меню" className="flex flex-col">
                {[{ href: "/", label: "Главная" }, ...nav].map((n) => (
                  <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className={cn("display border-b py-3 text-2xl", (n.href === "/" ? path === "/" : path.startsWith(n.href)) && "text-brand")}>
                    {n.label}
                  </Link>
                ))}
              </nav>
              <a href="#contact" onClick={() => setOpen(false)} className={cn(buttonVariants({ variant: "brand", size: "xl" }), "mt-auto shrink-0")}>Связаться</a>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
