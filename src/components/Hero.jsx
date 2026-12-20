import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowDown, Sparkles, MapPin, Briefcase } from 'lucide-react';
import { HERO_DATA } from '../data/portfolioData';
import profileImg from '../assets/profile.jpg';

export default function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const words = HERO_DATA.greeting.split(' ');

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16 lg:pt-28"
    >
      {/* Top radial spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[620px] bg-hero-glow"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Content Column */}
          <div className="lg:col-span-7">
            {/* Status Pill */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05 }}
              className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-[#121212]/80 px-4 py-1.5 text-xs font-medium text-zinc-300 shadow-glass backdrop-blur-md"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-blue-500" />
              </span>
              <span>{HERO_DATA.status}</span>
            </motion.div>

            {/* Animated Heading */}
            <h1 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.08]">
              {words.map((word, idx) => {
                const isName = word.includes('Ankit');
                return (
                  <motion.span
                    key={`${word}-${idx}`}
                    initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.55,
                      delay: 0.12 + idx * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`mr-3 inline-block ${isName ? 'gradient-text' : ''}`}
                  >
                    {word}
                  </motion.span>
                );
              })}
            </h1>

            {/* Subheading */}
            <motion.p
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 text-base font-medium tracking-wide text-blue-300/95 sm:text-lg"
            >
              {HERO_DATA.subheading}
            </motion.p>

            {/* Intro Paragraph */}
            <motion.p
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.54, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-[1.075rem]"
            >
              {HERO_DATA.introduction}
            </motion.p>

            {/* Primary Domain Keyword Pills */}
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 flex flex-wrap gap-2"
            >
              {HERO_DATA.domainTags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1 text-xs font-medium text-zinc-300"
                >
                  {tag}
                </span>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.66, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <a
                href="#projects"
                className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full bg-gradient-to-r from-blue-600 to-violet-600 px-7 py-3.5 text-sm font-semibold text-white shadow-glow transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_45px_-5px_rgba(59,130,246,0.65)] focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <span>Explore My Work</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-7 py-3.5 text-sm font-semibold text-zinc-100 backdrop-blur-md transition-all duration-300 hover:border-blue-400/40 hover:bg-white/[0.09] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
              >
                <span>Let&apos;s Connect</span>
              </a>
            </motion.div>

            {/* Subtle Location Meta */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="mt-10 flex flex-wrap items-center gap-6 text-xs text-zinc-500"
            >
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-blue-400/80" />
                {HERO_DATA.location}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Briefcase className="h-3.5 w-3.5 text-violet-400/80" />
                Operations Management &amp; Marketing Strategy
              </span>
            </motion.div>
          </div>

          {/* Right Profile Portrait Column */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center lg:col-span-5"
          >
            <div className="relative">
              {/* Outer ambient glow */}
              <div
                aria-hidden="true"
                className="absolute -inset-2 rounded-full bg-gradient-to-tr from-blue-500/35 via-violet-500/25 to-white/10 opacity-80 blur-xl"
              />

              {/* Glass Round Portrait Frame */}
              <div className="glass-card relative rounded-full p-2.5 shadow-glass">
                <div className="group relative h-52 w-52 overflow-hidden rounded-full border border-white/15 bg-[#0b0b0e] sm:h-60 sm:w-60 lg:h-64 lg:w-64">
                  <img
                    src={profileImg}
                    alt="Ankit — MBA Student and Aspiring Entrepreneur"
                    className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                  />

                  {/* Subtle dark vignette & inner ring */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-t from-[#080808]/60 via-transparent to-transparent"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-white/15"
                  />
                </div>
              </div>
            </div>

            {/* Compact Focus Pill below circle */}
            <div className="mt-5 inline-flex items-center gap-3 rounded-full border border-white/10 bg-[#121212]/80 px-4 py-2 backdrop-blur-md shadow-glass">
              <Sparkles className="h-3.5 w-3.5 text-violet-400" />
              <span className="text-xs font-medium text-zinc-200">
                MBA &bull; Operations &amp; Marketing
              </span>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.95 }}
          className="mt-14 flex justify-center lg:mt-16"
        >
          <a
            href="#impact"
            aria-label="Scroll to Impact section"
            className="group flex flex-col items-center gap-2 text-xs font-medium uppercase tracking-[0.22em] text-zinc-500 transition-colors hover:text-zinc-200"
          >
            <span>Scroll</span>
            <motion.span
              animate={prefersReducedMotion ? undefined : { y: [0, 6, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              className="flex h-8 w-5 items-start justify-center rounded-full border border-white/15 p-1 group-hover:border-blue-400/50"
            >
              <ArrowDown className="h-3 w-3 text-blue-400" />
            </motion.span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
