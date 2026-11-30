import { motion, useReducedMotion } from 'framer-motion';

const FLOATING_PARTICLES = [
  { top: '14%', left: '12%', size: 4, delay: 0, duration: 7 },
  { top: '28%', left: '84%', size: 5, delay: 1.2, duration: 9 },
  { top: '46%', left: '20%', size: 3, delay: 2.1, duration: 8 },
  { top: '62%', left: '76%', size: 4, delay: 0.7, duration: 10 },
  { top: '78%', left: '34%', size: 5, delay: 1.8, duration: 8.5 },
  { top: '18%', left: '54%', size: 3, delay: 2.8, duration: 7.5 },
];

export default function AmbientBackground() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Subtle linear grid */}
      <div className="subtle-grid absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_80%_60%_at_50%_15%,#000_40%,transparent_100%)]" />

      {/* Top Electric Blue Orb */}
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : {
                x: [0, 30, -15, 0],
                y: [0, -20, 15, 0],
                scale: [1, 1.06, 0.96, 1],
              }
        }
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-40 left-1/4 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-blue-600/15 blur-[130px]"
      />

      {/* Right Subtle Violet Orb */}
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : {
                x: [0, -25, 20, 0],
                y: [0, 25, -15, 0],
                scale: [1, 0.95, 1.05, 1],
              }
        }
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/3 -right-32 h-[480px] w-[480px] rounded-full bg-violet-600/12 blur-[140px]"
      />

      {/* Lower Accent Orb */}
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : {
                x: [0, 20, -20, 0],
                y: [0, -18, 12, 0],
              }
        }
        transition={{ duration: 24, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-0 left-1/3 h-[420px] w-[420px] rounded-full bg-blue-500/10 blur-[140px]"
      />

      {/* Minimal Floating Particles */}
      {!prefersReducedMotion &&
        FLOATING_PARTICLES.map((p, idx) => (
          <motion.span
            key={idx}
            style={{
              top: p.top,
              left: p.left,
              width: p.size,
              height: p.size,
            }}
            animate={{
              y: [0, -18, 0],
              opacity: [0.15, 0.55, 0.15],
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute rounded-full bg-gradient-to-tr from-blue-400 to-violet-400 shadow-[0_0_12px_rgba(96,165,250,0.65)]"
          />
        ))}
    </div>
  );
}
