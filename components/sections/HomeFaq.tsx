"use client";

import Link from "@/components/ui/SiteLink";
import Section from "@/components/ui/Section";
import Heading from "@/components/ui/Heading";
import { useLanguage } from "@/lib/i18n/context";
import { getHomeFaq } from "@/lib/home-faq";
import { CATEGORY_BASE_PATH, TOOLS_INDEX_PATH } from "@/lib/categories";
import { UYGHUR_AI_HUB_PATHS } from "@/lib/i18n/routes";

export default function HomeFaq({ projectCount }: { projectCount: number }) {
  const { language, dir } = useLanguage();
  const entries = getHomeFaq(language, projectCount);

  return (
    <Section id="faq" crosses>
      <div className="container" dir={dir}>
        <Heading
          title={language === "uy" ? "كۆپ سورىلىدىغان سوئاللار" : "Questions about Idirak"}
        />
        <div className="mx-auto max-w-3xl space-y-3">
          {entries.map((entry) => (
            <details key={entry.question} className="rounded-2xl border border-n-1/10 bg-n-7/40 px-6 py-5">
              <summary className="-my-2.5 cursor-pointer rounded py-2.5 font-semibold text-n-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-color-1">
                {entry.question}
              </summary>
              <p className="mt-4 text-sm leading-7 text-n-3">{entry.answer}</p>
            </details>
          ))}
          <nav className="flex flex-wrap gap-x-6 gap-y-0 pt-3 text-sm font-semibold text-color-1" aria-label={language === "uy" ? "قوراللارنى بايقاش" : "Explore the directory"}>
            <Link href={TOOLS_INDEX_PATH} className="inline-flex min-h-11 items-center hover:underline">
              {language === "uy" ? "بارلىق قوراللار" : "Browse all tools"}
            </Link>
            <Link href={UYGHUR_AI_HUB_PATHS[language]} className="inline-flex min-h-11 items-center hover:underline">
              {language === "uy" ? "ئۇيغۇرچە سۈنئىي ئىدراك قوراللىرى" : "Uyghur AI tools"}
            </Link>
            <Link href={`${CATEGORY_BASE_PATH}/games`} className="inline-flex min-h-11 items-center hover:underline">
              {language === "uy" ? "ئۇيغۇرچە ئويۇنلار" : "Explore Uyghur games"}
            </Link>
          </nav>
        </div>
      </div>
    </Section>
  );
}
