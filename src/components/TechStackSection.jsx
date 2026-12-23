import { BarChart3, BrainCircuit, Database } from 'lucide-react';
import { techStackData } from '../data/portfolioData';

const ICON_MAP = {
  analytics: BarChart3,
  ml: BrainCircuit,
  database: Database,
};

export default function TechStackSection() {
  return (
    <section
      id="tech-stack"
      className="scroll-mt-24 mx-auto max-w-6xl px-4 pb-20 sm:px-6 lg:px-8"
    >
      {/* Minimal Header */}
      <div className="mb-7">
        <p className="font-mono text-xs uppercase tracking-widest text-sky-700 dark:text-[#38BDF8]">
          Core Toolkit // Data & AI/ML
        </p>
        <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-slate-900 dark:text-[#F8FAFC] sm:text-3xl">
          Tech Stack
        </h2>
      </div>

      {/* Clean 3-Column Minimal Stack Grid */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {techStackData.map((group) => {
          const IconComponent = ICON_MAP[group.icon] || Database;

          return (
            <div
              key={group.id}
              className="frost-card-hover rounded-2xl p-5"
            >
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-sky-500/30 bg-sky-500/10 text-sky-600 dark:border-[#38BDF8]/30 dark:bg-[#38BDF8]/10 dark:text-[#38BDF8]">
                  <IconComponent className="h-4 w-4" />
                </span>
                <h3 className="text-sm font-semibold tracking-tight text-slate-900 dark:text-[#F8FAFC]">
                  {group.title}
                </h3>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-slate-900/10 bg-slate-900/[0.04] px-2.5 py-1 font-mono text-xs text-slate-700 transition-colors hover:border-sky-500/40 hover:text-sky-700 dark:border-white/10 dark:bg-white/5 dark:text-[#BAE6FD] dark:hover:border-[#38BDF8]/40 dark:hover:text-[#F8FAFC]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
