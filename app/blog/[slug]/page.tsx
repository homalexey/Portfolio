import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getPosts, type Post } from "@/lib/blog";
import { PostList, PostMeta } from "@/components/post-list";
import { TextLink } from "@/components/common";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return getPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const p = getPosts().find((x) => x.slug === slug);
  return p ? { title: p.title, description: p.description } : {};
}

function Sources({ post }: { post: Post }) {
  if (!post.sourceUrl && !post.enUrl) return null;
  return (
    <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
      {post.sourceUrl && <TextLink href={post.sourceUrl}>Оригинал{post.source ? ` на ${post.source}` : " статьи"}</TextLink>}
      {post.enUrl && <TextLink href={post.enUrl}>English version on Medium</TextLink>}
    </div>
  );
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const posts = getPosts();
  const i = posts.findIndex((p) => p.slug === slug);
  if (i < 0) notFound();
  const post = posts[i];
  const more = [...posts.slice(i + 1), ...posts.slice(0, i)].slice(0, 2);
  return (
    <div className="wrap pt-8 pb-24 md:pt-12">
      <article className="mx-auto max-w-[44rem]">
        <Link href="/blog" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-brand">
          <ArrowLeft className="size-4" /> Все статьи
        </Link>
        <header className="mt-10 mb-10 space-y-5 border-b pb-8">
          <PostMeta post={post} />
          <h1 className="display text-[2.1rem] [overflow-wrap:anywhere] md:text-5xl">{post.title}</h1>
          <Sources post={post} />
        </header>
        <div className="article" dangerouslySetInnerHTML={{ __html: post.html }} />
        {(post.sourceUrl || post.enUrl) && (
          <div className="mt-12 rounded-lg bg-muted p-5">
            <p className="mb-2 text-sm text-muted-foreground">Где ещё выходила эта статья</p>
            <Sources post={post} />
          </div>
        )}
      </article>
      {more.length > 0 && (
        <section className="mt-24">
          <h2 className="display mb-8 text-3xl md:text-4xl">Читать дальше</h2>
          <PostList posts={more} />
        </section>
      )}
    </div>
  );
}
