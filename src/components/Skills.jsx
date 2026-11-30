import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Briefcase,
  LineChart,
  MessageSquare,
  Database,
  Table2,
  Megaphone,
  Settings,
  Puzzle,
  Users,
  Presentation,
  Rocket,
} from 'lucide-react';
import SectionHeading from './SectionHeading';
import { SKILLS } from '../data/portfolioData';

const SKILL_ICONS = {
  'Business Strategy': Briefcase,
  'Financial Analysis': LineChart,
  'Business Communication': MessageSquare,
  'Data Analysis': Database,
  'Microsoft Excel': Table2,
  'Marketing Fundamentals': Megaphone,
  'Operations Management': Settings,
  'Problem Solving': Puzzle,
  'Leadership & Teamwork': Users,
  'Presentation Skills': Presentation,
  Entrepreneurship: Rocket,
};

const CATEGORIES = ['All', ...new Set(SKILLS.map((skill) => skill.category))];

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const visibleSkills =
    selectedCategory === 'All'
      ? SKILLS
      : SKILLS.filter((skill) => skill.category === selectedCategory);

  return (
    <section id="skills" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <SectionHeading
          eyebrow="Skills & Expertise"
          title="Analytical depth paired with managerial execution."
          subtitle="Core business, financial, operational, and leadership competencies developed through economics training, MBA coursework, and practical projects."
        />

        {/* Interactive Category Filter */}
        <div
          role="tablist"
          aria-label="Filter skills by domain"
          className="mb-8 flex flex-wrap gap-2"
        >
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`relative rounded-full px-4 py-2 text-xs font-medium transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                  active
                    ? 'border border-blue-400/40 bg-blue-500/15 text-white shadow-glow'
                    : 'border border-white/10 bg-[#121212]/70 text-zinc-400 hover:border-white/20 hover:text-zinc-200'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Skills Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visibleSkills.map((skill, idx) => {
            const Icon = SKILL_ICONS[skill.name] || Briefcase;
            return (
              <motion.div
                key={skill.name}
                layout
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.4,
                  delay: idx * 0.04,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -3 }}
                className="group glass-card relative overflow-hidden rounded-2xl p-5 transition-all duration-300 hover:border-blue-400/35"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-blue-400 transition-colors group-hover:border-blue-400/40 group-hover:text-blue-300">
                      <Icon className="h-5 w-5" strokeWidth={1.75} />
                    </div>
                    <div>
                      <h3 className="font-display text-base font-semibold text-white">
                        {skill.name}
                      </h3>
                      <span className="text-[11px] font-medium uppercase tracking-wider text-zinc-500">
                        {skill.category}
                      </span>
                    </div>
                  </div>
                </div>

                <p className="mt-3.5 text-xs leading-relaxed text-zinc-400">
                  {skill.note}
                </p>

                {/* Animated activity progress indicator (no invented percentages) */}
                <div
                  aria-hidden="true"
                  className="mt-4 h-1 w-full overflow-hidden rounded-full bg-white/[0.06]"
                >
                  <div className="relative h-full w-full overflow-hidden rounded-full bg-gradient-to-r from-blue-500/40 via-violet-500/40 to-blue-500/40">
                    <span className="animate-shimmer-slide absolute inset-y-0 left-0 w-1/2 rounded-full bg-gradient-to-r from-transparent via-blue-400 to-transparent" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
