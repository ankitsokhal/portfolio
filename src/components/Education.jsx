import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { GraduationCap, BookOpen, CheckCircle2, Sparkles } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { EDUCATION_TIMELINE } from '../data/portfolioData';

export default function Education() {
  const containerRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 65%'],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="education" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <SectionHeading
          eyebrow="Education"
          title="Academic foundation in economics, operations, and marketing."
          subtitle="A structured progression from quantitative economic analysis to cross-functional MBA specialization in Operations and Marketing."
        />

        <div ref={containerRef} className="relative pl-8 sm:pl-12">
          {/* Static background track */}
          <div
            aria-hidden="true"
            className="absolute bottom-4 left-[11px] top-4 w-[2px] rounded-full bg-white/10 sm:left-[19px]"
          />

          {/* Scroll-animated gradient line */}
          <motion.div
            aria-hidden="true"
            style={{
              scaleY: prefersReducedMotion ? 1 : lineScaleY,
              originY: 0,
            }}
            className="absolute bottom-4 left-[11px] top-4 w-[2px] rounded-full bg-gradient-to-b from-blue-500 via-violet-500 to-blue-400 sm:left-[19px]"
          />

          <div className="space-y-8">
            {EDUCATION_TIMELINE.map((edu, idx) => (
              <motion.article
                key={edu.id}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative"
              >
                {/* Timeline Node */}
                <div
                  aria-hidden="true"
                  className={`absolute -left-8 top-7 flex h-6 w-6 items-center justify-center rounded-full border sm:-left-12 sm:h-10 sm:w-10 ${
                    edu.isCurrent
                      ? 'border-blue-400/60 bg-[#0d1424] text-blue-400 shadow-glow'
                      : 'border-violet-400/50 bg-[#141022] text-violet-300 shadow-glow-violet'
                  }`}
                >
                  {edu.isCurrent ? (
                    <GraduationCap className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  ) : (
                    <BookOpen className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  )}
                </div>

                {/* Card */}
                <div className="glass-card group rounded-3xl p-6 sm:p-8 transition-all duration-300 hover:border-white/20">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="mb-2 inline-flex items-center gap-2">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium ${
                            edu.isCurrent
                              ? 'border-blue-500/30 bg-blue-500/10 text-blue-300'
                              : 'border-violet-500/30 bg-violet-500/10 text-violet-300'
                          }`}
                        >
                          {edu.isCurrent ? (
                            <Sparkles className="h-3 w-3" />
                          ) : (
                            <CheckCircle2 className="h-3 w-3" />
                          )}
                          {edu.status}
                        </span>
                      </div>

                      <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                        {edu.degree}
                      </h3>
                      <p className="mt-1 text-base font-medium text-zinc-300">
                        {edu.institution}
                      </p>
                    </div>

                    <span className="rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-1.5 font-display text-xs font-semibold uppercase tracking-wider text-zinc-400">
                      {edu.shortTitle}
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-zinc-400 sm:text-base">
                    {edu.summary}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {edu.focusAreas.map((area) => (
                      <span
                        key={area}
                        className="rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1 text-xs text-zinc-300"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
