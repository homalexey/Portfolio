import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getPosts } from "@/lib/blog";
import { PostList } from "@/components/post-list";

const intro = "Пишу о сторителлинге, писательском ремесле, маркетинге и нейросетях.";
export const metadata = { title: "Блог", description: intro };

export default function Blog() {
  return (
    <div className="wrap pt-8 pb-24 md:pt-12">
      <Link href="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-brand">
        <ArrowLeft className="size-4" /> На главную
      </Link>
      <div className="mt-8 mb-12 grid grid-cols-1 items-end gap-6 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
        <h1 className="display text-[clamp(2.5rem,11.5vw,4.5rem)] lg:text-7xl xl:text-[5.25rem]">Блог</h1>
        <p className="max-w-xl text-lg leading-relaxed text-muted-foreground">{intro}</p>
      </div>
      <PostList posts={getPosts()} />
    </div>
  );
}
