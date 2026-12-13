import Link from "@/components/ui/SiteLink";
import ScriptScope from "@/components/script/ScriptScope";
import ScriptText from "@/components/script/ScriptText";
import {
  NEWS_CATEGORIES,
  NEWS_PATH,
  formatUyghurDate,
  parseNewsBody,
  type NewsCategory,
  type NewsInline,
} from "@/lib/news-meta";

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
                <ScriptText>{part.text}</ScriptText>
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
                <ScriptText>{part.text}</ScriptText>
              </a>
            );
          default:
            return (
              <span key={index}>
                <ScriptText>{part.text}</ScriptText>
              </span>
            );
        }
      })}
    </>
  );
}

export function NewsBody({ body }: { body: string }) {
  const blocks = parseNewsBody(body);
  // Same numbering as newsHeadings(), which builds the table of contents.
  const headingIds = new Map<number, string>();
  blocks.forEach((block, index) => {
    if (block.type === "heading") headingIds.set(index, `section-${headingIds.size + 1}`);
  });
  return (
    <div className="news-prose space-y-6 font-uyghur text-[1.075rem] leading-[2.15] text-n-2 md:text-lg">
      {blocks.map((block, index) => {
        if (block.type === "heading") {
          const Tag = block.level === 2 ? "h2" : "h3";
          return (
            <Tag
              key={index}
              id={headingIds.get(index)}
              className={`scroll-mt-28 pt-6 font-uyghur font-semibold leading-[1.7] text-n-1 ${block.level === 2 ? "text-[1.6rem]" : "text-xl"}`}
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
              className={`space-y-3 ps-6 marker:text-color-1 ${block.ordered ? "list-decimal" : "list-disc"}`}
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

export function ReadingTime({ minutes }: { minutes: number }) {
  return (
    <span className="font-uyghur text-sm text-n-3">
      {minutes} مىنۇتلۇق ئوقۇش
    </span>
  );
}

export function MetaDot() {
  return <span aria-hidden className="h-1 w-1 rounded-full bg-n-4" />;
}

export function TableOfContents({
  headings,
}: {
  headings: { id: string; level: 2 | 3; text: string }[];
}) {
  if (headings.length < 2) return null;
  return (
    <nav aria-labelledby="news-toc" className="rounded-2xl border border-n-1/10 bg-n-7/40 p-5">
      <h2 id="news-toc" className="font-uyghur text-sm font-semibold text-n-1">
        مەزمۇن تىزىملىكى
      </h2>
      <ScriptScope>
      <ol className="mt-3 space-y-1.5">
        {headings.map((heading) => (
          <li key={heading.id} className={heading.level === 3 ? "ps-4" : ""}>
            <a
              href={`#${heading.id}`}
              className="block rounded-lg px-2 py-1.5 font-uyghur text-sm leading-relaxed text-n-3 transition-colors hover:bg-n-1/5 hover:text-color-1"
            >
              <ScriptText>{heading.text}</ScriptText>
            </a>
          </li>
        ))}
      </ol>
      </ScriptScope>
    </nav>
  );
}

export function NewsBackLink() {
  return (
    <Link
      href={NEWS_PATH}
      className="inline-flex items-center gap-2 text-sm text-n-3 transition-colors hover:text-color-1 font-uyghur"
    >
      → تېخنىكا خەۋەرلىرى
    </Link>
  );
}
