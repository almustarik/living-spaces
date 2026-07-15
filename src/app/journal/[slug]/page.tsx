import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { RouteFrame } from "@/components/ui/RouteFrame";
import { MarkdownArticle } from "@/components/journal/MarkdownArticle";
import { getJournalPost, getJournalPosts } from "@/lib/journal";

export function generateStaticParams() {
  return getJournalPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getJournalPost(slug);
  return post ? { title: `${post.title} — Field Notes`, description: post.excerpt } : {};
}

export default async function JournalDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getJournalPost(slug);
  if (!post) notFound();

  return (
    <RouteFrame>
      <main className="route-shell">
        <section className="editorial-grid bg-[#33261e] px-6 pb-20 pt-32 text-offwhite sm:px-10 sm:pb-28 sm:pt-40">
          <div className="mx-auto max-w-7xl">
            <Link href="/journal" className="route-kicker flex w-fit items-center gap-3 text-offwhite/65 hover:text-gold"><ArrowLeft size={15} /> All field notes</Link>
            <div className="mt-20 grid gap-10 lg:grid-cols-[1fr_22rem] lg:items-end">
              <div>
                <p className="route-kicker text-gold">{post.category} · {post.readingTime}</p>
                <h1 className="display mt-8 max-w-5xl text-[clamp(4.5rem,10vw,9rem)] leading-[0.8]">{post.title}</h1>
              </div>
              <p className="border-t border-offwhite/20 pt-6 leading-7 text-offwhite/60">{post.excerpt}</p>
            </div>
          </div>
        </section>

        <div className="relative h-[65svh] min-h-[34rem] bg-charcoal">
          <Image src={post.coverImage} alt="" fill priority sizes="100vw" className="object-cover" />
        </div>

        <article className="px-6 py-24 sm:px-10 sm:py-36">
          <div className="mx-auto mb-16 flex max-w-3xl items-center justify-between border-b border-charcoal/20 pb-5">
            <p className="route-kicker text-charcoal/45">Published {post.date}</p>
            <p className="route-kicker text-charcoal/45">MOSS & MORTAR</p>
          </div>
          <MarkdownArticle source={post.body} />
        </article>
      </main>
    </RouteFrame>
  );
}
