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
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (href) => {
    setMobileOpen(false);
    scrollTo(href);
  };

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-40 transition-all duration-500 ${
        scrolled
          ? 'border-b border-white/10 bg-[#09090b]/85 py-3.5 backdrop-blur-xl'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 sm:px-6">
        <button
          type="button"
          onClick={() => handleNav('#hero')}
          className="group flex items-center gap-3 text-left focus:outline-none sm:gap-3.5"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-red-500/40 bg-red-600/15 text-base font-extrabold tracking-tight text-[#f4f1ea] transition-colors group-hover:bg-red-600 group-hover:text-white">
            {profile.monogram}
          </span>
          <div>
            <p className="text-sm font-bold tracking-tight text-[#f4f1ea] sm:text-base">
              {profile.shortName}
            </p>
            <p className="flex items-center gap-1.5 text-xs font-medium text-zinc-400">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-red-500 animate-pulse" />
              Pune, Maharashtra, India
            </p>
          </div>
        </button>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {NAV_LINKS.map((item) => (
            <button
              key={item.href}
              type="button"
              onClick={() => handleNav(item.href)}
              className="group relative text-sm font-medium text-zinc-300 transition-colors hover:text-white"
            >
              {item.label}
              <span className="absolute -bottom-1 left-0 h-[2px] w-0 bg-red-500 transition-all duration-300 group-hover:w-full" />
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Magnet padding={30} magnetStrength={4} className="hidden md:inline-block">
            <button
              type="button"
              onClick={() => handleNav('#contact')}
              className="inline-flex items-center gap-1.5 rounded-full border border-red-500/40 bg-red-600/90 px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-red-500 hover:shadow-[0_0_24px_rgba(220,38,38,0.45)]"
            >
              Let&apos;s Talk
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </Magnet>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-[#f4f1ea] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="border-b border-white/10 bg-[#09090b]/95 px-6 py-5 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-3">
              {NAV_LINKS.map((item) => (
                <button
                  key={item.href}
                  type="button"
                  onClick={() => handleNav(item.href)}
                  className="py-2 text-left text-base font-medium text-zinc-200 hover:text-red-400"
                >
                  {item.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => handleNav('#contact')}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-red-600 px-5 py-3 text-sm font-semibold text-white"
              >
                Get in touch
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
