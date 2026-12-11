import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { useSmoothScroll } from './smoothScrollContext';

const SECTIONS = [
  { id: 'hero', code: '01', label: 'Intro' },
  { id: 'experience', code: '02', label: 'Craft' },
  { id: 'projects', code: '03', label: 'Work' },
  { id: 'skills', code: '04', label: 'Stack' },
  { id: 'education', code: '05', label: 'Education' },
  { id: 'contact', code: '06', label: 'Contact' },
];

export default function ScrollProgressRail() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });
  const [activeId, setActiveId] = useState('hero');
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    const observers = [];
    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveId(id);
            }
          });
        },
        { rootMargin: '-38% 0px -45% 0px', threshold: 0.05 }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  return (
    <>
      {/* Top crimson editorial progress hairline */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 right-0 left-0 z-50 h-[2.5px] origin-left bg-gradient-to-r from-red-700 via-red-500 to-rose-400"
      />

      {/* Desktop right-edge chapter rail */}
      <aside
        aria-label="Section navigation"
        className="fixed top-1/2 right-5 z-40 hidden -translate-y-1/2 flex-col items-end gap-3.5 xl:flex"
      >
        {SECTIONS.map((sec) => {
          const isActive = activeId === sec.id;
          return (
            <button
              key={sec.id}
              type="button"
              onClick={() => scrollTo(`#${sec.id}`)}
              className="group flex items-center gap-2.5 text-right focus:outline-none"
            >
              <span
                className={`text-xs font-medium tracking-wide transition-all duration-300 ${
                  isActive
                    ? 'translate-x-0 text-red-400 opacity-100'
                    : 'translate-x-2 text-zinc-500 opacity-0 group-hover:translate-x-0 group-hover:opacity-100'
                }`}
              >
                {sec.code} · {sec.label}
              </span>
              <span
                className={`block h-[2px] transition-all duration-300 ${
                  isActive
                    ? 'w-7 bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.7)]'
                    : 'w-3 bg-zinc-700 group-hover:w-5 group-hover:bg-zinc-400'
                }`}
              />
            </button>
          );
        })}
      </aside>
    </>
  );
}
