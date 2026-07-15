import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

export interface JournalPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  readingTime: string;
  coverImage: string;
  body: string;
}

const journalDirectory = path.join(process.cwd(), "src/content/journal");

export function getJournalPosts(): JournalPost[] {
  return fs
    .readdirSync(journalDirectory)
    .filter((file) => file.endsWith(".md"))
    .map((file) => {
      const source = fs.readFileSync(path.join(journalDirectory, file), "utf8");
      const { data, content } = matter(source);
      return {
        slug: file.replace(/\.md$/, ""),
        title: String(data.title),
        excerpt: String(data.excerpt),
        date: String(data.date),
        category: String(data.category),
        readingTime: String(data.readingTime),
        coverImage: String(data.coverImage),
        body: content.trim(),
      };
    })
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getJournalPost(slug: string) {
  return getJournalPosts().find((post) => post.slug === slug);
}
