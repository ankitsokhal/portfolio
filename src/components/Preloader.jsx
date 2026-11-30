import { motion, AnimatePresence } from 'framer-motion';

export default function Preloader({ isLoading }) {
  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
          }}
          aria-label="Loading portfolio"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#080808]"
        >
          {/* Ambient center glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-64 w-64 rounded-full bg-gradient-to-tr from-blue-600/20 via-violet-500/15 to-transparent blur-3xl"
          />

          <motion.div
            initial={{ scale: 0.88, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex flex-col items-center gap-5"
          >
            <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl border border-white/10 bg-[#121212] shadow-glass">
              <motion.span
                aria-hidden="true"
                animate={{ rotate: 360 }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0 rounded-2xl border border-transparent border-t-blue-500/80 border-r-violet-500/60"
              />
              <span className="font-display text-2xl font-bold tracking-tight gradient-text">
                AR
              </span>
            </div>

            <div className="flex flex-col items-center gap-2">
              <span className="text-xs font-medium uppercase tracking-[0.26em] text-zinc-400">
                Ankit
              </span>
              <div className="h-[2px] w-32 overflow-hidden rounded-full bg-white/10">
                <motion.div
                  initial={{ x: '-100%' }}
                  animate={{ x: '0%' }}
                  transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full w-full bg-gradient-to-r from-blue-500 via-violet-500 to-blue-400"
                />
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
