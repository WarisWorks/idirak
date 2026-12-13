import Link from "@/components/ui/SiteLink";
import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Shield, ChevronRight, Lock, Eye, Server } from "lucide-react";
import { absoluteUrl, pageSocialMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Privacy Policy — idirak.com",
  description: "Privacy policies for idirak.com projects and services",
  alternates: { canonical: absoluteUrl("/privacy") },
  ...pageSocialMetadata(
    "Idirak Privacy Center",
    "Privacy policies for idirak.com projects and services",
    "/privacy",
  ),
};

const projects = [
  {
    id: "aether-newtab",
    name: "Aether New Tab",
    icon: "✦",
    description: "Chrome Extension — Beautiful new tab experience",
    updated: "April 2026",
    color: "from-color-1 to-color-5",
  },
  {
    id: "namaztime",
    name: "Uyghur Prayer Times",
    icon: "◷",
    description: "Chrome Extension — Uyghur prayer times and notifications",
    updated: "April 2026",
    color: "from-emerald-400 to-cyan-500",
  },
];

const principles = [
  {
    icon: Lock,
    title: "Local First",
    description: "Most of our tools work entirely on your device — your data never leaves your browser",
  },
  {
    icon: Eye,
    title: "No Personal Tracking",
    description: "idirak.com counts page views with Vercel Web Analytics: no cookies, no personal data, and no search words. We never sell or share your information",
  },
  {
    icon: Server,
    title: "Minimal Collection",
    description: "When server processing is needed, we collect only what's necessary and delete it promptly",
  },
];

export default function PrivacyHub() {
  return (
    <div className="pt-[4.75rem] lg:pt-[5.25rem] overflow-hidden">
      <Header />

      <main className="min-h-screen">
        {/* Hero Section */}
        <section className="relative py-20 lg:py-28 overflow-hidden">
          {/* Background Effects */}
          <div className="absolute inset-0 bg-n-8" />
          <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-color-1/10 rounded-full blur-[120px]" />
          <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-color-5/10 rounded-full blur-[100px]" />

          {/* Floating Particles */}
          <div className="absolute top-20 left-[10%] w-2 h-2 bg-color-1/40 rounded-full animate-float-slow" />
          <div className="absolute top-40 right-[15%] w-1.5 h-1.5 bg-color-5/50 rounded-full animate-float-medium" />
          <div className="absolute bottom-32 left-[20%] w-1 h-1 bg-color-1/30 rounded-full animate-float-fast" />

          <div className="container relative z-10">
            <div className="flex flex-col items-center text-center">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-n-6 bg-n-7/50 backdrop-blur-sm mb-6">
                <Shield className="w-4 h-4 text-color-1" />
                <span className="text-sm text-n-3">Privacy Center</span>
              </div>

              {/* Title */}
              <h1 className="h1 mb-6 max-w-3xl">
                <span className="inline-block benefits-heading-glow">
                  مەخپىيەتلىك سىياسىتى
                </span>
              </h1>

              <p className="body-1 text-n-3 max-w-2xl mb-4">
                Privacy Policies
              </p>

              <p className="body-2 text-n-4 max-w-xl">
                We believe in transparency. Below you&apos;ll find the privacy policies
                for all idirak.com projects and services.
              </p>
            </div>
          </div>
        </section>

        {/* Projects Grid */}
        <section className="py-16 relative">
          <div className="container">
            <h2 className="h5 mb-8 text-center">
              <span className="text-n-3">Our Projects</span>
            </h2>

            <div className="max-w-2xl mx-auto space-y-4">
              {projects.map((project) => (
                <Link
                  key={project.id}
                  href={`/privacy/${project.id}`}
                  className="group relative block rounded-2xl border border-n-6 bg-n-7/50 p-4 backdrop-blur-sm transition-all duration-300 hover:border-color-1/30 hover:bg-n-7 sm:p-6"
                >
                  {/* Hover Glow */}
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-color-1/5 to-color-5/5 opacity-0 group-hover:opacity-100 transition-opacity" />

                  <div className="relative flex items-center gap-3 sm:gap-5">
                    {/* Icon */}
                    <div className={`flex h-12 w-12 flex-shrink-0 rounded-xl sm:h-14 sm:w-14 bg-gradient-to-br ${project.color} flex items-center justify-center text-2xl shadow-lg`}>
                      {project.icon}
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <h3 className="h6 text-n-1 group-hover:text-color-1 transition-colors">
                        {project.name}
                      </h3>
                      <p className="text-sm text-n-4 mt-1">
                        {project.description}
                      </p>
                      <p className="text-xs text-n-5 mt-2">
                        Last updated: {project.updated}
                      </p>
                    </div>

                    {/* Arrow */}
                    <ChevronRight className="w-5 h-5 text-n-4 group-hover:text-color-1 group-hover:translate-x-1 transition-all rtl:rotate-180 rtl:group-hover:-translate-x-1" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Principles Section */}
        <section className="py-16 border-t border-n-6">
          <div className="container">
            <h2 className="h5 mb-12 text-center">
              <span className="collab-title-beam">General Principles</span>
            </h2>

            <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              {principles.map((principle, index) => (
                <div
                  key={index}
                  className="relative rounded-2xl border border-n-6 bg-n-7/30 p-6 text-center group hover:border-n-5 transition-colors"
                >
                  {/* Icon */}
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-n-6 mb-4 group-hover:bg-color-1/10 transition-colors">
                    <principle.icon className="w-5 h-5 text-color-1" />
                  </div>

                  <h3 className="font-semibold text-n-1 mb-2">
                    {principle.title}
                  </h3>
                  <p className="text-sm text-n-4 leading-relaxed">
                    {principle.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-16 border-t border-n-6">
          <div className="container">
            <div className="max-w-xl mx-auto text-center">
              <h2 className="h5 mb-4">Questions?</h2>
              <p className="body-2 text-n-4 mb-6">
                If you have any questions about our privacy practices,
                feel free to reach out.
              </p>
              <a
                href="mailto:support@idirak.com"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-color-1 hover:bg-color-1/80 transition-colors text-n-8 font-semibold"
              >
                <span>support@idirak.com</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
