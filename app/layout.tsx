import type { Metadata } from "next";
import { Suspense } from "react";
import { JetBrains_Mono, Literata, Onest } from "next/font/google";
import "./globals.css";
import { sections } from "@/content";
import { profile } from "@/content/profile";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

const body = Onest({ variable: "--font-body", subsets: ["latin", "cyrillic"] });
const display = Literata({ variable: "--font-display", subsets: ["latin", "cyrillic"], style: ["normal", "italic"] });
const code = JetBrains_Mono({ variable: "--font-code", subsets: ["latin", "cyrillic"] });

export const metadata: Metadata = {
  title: { default: `${profile.name} — копирайтер, сценарист, нарративный дизайнер`, template: `%s — ${profile.name}` },
  description: profile.lead,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ru" data-scroll-behavior="smooth" className={`${body.variable} ${display.variable} ${code.variable} antialiased`}>
      <head>
        <meta property="og:title" content="Алексей Хомячук" />
        <meta property="og:image" content="/og.jpg" />
        <meta property="og:image:type" content="image/jpeg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
      </head>
      <body className="flex min-h-screen flex-col">
        <Suspense fallback={<div className="h-16 border-b" />}>
          <Header nav={[...sections.map((s) => ({ href: `/works/${s.slug}`, label: s.title })), { href: "/blog", label: "Блог" }]} />
        </Suspense>
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
