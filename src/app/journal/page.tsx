import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { RouteFrame } from "@/components/ui/RouteFrame";
import { getJournalPosts } from "@/lib/journal";

export const metadata: Metadata = {
  title: "Field Notes — MOSS & MORTAR",
  description: "Practical notes on rooftop gardens, balcony design and ornamental plants.",
};

export default function JournalPage() {
  const posts = getJournalPosts();
  return (
    <RouteFrame>
      <main className="route-shell">
        <section className="editorial-grid bg-[#33261e] px-6 pb-20 pt-36 text-offwhite sm:px-10 sm:pb-28 sm:pt-44">
          <div className="mx-auto max-w-7xl">
            <div className="mb-10 flex items-center justify-between border-b border-offwhite/20 pb-5">
              <p className="route-kicker text-gold">Field Notes · Journal</p>
              <p className="route-kicker text-offwhite/42">Growing knowledge, slowly</p>
            </div>
            <h1 className="display max-w-6xl text-[clamp(5rem,14vw,12rem)] leading-[0.72]">Ideas with <em className="text-gold">roots.</em></h1>
            <p className="mt-12 max-w-xl text-lg leading-8 text-offwhite/65">Design observations, plant behaviour and practical decisions from gardens in a hot, wet, vertical city.</p>
          </div>
        </section>

        <section className="px-6 py-24 sm:px-10 sm:py-36">
          <div className="mx-auto max-w-7xl">
            {posts.map((post, index) => (
              <Link key={post.slug} href={`/journal/${post.slug}`} className="group grid gap-8 border-t border-charcoal/20 py-10 md:grid-cols-[5rem_1fr_24rem] md:items-center md:py-14">
                <p className="display text-5xl italic text-charcoal/30">0{index + 1}</p>
                <div>
                  <p className="route-kicker text-charcoal/45">{post.category} · {post.readingTime}</p>
                  <h2 className="display mt-5 max-w-3xl text-5xl transition-colors group-hover:text-moss sm:text-6xl">{post.title}</h2>
                  <p className="mt-5 max-w-2xl leading-7 text-charcoal/60">{post.excerpt}</p>
                </div>
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image src={post.coverImage} alt="" fill sizes="(min-width: 768px) 24rem, 100vw" className="object-cover transition duration-1000 group-hover:scale-105" />
                  <ArrowUpRight className="absolute right-4 top-4 rounded-full bg-offwhite p-3 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" size={44} />
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </RouteFrame>
  );
}
