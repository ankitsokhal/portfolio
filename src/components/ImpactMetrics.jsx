import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  TrendingUp,
  Percent,
  Gauge,
  Zap,
  ArrowUpRight,
  X,
  CheckCircle2,
} from 'lucide-react';
import SectionHeading from './SectionHeading';
import { IMPACT_METRICS } from '../data/portfolioData';

const METRIC_ICONS = {
  revenue: TrendingUp,
  margin: Percent,
  capacity: Gauge,
  throughput: Zap,
};

export default function ImpactMetrics() {
  const [selectedMetric, setSelectedMetric] = useState(null);

  useEffect(() => {
    if (!selectedMetric) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedMetric(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedMetric]);

  return (
    <section
      id="impact"
      className="relative border-y border-white/[0.06] bg-[#0b0b0f]/70 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <SectionHeading
          eyebrow="Verifiable Impact & Outcomes"
          title="Quantified results across Operations and Marketing."
          subtitle="Click any metric card to explore the strategy, shop-floor data, and unit economics behind each result."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {IMPACT_METRICS.map((metric, idx) => {
            const Icon = METRIC_ICONS[metric.id] || TrendingUp;
            const isBlue = metric.accent === 'blue';

            return (
              <motion.button
                key={metric.id}
                type="button"
                onClick={() => setSelectedMetric(metric)}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.07,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -4 }}
                className="group glass-card relative flex flex-col justify-between overflow-hidden rounded-3xl p-6 text-left transition-all duration-300 hover:border-white/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100 ${
                    isBlue ? 'bg-blue-500/25' : 'bg-violet-500/25'
                  }`}
                />

                <div className="relative">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${
                        isBlue
                          ? 'border-blue-500/30 bg-blue-500/10 text-blue-300'
                          : 'border-violet-500/30 bg-violet-500/10 text-violet-300'
                      }`}
                    >
                      {metric.domain}
                    </span>

                    <div
                      className={`flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] ${
                        isBlue ? 'text-blue-400' : 'text-violet-400'
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                  </div>

                  <p className="mt-5 font-display text-3xl font-bold tracking-tight text-white">
                    {metric.value}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-zinc-200">
                    {metric.label}
                  </p>
                  <p className="mt-2.5 text-xs leading-relaxed text-zinc-400">
                    {metric.summary}
                  </p>
                </div>

                <div className="relative mt-5 flex items-center justify-between border-t border-white/[0.07] pt-3.5 text-xs font-medium text-blue-300/90 group-hover:text-blue-300">
                  <span>View breakdown</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Metric Story Modal */}
      <AnimatePresence>
        {selectedMetric && (
          <motion.div
            key="metric-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedMetric(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="metric-modal-title"
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="glass-card relative w-full max-w-lg rounded-3xl border border-white/15 bg-[#111115] p-6 sm:p-8 shadow-glass"
            >
              <button
                type="button"
                onClick={() => setSelectedMetric(null)}
                aria-label="Close metric breakdown"
                className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] text-zinc-400 transition hover:border-white/25 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="inline-flex items-center rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-300">
                {selectedMetric.domain}
              </span>

              <div className="mt-4 flex items-baseline gap-3">
                <span className="font-display text-3xl font-bold gradient-text">
                  {selectedMetric.value}
                </span>
                <span className="text-sm font-medium text-zinc-300">
                  {selectedMetric.label}
                </span>
              </div>

              <h3
                id="metric-modal-title"
                className="mt-3 font-display text-xl font-bold text-white"
              >
                {selectedMetric.storyTitle}
              </h3>

              <ul className="mt-5 space-y-3 border-t border-white/10 pt-5">
                {selectedMetric.storyPoints.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-sm leading-relaxed text-zinc-300"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex justify-end border-t border-white/10 pt-4">
                <button
                  type="button"
                  onClick={() => setSelectedMetric(null)}
                  className="rounded-full border border-white/15 bg-white/[0.06] px-5 py-2 text-xs font-semibold text-white transition hover:bg-white/[0.12]"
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
