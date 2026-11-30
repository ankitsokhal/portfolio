import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  Sparkles,
  BarChart3,
  Factory,
  Landmark,
  X,
  CheckCircle2,
  Layers,
} from 'lucide-react';
import SectionHeading from './SectionHeading';
import { PROJECTS } from '../data/portfolioData';

const PROJECT_ICONS = {
  'scents-with-benefits': Sparkles,
  'rural-urban-consumption': BarChart3,
  'manufacturing-operations': Factory,
  'financial-ratio-analysis': Landmark,
};

export default function Projects() {
  const [activeProject, setActiveProject] = useState(null);

  useEffect(() => {
    if (!activeProject) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeProject]);

  return (
    <section id="projects" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <SectionHeading
          eyebrow="Projects & Experience"
          title="Practical business initiatives and analytical studies."
          subtitle="Hands-on projects spanning product ideation, national consumption analytics, industrial operations diagnosis, and corporate financial evaluation."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {PROJECTS.map((project, idx) => {
            const Icon = PROJECT_ICONS[project.id] || Layers;
            const isBlue = project.accent === 'blue';

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -5 }}
                className="group glass-card relative flex flex-col justify-between overflow-hidden rounded-3xl p-6 sm:p-8 transition-all duration-300 hover:border-white/20"
              >
                {/* Hover ambient glow */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100 ${
                    isBlue ? 'bg-blue-500/20' : 'bg-violet-500/20'
                  }`}
                />

                <div className="relative">
                  {/* Top Row: Category & Icon */}
                  <div className="flex items-center justify-between gap-4">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium ${
                        isBlue
                          ? 'border-blue-500/30 bg-blue-500/10 text-blue-300'
                          : 'border-violet-500/30 bg-violet-500/10 text-violet-300'
                      }`}
                    >
                      {project.category}
                    </span>

                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] transition-transform duration-300 group-hover:scale-105 ${
                        isBlue ? 'text-blue-400' : 'text-violet-400'
                      }`}
                    >
                      <Icon className="h-5 w-5" strokeWidth={1.75} />
                    </div>
                  </div>

                  {/* Title & Subtitle */}
                  <h3 className="mt-5 font-display text-xl font-bold text-white sm:text-2xl">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium uppercase tracking-wider text-zinc-400">
                    {project.subtitle}
                  </p>

                  {/* Short Description */}
                  <p className="mt-4 text-sm leading-relaxed text-zinc-400">
                    {project.shortDescription}
                  </p>

                  {/* Tags */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-[11px] text-zinc-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Footer Button */}
                <div className="relative mt-7 flex items-center justify-between border-t border-white/[0.07] pt-5">
                  <span className="text-xs text-zinc-500">Case Overview</span>
                  <button
                    type="button"
                    onClick={() => setActiveProject(project)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] px-4 py-2 text-xs font-semibold text-white transition-all duration-300 hover:border-blue-400/50 hover:bg-blue-500/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                  >
                    <span>View Project</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Interactive Project Details Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            key="project-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="glass-card relative w-full max-w-xl overflow-hidden rounded-3xl border border-white/15 bg-[#111115] p-6 sm:p-8 shadow-glass"
            >
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close project details"
                className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] text-zinc-400 transition hover:border-white/25 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="inline-flex items-center rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-300">
                {activeProject.category}
              </span>

              <h3
                id="project-modal-title"
                className="mt-4 pr-8 font-display text-2xl font-bold text-white"
              >
                {activeProject.title}
              </h3>
              <p className="mt-1 text-sm font-medium text-zinc-400">
                {activeProject.subtitle}
              </p>

              <div className="mt-6 space-y-3 border-t border-white/10 pt-5">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-400">
                  Key Scope &amp; Takeaways
                </p>
                <ul className="space-y-3">
                  {activeProject.highlights.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 text-sm leading-relaxed text-zinc-300"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {activeProject.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-zinc-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-7 flex items-center justify-between border-t border-white/10 pt-5 text-xs text-zinc-500">
                <span>Project summary view • Attach report or deck link when available</span>
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  className="rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 font-medium text-white transition hover:bg-white/[0.12]"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
