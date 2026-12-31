import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { formatDate, type Post } from "@/lib/blog";

export function PostMeta({ post }: { post: Post }) {
  return (
    <span className="eyebrow text-muted-foreground">
      <time dateTime={post.date}>{formatDate(post.date)}</time> · {post.minutes} мин
    </span>
  );
}

export function PostList({ posts }: { posts: Post[] }) {
  if (!posts.length) return <p className="text-muted-foreground">Статей пока нет. Скоро здесь появятся первые тексты.</p>;
  return (
    <ul className="border-t border-foreground/80">
      {posts.map((p) => (
        <li key={p.slug} className="border-b">
          <Link href={`/blog/${p.slug}`} className="group grid grid-cols-[1fr_auto] gap-x-6 gap-y-2 py-7 md:grid-cols-[14rem_1fr_auto] md:py-9">
            <span className="max-md:col-span-2 md:pt-2"><PostMeta post={p} /></span>
            <span>
              <span className="display block text-2xl transition-colors group-hover:text-brand md:text-3xl">{p.title}</span>
              <span className="mt-3 block max-w-2xl leading-relaxed text-muted-foreground">{p.description}</span>
            </span>
            <ArrowRight className="mt-1 size-6 transition-transform group-hover:translate-x-1 group-hover:text-brand" />
          </Link>
        </li>
      ))}
    </ul>
  );
}
