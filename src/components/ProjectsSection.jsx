import { useState } from 'react';
import { projectCategories, projectsData } from '../data/portfolioData';
import ProjectCard from './ProjectCard';

export default function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProjects =
    activeCategory === 'All'
      ? projectsData
      : projectsData.filter((project) => project.category === activeCategory);

  return (
    <section id="projects" className="scroll-mt-24 mx-auto max-w-6xl px-4 pb-20 sm:px-6 lg:px-8">
      {/* Header & Category Filter Bar */}
      <div className="mb-8 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-sky-700 dark:text-[#38BDF8]">
            Selected Works // 09 Projects
          </p>
          <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-slate-900 dark:text-[#F8FAFC] sm:text-3xl">
            Projects Showcase
          </h2>
          <p className="mt-1.5 text-sm text-slate-600 dark:text-[#BAE6FD]/75">
            Built end-to-end—happy to walk through the architecture, decisions, and code behind every project here.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="inline-flex flex-wrap gap-1.5 rounded-xl border border-slate-900/10 bg-white/75 p-1.5 backdrop-blur-md dark:border-white/10 dark:bg-white/5"
          role="tablist"
          aria-label="Filter projects by category"
        >
          {projectCategories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-medium transition-all ${
                  isActive
                    ? 'bg-sky-600 text-white shadow-sm dark:bg-[#38BDF8] dark:text-[#0B132B] dark:shadow-[0_0_16px_rgba(56,189,248,0.35)]'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-[#BAE6FD]/80 dark:hover:bg-white/5 dark:hover:text-[#F8FAFC]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Responsive 3x3 Project Grid */}
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 lg:gap-10">
        {filteredProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}
