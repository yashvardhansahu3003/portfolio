import { ExternalLink, Github, Layers } from 'lucide-react';

export default function ProjectCard({ project }) {
  const hasThumbnail = Boolean(project.thumbnail && project.thumbnail.trim());

  return (
    <article className="frost-card-hover group flex flex-col overflow-hidden rounded-2xl">
      {/* Thumbnail or Frosted Placeholder */}
      <div className="relative aspect-video w-full overflow-hidden border-b border-slate-900/10 bg-sky-50/80 dark:border-white/10 dark:bg-[#1C2541]/70">
        {hasThumbnail ? (
          <img
            src={project.thumbnail}
            alt={`${project.title} preview`}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="relative flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-sky-100/90 via-white/90 to-sky-50/90 p-4 dark:from-[#1C2541]/90 dark:via-[#0B132B]/90 dark:to-[#1C2541]/70">
            {/* Subtle blueprint grid */}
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
                SLOT {project.slot} // THUMBNAIL
              </span>
            </div>
          </div>
        )}

        {/* Category Badge */}
        <span className="absolute right-3 top-3 rounded-md border border-slate-900/10 bg-white/85 px-2.5 py-1 font-mono text-[11px] font-medium text-sky-700 backdrop-blur-md dark:border-white/15 dark:bg-[#0B132B]/80 dark:text-[#BAE6FD]">
          {project.category}
        </span>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-lg font-semibold tracking-tight text-slate-900 transition-colors group-hover:text-sky-700 dark:text-[#F8FAFC] dark:group-hover:text-[#BAE6FD]">
            {project.title}
          </h3>
          <span className="font-mono text-xs text-sky-600/80 dark:text-[#38BDF8]/80">
            #{project.slot}
          </span>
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
