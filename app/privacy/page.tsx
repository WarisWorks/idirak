import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy — idirak.com",
  description: "Privacy policies for idirak.com projects and services",
};

const projects = [
  {
    id: "aether-newtab",
    name: "Aether New Tab",
    icon: "✦",
    description: "Chrome Extension — Beautiful new tab experience",
    updated: "April 2025",
  },
  // Add more projects here as needed
];

export default function PrivacyHub() {
  return (
    <div className="min-h-screen bg-[#09090f] text-[#e2e8f0]">
      {/* Header */}
      <header className="border-b border-white/8 bg-[#111120] py-8 text-center">
        <Link href="/" className="inline-block">
          <h1 className="text-2xl font-semibold tracking-tight">
            idirak<span className="text-violet-400">.com</span>
          </h1>
        </Link>
        <p className="mt-2 text-sm text-white/50">Privacy Policies</p>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-3xl px-6 py-16">
        <h2 className="mb-4 text-3xl font-semibold tracking-tight">
          Privacy Center
        </h2>
        <p className="mb-12 text-white/60 leading-relaxed">
          We believe in transparency. Below you&apos;ll find the privacy policies for
          all idirak.com projects and services. Each policy explains what data
          is collected (if any), how it&apos;s used, and your rights.
        </p>

        {/* Projects Grid */}
        <div className="space-y-4">
          {projects.map((project) => (
            <Link
              key={project.id}
              href={`/privacy/${project.id}`}
              className="group block rounded-2xl border border-white/8 bg-[#111120] p-6 transition-all hover:border-violet-400/30 hover:bg-[#151528]"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-400/10 text-2xl">
                  {project.icon}
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-medium text-white group-hover:text-violet-300 transition-colors">
                    {project.name}
                  </h3>
                  <p className="mt-1 text-sm text-white/50">
                    {project.description}
                  </p>
                  <p className="mt-2 text-xs text-white/30">
                    Last updated: {project.updated}
                  </p>
                </div>
                <div className="text-white/30 group-hover:text-violet-400 transition-colors">
                  <svg
                    className="h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* General Info */}
        <div className="mt-16 rounded-2xl border border-white/8 bg-[#111120] p-8">
          <h3 className="mb-4 text-lg font-medium">General Principles</h3>
          <ul className="space-y-3 text-sm text-white/60 leading-relaxed">
            <li className="flex gap-3">
              <span className="text-violet-400">•</span>
              We minimize data collection — most of our tools work entirely locally
            </li>
            <li className="flex gap-3">
              <span className="text-violet-400">•</span>
              We never sell personal information to third parties
            </li>
            <li className="flex gap-3">
              <span className="text-violet-400">•</span>
              We use industry-standard security practices
            </li>
            <li className="flex gap-3">
              <span className="text-violet-400">•</span>
              You can contact us anytime at{" "}
              <a
                href="mailto:privacy@idirak.com"
                className="text-violet-400 hover:underline"
              >
                privacy@idirak.com
              </a>
            </li>
          </ul>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/8 py-8 text-center text-sm text-white/40">
        <p>
          © 2025 idirak.com ·{" "}
          <Link href="/" className="text-violet-400 hover:underline">
            Home
          </Link>{" "}
          ·{" "}
          <a
            href="mailto:privacy@idirak.com"
            className="text-violet-400 hover:underline"
          >
            Contact
          </a>
        </p>
      </footer>
    </div>
  );
}
