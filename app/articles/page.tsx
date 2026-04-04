"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/lib/i18n/context";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Section from "@/components/ui/Section";
import {
  Calendar,
  ExternalLink,
  Cloud,
  Brain,
  Code,
  BookOpen,
  Cpu,
  Globe,
  Smartphone,
  Database,
  Shield,
  Zap,
  type LucideIcon,
} from "lucide-react";

// Icon mapping for dynamic loading
const iconMap: Record<string, LucideIcon> = {
  cloud: Cloud,
  brain: Brain,
  code: Code,
  book: BookOpen,
  cpu: Cpu,
  globe: Globe,
  smartphone: Smartphone,
  database: Database,
  shield: Shield,
  zap: Zap,
};

interface ArticleData {
  id: string;
  file: string;
  title: { uy: string; en: string };
  description: { uy: string; en: string };
  category: { uy: string; en: string };
  icon: string;
  date: string;
}

export default function ArticlesPage() {
  const { language } = useLanguage();
  const [articles, setArticles] = useState<ArticleData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/article/index.json")
      .then((res) => res.json())
      .then((data) => {
        setArticles(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const pageContent = {
    uy: {
      title: "ماقالىلەر",
      subtitle: "تېخنىكا ۋە سۈنئىي ئىدراك ھەققىدە ئۇيغۇرچە ماقالىلەر",
      readMore: "تولۇق ئوقۇش",
      loading: "يۈكلىنىۋاتىدۇ...",
      noArticles: "ماقالە تېپىلمىدى",
    },
    en: {
      title: "Articles",
      subtitle: "Uyghur articles about technology and artificial intelligence",
      readMore: "Read Full Article",
      loading: "Loading...",
      noArticles: "No articles found",
    },
  };

  const content = pageContent[language] || pageContent.uy;

  return (
    <>
      <div className="pt-[4.75rem] lg:pt-[5.25rem] overflow-hidden">
        <Header />

        <main>
          <Section className="py-10 lg:py-16">
            <div className="container">
              {/* Page Header */}
              <div className="text-center mb-12">
                <h1 className="h1 mb-4">{content.title}</h1>
                <p className="body-1 text-n-3 max-w-2xl mx-auto">
                  {content.subtitle}
                </p>
              </div>

              {/* Loading State */}
              {loading && (
                <div className="text-center py-12">
                  <p className="text-n-3">{content.loading}</p>
                </div>
              )}

              {/* No Articles */}
              {!loading && articles.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-n-3">{content.noArticles}</p>
                </div>
              )}

              {/* Articles Grid */}
              {!loading && articles.length > 0 && (
                <div className="grid gap-6 md:grid-cols-2 lg:gap-8">
                  {articles.map((article) => {
                    const Icon = iconMap[article.icon] || Cloud;
                    return (
                      <Link
                        key={article.id}
                        href={`/article/${article.file}`}
                        target="_blank"
                        className="group relative block p-6 lg:p-8 rounded-2xl bg-n-7 border border-n-6 hover:border-color-1 transition-all duration-300 hover:shadow-lg hover:shadow-color-1/10"
                      >
                        {/* Category Badge */}
                        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-n-6 text-n-3 mb-4">
                          {article.category[language]}
                        </span>

                        {/* Icon & Title */}
                        <div className="flex items-start gap-4 mb-4">
                          <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-color-1 to-color-2 flex items-center justify-center">
                            <Icon className="w-6 h-6 text-n-8" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h2 className="h4 mb-2 group-hover:text-color-1 transition-colors line-clamp-2">
                              {article.title[language]}
                            </h2>
                          </div>
                        </div>

                        {/* Description */}
                        <p className="body-2 text-n-3 mb-6 line-clamp-2">
                          {article.description[language]}
                        </p>

                        {/* Footer */}
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2 text-n-4 text-sm">
                            <Calendar className="w-4 h-4" />
                            <span>{article.date}</span>
                          </div>
                          <span className="flex items-center gap-2 text-color-1 font-medium group-hover:gap-3 transition-all">
                            {content.readMore}
                            <ExternalLink className="w-4 h-4" />
                          </span>
                        </div>

                        {/* Hover Gradient */}
                        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-color-1/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                      </Link>
                    );
                  })}
                </div>
              )}

              {/* Coming Soon Note */}
              <div className="mt-12 text-center">
                <p className="text-n-4">
                  {language === "uy"
                    ? "تېخىمۇ كۆپ ماقالىلەر يېقىندا..."
                    : "More articles coming soon..."}
                </p>
              </div>
            </div>
          </Section>
        </main>

        <Footer />
      </div>
    </>
  );
}
