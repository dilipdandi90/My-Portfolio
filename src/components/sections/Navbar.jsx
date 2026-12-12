import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import Magnet from '../reactbits/Magnet';
import { useSmoothScroll } from '../motion/smoothScrollContext';
import { profile } from '../../data/portfolio';

const NAV_LINKS = [
  { label: 'Experience', href: '#experience' },
  { label: 'Work', href: '#projects' },
  { label: 'Stack', href: '#skills' },
  { label: 'Education', href: '#education' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (href) => {
    setMobileOpen(false);
    requestAnimationFrame(() => {
      scrollTo(href, -72);
    });
  };

  return (
    <header className="fixed top-0 right-0 left-0 z-40 py-3.5 sm:py-4">
      {/* Separate GPU-composited backdrop layer prevents Chrome backdrop-filter blink/flicker on click & scroll */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 -z-10 border-b border-white/10 bg-[#09090b]/90 backdrop-blur-xl transition-opacity duration-300 ${
          scrolled || mobileOpen ? 'opacity-100' : 'opacity-0'
        }`}
      />

      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 sm:px-6">
        <button
          type="button"
          onClick={() => handleNav('#hero')}
          className="group flex min-w-0 items-center gap-2.5 text-left [-webkit-tap-highlight-color:transparent] focus:outline-none sm:gap-3.5"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-red-500/40 bg-red-600/15 text-sm font-extrabold tracking-tight text-[#f4f1ea] transition-colors duration-200 group-hover:bg-red-600 group-hover:text-white sm:h-10 sm:w-10 sm:text-base">
            {profile.monogram}
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-bold tracking-tight text-[#f4f1ea] sm:text-base">
              {profile.shortName}
            </p>
            <p className="flex items-center gap-1.5 truncate text-[11px] font-medium text-zinc-400 sm:text-xs">
              <span className="inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-red-500 animate-pulse" />
              <span className="truncate sm:hidden">Pune, India</span>
              <span className="hidden sm:inline">Pune, Maharashtra, India</span>
            </p>
          </div>
        </button>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {NAV_LINKS.map((item) => (
            <button
              key={item.href}
              type="button"
              onClick={() => handleNav(item.href)}
              className="group relative py-1 text-sm font-medium text-zinc-300 transition-colors duration-200 hover:text-white focus:outline-none"
            >
              {item.label}
              <span className="absolute -bottom-0.5 left-0 h-[2px] w-0 bg-red-500 transition-[width] duration-300 group-hover:w-full" />
            </button>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <Magnet padding={30} magnetStrength={4} className="inline-block">
            <button
              type="button"
              onClick={() => handleNav('#contact')}
              className="inline-flex items-center gap-1 rounded-full border border-red-500/40 bg-red-600/90 px-3 py-1.5 text-xs font-semibold text-white transition-colors duration-200 [-webkit-tap-highlight-color:transparent] hover:bg-red-500 hover:shadow-[0_0_24px_rgba(220,38,38,0.45)] focus:outline-none md:gap-1.5 md:px-5 md:py-2.5 md:text-sm"
            >
              Let&apos;s Talk
              <ArrowUpRight className="h-3.5 w-3.5 md:h-4 md:w-4" />
            </button>
          </Magnet>

          <motion.button
            type="button"
            whileTap={{ scale: 0.92 }}
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-[#f4f1ea] transition-colors duration-200 [-webkit-tap-highlight-color:transparent] focus:outline-none md:hidden"
          >
            <AnimatePresence mode="wait" initial={false}>
              {mobileOpen ? (
                <motion.span
                  key="close"
                  initial={{ opacity: 0, rotate: -90, scale: 0.7 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 90, scale: 0.7 }}
                  transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                  className="flex items-center justify-center"
                >
                  <X className="h-4 w-4 text-red-400" />
                </motion.span>
              ) : (
                <motion.span
                  key="menu"
                  initial={{ opacity: 0, rotate: 90, scale: 0.7 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: -90, scale: 0.7 }}
                  transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                  className="flex items-center justify-center"
                >
                  <Menu className="h-4 w-4" />
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-b border-white/10 bg-[#09090b]/98 md:hidden"
          >
            {/* Animated crimson accent line */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              exit={{ scaleX: 0 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="h-[1px] origin-left bg-gradient-to-r from-red-500/70 via-red-400/30 to-transparent"
            />

            <div className="flex flex-col gap-1 px-4 pt-3 pb-5">
              {NAV_LINKS.map((item, idx) => (
                <motion.button
                  key={item.href}
                  type="button"
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{
                    duration: 0.24,
                    delay: 0.04 + idx * 0.045,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleNav(item.href)}
                  className="group flex items-center justify-between rounded-xl px-3 py-2.5 text-left text-base font-medium text-zinc-200 transition-colors [-webkit-tap-highlight-color:transparent] hover:bg-white/[0.04] hover:text-red-400"
                >
                  <span className="flex items-center gap-3">
                    <span className="text-xs font-semibold text-red-500/80">
                      0{idx + 1}
                    </span>
                    <span>{item.label}</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-zinc-600 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-red-400" />
                </motion.button>
              ))}

              <motion.button
                type="button"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 6 }}
                transition={{
                  duration: 0.24,
                  delay: 0.06 + NAV_LINKS.length * 0.045,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileTap={{ scale: 0.96 }}
                onClick={() => handleNav('#contact')}
                className="mt-3 inline-flex w-fit items-center gap-2 rounded-full bg-red-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors [-webkit-tap-highlight-color:transparent] hover:bg-red-500"
              >
                Get in touch
                <ArrowUpRight className="h-4 w-4" />
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
