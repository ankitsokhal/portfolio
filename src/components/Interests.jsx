import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Rocket,
  TrendingUp,
  Wallet,
  Sparkles,
  PieChart,
  Truck,
  Settings,
} from 'lucide-react';
import SectionHeading from './SectionHeading';
import { INTERESTS } from '../data/portfolioData';

const INTEREST_ICONS = {
  'Operations & Supply Chain Management': Truck,
  'Marketing & Brand Strategy': Sparkles,
  'Process Optimization & Lean Systems': Settings,
  'Consumer Insights & Market Segmentation': PieChart,
  'Product Development & Go-To-Market': Rocket,
  'Business Development & Entrepreneurship': TrendingUp,
  'Financial & Unit Economics': Wallet,
};

export default function Interests() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const selected = INTERESTS[selectedIndex];
  const SelectedIcon = INTEREST_ICONS[selected.name] || Sparkles;

  return (
    <section id="interests" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <SectionHeading
          eyebrow="Domain Focus & Interests"
          title="Where Operations precision meets Marketing growth."
          subtitle="Select any focus area below to see how it connects to my coursework and live projects."
        />

        <div className="grid gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Interactive Selector Pills */}
          <div className="flex flex-wrap gap-3 lg:col-span-7 lg:content-start">
            {INTERESTS.map((interest, idx) => {
              const Icon = INTEREST_ICONS[interest.name] || Sparkles;
              const isSelected = idx === selectedIndex;

              return (
                <motion.button
                  key={interest.name}
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className={`group flex items-center gap-3 rounded-2xl border px-4 py-3.5 text-left transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
                    isSelected
                      ? 'border-blue-400/50 bg-gradient-to-r from-blue-500/15 to-violet-500/15 text-white shadow-glow'
                      : 'border-white/10 bg-[#121212]/75 text-zinc-300 hover:border-white/25 hover:text-white'
                  }`}
                >
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${
                      isSelected
                        ? 'border-blue-400/40 bg-blue-500/20 text-blue-300'
                        : 'border-white/10 bg-white/[0.04] text-zinc-400 group-hover:text-blue-300'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="text-sm font-medium">{interest.name}</span>
                </motion.button>
              );
            })}
          </div>

          {/* Spotlight Detail Panel */}
          <div className="lg:col-span-5">
            <div className="glass-card relative flex h-full min-h-[240px] flex-col justify-between overflow-hidden rounded-3xl p-7">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-gradient-to-br from-blue-500/20 to-violet-500/20 blur-3xl"
              />

              <AnimatePresence mode="wait">
                <motion.div
                  key={selected.name}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="relative flex h-full flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-xs font-medium uppercase tracking-[0.18em] text-blue-300">
                        Focus Spotlight
                      </span>
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] text-blue-400">
                        <SelectedIcon className="h-5 w-5" />
                      </div>
                    </div>

                    <h3 className="mt-4 font-display text-2xl font-bold text-white">
                      {selected.name}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
                      {selected.summary}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-xs">
                    <span className="text-zinc-500">Practical Link</span>
                    <span className="font-medium text-violet-300">
                      {selected.connection}
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
