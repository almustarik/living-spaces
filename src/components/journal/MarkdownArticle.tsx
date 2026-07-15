import type { ReactNode } from "react";

function inline(text: string): ReactNode {
  return text;
}

export function MarkdownArticle({ source }: { source: string }) {
  const blocks = source.split(/\n\s*\n/);

  return (
    <div className="mx-auto max-w-3xl">
      {blocks.map((block, index) => {
        const value = block.trim();
        if (value.startsWith("## ")) {
          return (
            <h2 key={index} className="display mb-5 mt-16 text-4xl sm:text-5xl">
              {inline(value.slice(3))}
            </h2>
          );
        }
        if (value.startsWith("> ")) {
          return (
            <blockquote
              key={index}
              className="display my-14 border-y border-charcoal/20 py-10 text-4xl italic leading-[0.95] text-moss sm:text-5xl"
            >
              {inline(value.slice(2))}
            </blockquote>
          );
        }
        return (
          <p key={index} className="mb-7 text-lg leading-8 text-charcoal/76 sm:text-xl sm:leading-9">
            {inline(value)}
          </p>
        );
      })}
    </div>
  );
}
