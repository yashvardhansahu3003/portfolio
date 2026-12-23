import { useState } from 'react';
import { ExternalLink, Github, Layers } from 'lucide-react';

// Classic minimal Christmas tree bulb palette tuned for both light and dark modes
const BULB_THEMES = {
  red: {
    '--bulb-border-light': 'rgba(220, 38, 38, 0.78)',
    '--bulb-ring-light': 'rgba(239, 68, 68, 0.28)',
    '--bulb-glow-light': 'rgba(220, 38, 38, 0.36)',
    '--bulb-halo-light': 'rgba(248, 113, 113, 0.42)',
    '--bulb-sheen-light': 'rgba(239, 68, 68, 0.14)',
    '--bulb-dot-light': '#dc2626',
    '--bulb-border-dark': 'rgba(248, 113, 113, 0.8)',
    '--bulb-ring-dark': 'rgba(239, 68, 68, 0.38)',
    '--bulb-glow-dark': 'rgba(239, 68, 68, 0.44)',
    '--bulb-halo-dark': 'rgba(239, 68, 68, 0.36)',
    '--bulb-sheen-dark': 'rgba(248, 113, 113, 0.16)',
    '--bulb-dot-dark': '#f87171',
  },
  gold: {
    '--bulb-border-light': 'rgba(217, 119, 6, 0.82)',
    '--bulb-ring-light': 'rgba(245, 158, 11, 0.3)',
    '--bulb-glow-light': 'rgba(217, 119, 6, 0.38)',
    '--bulb-halo-light': 'rgba(251, 191, 36, 0.46)',
    '--bulb-sheen-light': 'rgba(245, 158, 11, 0.15)',
    '--bulb-dot-light': '#d97706',
    '--bulb-border-dark': 'rgba(251, 191, 36, 0.8)',
    '--bulb-ring-dark': 'rgba(251, 191, 36, 0.38)',
    '--bulb-glow-dark': 'rgba(251, 191, 36, 0.44)',
    '--bulb-halo-dark': 'rgba(251, 191, 36, 0.34)',
    '--bulb-sheen-dark': 'rgba(251, 191, 36, 0.16)',
    '--bulb-dot-dark': '#fbbf24',
  },
  green: {
    '--bulb-border-light': 'rgba(5, 150, 105, 0.78)',
    '--bulb-ring-light': 'rgba(16, 185, 129, 0.28)',
    '--bulb-glow-light': 'rgba(5, 150, 105, 0.36)',
    '--bulb-halo-light': 'rgba(52, 211, 153, 0.42)',
    '--bulb-sheen-light': 'rgba(16, 185, 129, 0.14)',
    '--bulb-dot-light': '#059669',
    '--bulb-border-dark': 'rgba(52, 211, 153, 0.78)',
    '--bulb-ring-dark': 'rgba(16, 185, 129, 0.36)',
    '--bulb-glow-dark': 'rgba(16, 185, 129, 0.42)',
    '--bulb-halo-dark': 'rgba(16, 185, 129, 0.34)',
    '--bulb-sheen-dark': 'rgba(52, 211, 153, 0.15)',
    '--bulb-dot-dark': '#34d399',
  },
  blue: {
    '--bulb-border-light': 'rgba(2, 132, 199, 0.78)',
    '--bulb-ring-light': 'rgba(14, 165, 233, 0.28)',
    '--bulb-glow-light': 'rgba(14, 165, 233, 0.38)',
    '--bulb-halo-light': 'rgba(56, 189, 248, 0.42)',
    '--bulb-sheen-light': 'rgba(14, 165, 233, 0.14)',
    '--bulb-dot-light': '#0284c7',
    '--bulb-border-dark': 'rgba(56, 189, 248, 0.8)',
    '--bulb-ring-dark': 'rgba(56, 189, 248, 0.36)',
    '--bulb-glow-dark': 'rgba(56, 189, 248, 0.42)',
    '--bulb-halo-dark': 'rgba(56, 189, 248, 0.34)',
    '--bulb-sheen-dark': 'rgba(56, 189, 248, 0.15)',
    '--bulb-dot-dark': '#38bdf8',
  },
};

