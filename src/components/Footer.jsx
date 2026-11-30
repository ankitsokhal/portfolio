import { ArrowUp } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative border-t border-white/[0.08] bg-[#080808]/90 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 text-center sm:flex-row sm:text-left lg:px-8">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-[#121212] font-display text-xs font-bold text-white">
            AR
          </div>
          <div>
            <p className="text-sm font-medium text-zinc-200">
              Designed with purpose. Built with ambition.
            </p>
            <p className="mt-0.5 text-xs text-zinc-500">
              &copy; 2026 Ankit. All Rights Reserved.
            </p>
          </div>
        </div>

        <a
          href="#home"
          aria-label="Back to top"
          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs font-medium text-zinc-400 transition hover:border-blue-400/40 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
        >
          <span>Back to top</span>
          <ArrowUp className="h-3.5 w-3.5" />
        </a>
      </div>
    </footer>
  );
}
