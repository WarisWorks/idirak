import Link from "next/link";
import {
  NEWS_CATEGORIES,
  NEWS_PATH,
  formatUyghurDate,
  parseNewsBody,
  type NewsCategory,
  type NewsInline,
} from "@/lib/news";

const CATEGORY_STYLES: Record<NewsCategory, string> = {
  ai: "border-sky-500/30 bg-sky-500/10 text-sky-700 dark:border-sky-400/25 dark:bg-sky-400/10 dark:text-sky-200",
  programming: "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:border-emerald-400/25 dark:bg-emerald-400/10 dark:text-emerald-200",
  models: "border-fuchsia-500/30 bg-fuchsia-500/10 text-fuchsia-700 dark:border-fuchsia-400/25 dark:bg-fuchsia-400/10 dark:text-fuchsia-200",
  security: "border-rose-500/30 bg-rose-500/10 text-rose-700 dark:border-rose-400/25 dark:bg-rose-400/10 dark:text-rose-200",
};

export function CategoryTag({ category }: { category: NewsCategory }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-uyghur ${CATEGORY_STYLES[category]}`}
    >
      {NEWS_CATEGORIES[category].uy}
    </span>
  );
}

export function NewsDate({ date }: { date: string }) {
  return (
    <time dateTime={date} className="text-sm text-n-3 font-uyghur">
      {formatUyghurDate(date)}
    </time>
  );
}

export function newsPostPath(slug: string) {
  return `${NEWS_PATH}/${slug}`;
}

function Inline({ parts }: { parts: NewsInline[] }) {
  return (
    <>
      {parts.map((part, index) => {
        switch (part.type) {
          case "strong":
            return (
              <strong key={index} className="font-semibold text-n-1">
                {part.text}
              </strong>
            );
          case "code":
            return (
              <code
                key={index}
                dir="ltr"
                className="rounded bg-n-7 px-1.5 py-0.5 font-code text-[0.85em] text-color-1"
              >
                {part.text}
              </code>
            );
          case "link":
            return (
              <a
                key={index}
                href={part.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-color-1 underline underline-offset-4 hover:text-n-1"
              >
                {part.text}
              </a>
            );
          default:
            return <span key={index}>{part.text}</span>;
        }
      })}
    </>
  );
}

export function NewsBody({ body }: { body: string }) {
  return (
    <div className="space-y-5 font-uyghur text-lg leading-[2.1] text-n-2">
      {parseNewsBody(body).map((block, index) => {
        if (block.type === "heading") {
          const Tag = block.level === 2 ? "h2" : "h3";
          return (
            <Tag
              key={index}
              className={`pt-4 font-uyghur font-semibold text-n-1 ${block.level === 2 ? "text-2xl" : "text-xl"}`}
            >
              <Inline parts={block.inline} />
            </Tag>
          );
        }
        if (block.type === "list") {
          const List = block.ordered ? "ol" : "ul";
          return (
            <List
              key={index}
              className={`space-y-2 ps-6 ${block.ordered ? "list-decimal" : "list-disc"}`}
            >
              {block.items.map((item, itemIndex) => (
                <li key={itemIndex}>
                  <Inline parts={item} />
                </li>
              ))}
            </List>
          );
        }
        return (
          <p key={index}>
            <Inline parts={block.inline} />
          </p>
        );
      })}
    </div>
  );
}

export function NewsBackLink() {
  return (
    <Link
      href={NEWS_PATH}
      className="inline-flex items-center gap-2 text-sm text-n-3 transition-colors hover:text-color-1 font-uyghur"
    >
      → بارلىق خەۋەرلەر
    </Link>
  );
}