export default function ProjectCard({ project }) {
  const [previewLoaded, setPreviewLoaded] = useState(false);

  const hasThumbnail = Boolean(project.thumbnail && project.thumbnail.trim());
  const hasLivePreview =
    !hasThumbnail &&
    Boolean(project.liveUrl && project.liveUrl.startsWith('http'));

  const bulbStyle = BULB_THEMES[project.bulbColor] || BULB_THEMES.blue;

  return (
    <article
      style={bulbStyle}
      className="frost-card bulb-glow-card group flex flex-col overflow-hidden rounded-2xl"
    >
      {/* Whisper-soft top-edge bulb sheen shown on hover */}
      <div
        aria-hidden="true"
        className="bulb-sheen pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      {/* Thumbnail, Partial Live Preview, or Frosted Placeholder */}
      <div className="relative aspect-video w-full overflow-hidden border-b border-slate-900/10 bg-sky-50/80 dark:border-white/10 dark:bg-[#1C2541]/70">
        {hasThumbnail ? (
          <img
            src={project.thumbnail}
            alt={`${project.title} preview`}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <>
            {/* Frosted Placeholder (stays visible until live preview finishes loading) */}
            <div className="relative flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-sky-100/90 via-white/90 to-sky-50/90 p-4 dark:from-[#1C2541]/90 dark:via-[#0B132B]/90 dark:to-[#1C2541]/70">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-30 dark:opacity-20"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, rgba(56,189,248,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(56,189,248,0.18) 1px, transparent 1px)',
                  backgroundSize: '24px 24px',
                }}
              />
              <div className="relative flex flex-col items-center gap-2 text-center">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-sky-500/30 bg-sky-500/10 text-sky-600 dark:border-[#38BDF8]/30 dark:bg-[#38BDF8]/10 dark:text-[#38BDF8]">
                  <Layers className="h-5 w-5" />
                </span>
                <span className="font-mono text-xs tracking-wider text-slate-500 dark:text-[#BAE6FD]/75">
                  SLOT {project.slot} // PREVIEW
                </span>
              </div>
            </div>

            {/* Scaled non-interactive partial live preview of the deployed site */}
            {hasLivePreview && (
              <div className="pointer-events-none absolute inset-0 overflow-hidden">
                <iframe
                  src={project.liveUrl}
                  title={`${project.title} live preview`}
                  loading="lazy"
                  tabIndex={-1}
                  aria-hidden="true"
                  sandbox="allow-scripts allow-same-origin"
                  referrerPolicy="no-referrer"
                  onLoad={() => setPreviewLoaded(true)}
                  className={`h-[400%] w-[400%] origin-top-left scale-[0.25] border-0 transition-opacity duration-500 ${
                    previewLoaded ? 'opacity-100' : 'opacity-0'
                  }`}
                />
                {/* Soft bottom vignette so preview fades cleanly into the card */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-white/55 via-white/15 to-transparent dark:from-[#0B132B]/60 dark:via-[#0B132B]/15"
                />
              </div>
            )}
          </>
        )}

        {/* Category Badge */}
        <span className="absolute right-3 top-3 z-20 rounded-md border border-slate-900/10 bg-white/85 px-2.5 py-1 font-mono text-[11px] font-medium text-sky-700 backdrop-blur-md dark:border-white/15 dark:bg-[#0B132B]/80 dark:text-[#BAE6FD]">
          {project.category}
        </span>
      </div>

      {/* Card Body */}
      <div className="relative z-20 flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-lg font-semibold tracking-tight text-slate-900 transition-colors group-hover:text-sky-700 dark:text-[#F8FAFC] dark:group-hover:text-[#BAE6FD]">
            {project.title}
          </h3>
          <div className="flex items-center gap-2">
            {/* Minimal Christmas bulb dot that softly lights up on hover */}
            <span
              aria-hidden="true"
              className="bulb-dot h-2 w-2 rounded-full opacity-45 transition-all duration-300 group-hover:opacity-100"
            />
            <span className="font-mono text-xs text-sky-600/80 dark:text-[#38BDF8]/80">
              #{project.slot}
            </span>
          </div>
        </div>

        {/* 2-line Description */}
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600 dark:text-[#BAE6FD]/75">
          {project.description}
        </p>

        {/* Tech Stack Tags */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-sky-500/20 bg-sky-500/10 px-2 py-0.5 font-mono text-[11px] text-sky-700 dark:border-[#38BDF8]/20 dark:bg-[#38BDF8]/10 dark:text-[#BAE6FD]"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Action Links */}
        <div className="mt-auto flex items-center gap-2.5 pt-5">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-sky-500/30 bg-sky-500/10 px-3 py-2 text-xs font-semibold text-sky-700 transition-all hover:bg-sky-600 hover:text-white dark:border-[#38BDF8]/30 dark:bg-[#38BDF8]/15 dark:text-[#BAE6FD] dark:hover:bg-[#38BDF8] dark:hover:text-[#0B132B]"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            Live Demo
          </a>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-slate-900/10 bg-slate-900/5 px-3 py-2 text-xs font-medium text-slate-700 transition-all hover:border-sky-500/40 hover:bg-slate-900/10 hover:text-slate-900 dark:border-white/10 dark:bg-white/5 dark:text-[#F8FAFC] dark:hover:border-[#38BDF8]/40 dark:hover:bg-white/10 dark:hover:text-[#BAE6FD]"
          >
            <Github className="h-3.5 w-3.5" />
            GitHub
          </a>
        </div>
      </div>
    </article>
  );
}
