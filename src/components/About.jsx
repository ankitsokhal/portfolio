import { motion } from 'framer-motion';
import { Settings, Megaphone, GraduationCap, Rocket } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { ABOUT_HIGHLIGHTS } from '../data/portfolioData';

const ICON_MAP = {
  operations: Settings,
  marketing: Megaphone,
  foundation: GraduationCap,
  ambition: Rocket,
};

const CORE_DOMAINS = [
  'Operations & Supply Chain',
  'Brand & Marketing Strategy',
  'Process & Lean (5S)',
  'STP & Positioning',
  'Capacity Planning',
  'Go-To-Market & Pricing',
];

export default function About() {
  return (
    <section id="about" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <SectionHeading
          eyebrow="About Me"
          title="Aligning operational discipline with customer-centric marketing."
          subtitle="From studying Economics at Punjabi University, Patiala to pursuing an MBA at Lovely Professional University, I specialize in Operations Management and Marketing Strategy."
        />

        {/* Narrative Intro Banner */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="glass-card mb-8 rounded-3xl p-6 sm:p-8 lg:p-10"
        >
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <p className="text-base leading-relaxed text-zinc-300 sm:text-lg">
                With a Bachelor&apos;s degree in Economics from{' '}
                <span className="font-medium text-white">Punjabi University, Patiala</span> and an
                ongoing MBA at{' '}
                <span className="font-medium text-white">
                  Lovely Professional University (LPU)
                </span>
                , my primary focus sits at the intersection of{' '}
                <span className="font-medium text-blue-300">Operations Management</span> and{' '}
                <span className="font-medium text-violet-300">Marketing Strategy</span>.
              </p>
              <p className="mt-4 text-base leading-relaxed text-zinc-400">
                On the operations side, I focus on process mapping, bottleneck diagnosis, capacity
                utilization, lean 5S workflows, and demand forecasting. On the marketing side, I
                execute STP positioning, brand storytelling, masstige pricing, and revenue-focused
                go-to-market campaigns—with a long-term goal to build and scale my own venture.
              </p>
            </div>

            <div className="lg:col-span-4">
              <p className="mb-3 text-xs font-medium uppercase tracking-[0.18em] text-zinc-400">
                Primary Domain Pillars
              </p>
              <div className="flex flex-wrap gap-2">
                {CORE_DOMAINS.map((domain) => (
                  <span
                    key={domain}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-zinc-200 transition-colors hover:border-blue-400/40 hover:bg-blue-500/10"
                  >
                    {domain}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Interactive Bento Cards */}
        <div className="grid gap-5 md:grid-cols-2">
          {ABOUT_HIGHLIGHTS.map((item, idx) => {
            const Icon = ICON_MAP[item.id] || Settings;
            const isBlue = item.accent === 'blue';

            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -4 }}
                className="group glass-card relative overflow-hidden rounded-3xl p-6 sm:p-7 transition-colors duration-300 hover:border-white/20"
              >
                {/* Hover Radial Glow */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100 ${
                    isBlue ? 'bg-blue-500/20' : 'bg-violet-500/20'
                  }`}
                />

                <div className="relative flex items-start justify-between gap-4">
                  <span className="text-xs font-medium uppercase tracking-[0.16em] text-zinc-500">
                    {item.tag}
                  </span>
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] transition-transform duration-300 group-hover:scale-105 ${
                      isBlue ? 'text-blue-400' : 'text-violet-400'
                    }`}
                  >
                    <Icon className="h-5 w-5" strokeWidth={1.75} />
                  </div>
                </div>

                <h3 className="mt-5 font-display text-xl font-semibold text-white">
                  {item.title}
                </h3>
                <p
                  className={`mt-1 text-sm font-medium ${
                    isBlue ? 'text-blue-300/90' : 'text-violet-300/90'
                  }`}
                >
                  {item.subtitle}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                  {item.description}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
