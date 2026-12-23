import { Download, Github, Linkedin, Mail, Terminal } from 'lucide-react';
import { profileData } from '../data/portfolioData';

export default function Hero() {
  return (
    <section
      id="hero"
      className="scroll-mt-24 relative mx-auto max-w-6xl px-4 pb-16 pt-20 sm:px-6 sm:pt-28 lg:px-8"
    >
      <div className="frost-card relative overflow-hidden rounded-2xl p-8 sm:p-12 lg:p-14">
        {/* Subtle dark Christmas night frost & warm starlight corner accents */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-red-500/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-emerald-500/10 blur-3xl"
        />

        <div className="relative max-w-3xl">
          {/* Role pill */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-600/25 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium tracking-wide text-emerald-800 dark:border-emerald-400/30 dark:bg-emerald-500/10 dark:text-[#BAE6FD]">
            <Terminal className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
            <span>{profileData.role}</span>
            <span className="text-amber-500 dark:text-amber-300" aria-hidden="true">✦</span>
          </div>

          {/* Name */}
          <h1 className="text-4xl font-bold tracking-tight text-slate-900 dark:text-[#F8FAFC] sm:text-5xl lg:text-6xl">
            {profileData.name}
          </h1>

          {/* 2-line concise bio */}
          <p className="mt-5 text-base leading-relaxed text-slate-600 dark:text-[#BAE6FD]/85 sm:text-lg">
            {profileData.bioLine1}
            <br className="hidden sm:inline" /> {profileData.bioLine2}
          </p>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href={profileData.links.resume}
              download
              className="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(2,132,199,0.28)] transition-all hover:bg-sky-500 dark:bg-[#38BDF8] dark:text-[#0B132B] dark:shadow-[0_0_24px_rgba(56,189,248,0.3)] dark:hover:bg-[#BAE6FD] dark:hover:shadow-[0_0_28px_rgba(186,230,253,0.45)]"
            >
              <Download className="h-4 w-4" />
              Resume Download
            </a>

            <a
              href={profileData.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-900/10 bg-white/70 px-4 py-2.5 text-sm font-medium text-slate-800 transition-all hover:border-sky-500/50 hover:bg-sky-50 dark:border-white/15 dark:bg-white/5 dark:text-[#F8FAFC] dark:hover:border-[#38BDF8]/50 dark:hover:bg-[#38BDF8]/10 dark:hover:text-[#BAE6FD]"
            >
              <Github className="h-4 w-4 text-sky-600 dark:text-[#38BDF8]" />
              GitHub
            </a>

            <a
              href={profileData.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-900/10 bg-white/70 px-4 py-2.5 text-sm font-medium text-slate-800 transition-all hover:border-sky-500/50 hover:bg-sky-50 dark:border-white/15 dark:bg-white/5 dark:text-[#F8FAFC] dark:hover:border-[#38BDF8]/50 dark:hover:bg-[#38BDF8]/10 dark:hover:text-[#BAE6FD]"
            >
              <Linkedin className="h-4 w-4 text-sky-600 dark:text-[#38BDF8]" />
              LinkedIn
            </a>

            <a
              href={profileData.links.contact}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-900/10 bg-white/70 px-4 py-2.5 text-sm font-medium text-slate-800 transition-all hover:border-sky-500/50 hover:bg-sky-50 dark:border-white/15 dark:bg-white/5 dark:text-[#F8FAFC] dark:hover:border-[#38BDF8]/50 dark:hover:bg-[#38BDF8]/10 dark:hover:text-[#BAE6FD]"
            >
              <Mail className="h-4 w-4 text-sky-600 dark:text-[#38BDF8]" />
              Contact
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
