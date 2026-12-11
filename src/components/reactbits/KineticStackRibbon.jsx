import { useLayoutEffect, useRef, useState } from 'react';
import { ChevronRight } from 'lucide-react';
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'motion/react';

function useContainerWidth(ref) {
  const [width, setWidth] = useState(0);

  useLayoutEffect(() => {
    const update = () => {
      if (ref.current) setWidth(ref.current.offsetWidth);
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, [ref]);

  return width;
}

function wrapRange(min, max, v) {
  const range = max - min;
  const mod = (((v - min) % range) + range) % range;
  return mod + min;
}

function VelocityTrack({ items, baseVelocity = 48, variant = 'obsidian' }) {
  const baseX = useMotionValue(0);
  const isPausedRef = useRef(false);
  const copyRef = useRef(null);
  const copyWidth = useContainerWidth(copyRef);

  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 45,
    stiffness: 320,
  });

  // Scroll-velocity boosts speed AND tilts badges dynamically like MotionSites ribbons
  const velocityFactor = useTransform(smoothVelocity, [0, 1200], [0, 4.2], {
    clamp: false,
  });
  const skewX = useTransform(smoothVelocity, [-1500, 0, 1500], [-10, 0, 10]);

  const x = useTransform(baseX, (v) => {
    if (copyWidth === 0) return '0px';
    return `${wrapRange(-copyWidth, 0, v)}px`;
  });

  const directionFactor = useRef(baseVelocity >= 0 ? 1 : -1);

  useAnimationFrame((_, delta) => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || isPausedRef.current) return;

    const speedScale = Math.abs(baseVelocity);
    if (velocityFactor.get() < 0) {
      directionFactor.current = baseVelocity >= 0 ? -1 : 1;
    } else if (velocityFactor.get() > 0) {
      directionFactor.current = baseVelocity >= 0 ? 1 : -1;
    }

    let moveBy = directionFactor.current * speedScale * (delta / 1000);
    moveBy += directionFactor.current * moveBy * Math.abs(velocityFactor.get());
    baseX.set(baseX.get() + moveBy);
  });

  const renderSet = (setKey, measure = false) => (
    <div
      key={setKey}
      ref={measure ? copyRef : null}
      className="flex shrink-0 items-center gap-4 pr-4"
    >
      {items.map((item) => (
        <div
          key={`${setKey}-${item.name}`}
          className={`group flex shrink-0 items-center gap-2.5 rounded-xl border px-3.5 py-2.5 transition-all duration-300 sm:gap-3 sm:rounded-2xl sm:px-5 sm:py-3 ${
            variant === 'crimson'
              ? 'border-red-500/30 bg-red-950/20 hover:border-red-400 hover:bg-red-600/20'
              : 'border-white/10 bg-[#141418]/90 hover:border-red-500/50 hover:bg-white/[0.06]'
          }`}
        >
          <span
            className={`h-2 w-2 rounded-full transition-transform duration-300 group-hover:scale-125 ${
              variant === 'crimson'
                ? 'bg-red-400 shadow-[0_0_10px_rgba(248,113,113,0.9)]'
                : 'bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.8)]'
            }`}
          />
          <span className="text-sm font-bold tracking-tight text-[#f4f1ea] sm:text-lg">
            {item.name}
          </span>
          <span className="rounded-md bg-white/[0.05] px-2 py-0.5 text-[11px] font-medium text-zinc-400 group-hover:text-zinc-200 sm:text-xs">
            {item.tag}
          </span>
        </div>
      ))}
    </div>
  );

  return (
    <div
      className="overflow-hidden py-1.5"
      onMouseEnter={() => {
        isPausedRef.current = true;
      }}
      onMouseLeave={() => {
        isPausedRef.current = false;
      }}
    >
      <motion.div
        style={{ x, skewX }}
        className="flex w-max items-center will-change-transform"
      >
        {[0, 1, 2, 3].map((idx) => renderSet(idx, idx === 0))}
      </motion.div>
    </div>
  );
}

/**
 * MotionSites-inspired Kinetic Stack Stage:
 * Scroll-velocity-reactive capsule tracks with dynamic 3D skew, crimson accents, and hover pause.
 */
export default function KineticStackRibbon({ rowOne = [], rowTwo = [] }) {
  const stageRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start end', 'end start'],
  });
  const glowX = useTransform(scrollYProgress, [0, 1], ['-20%', '85%']);

  return (
    <div
      ref={stageRef}
      className="relative mb-20 overflow-hidden border-y border-white/10 bg-[#0d0d10] py-8"
    >
      {/* Scroll-driven sweeping crimson spotlight behind the tracks */}
      <motion.div
        style={{ left: glowX }}
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 h-48 w-96 -translate-y-1/2 rounded-full bg-red-600/15 blur-[80px]"
      />

      {/* Subtle top label */}
      <div className="mx-auto mb-5 flex max-w-6xl items-center justify-between px-6">
        <span className="text-xs font-semibold tracking-wide text-red-400">
          Interactive Tech Flow · Scroll to accelerate, hover to pause
        </span>
        <span className="hidden items-center gap-1.5 text-xs text-zinc-500 sm:inline-flex">
          <span>Frontend</span>
          <ChevronRight className="h-3.5 w-3.5 text-red-500" />
          <span>API</span>
          <ChevronRight className="h-3.5 w-3.5 text-red-500" />
          <span>Cloud</span>
        </span>
      </div>

      {/* Counter-scrolling kinetic badge tracks */}
      <div className="relative space-y-3">
        <VelocityTrack items={rowOne} baseVelocity={42} variant="obsidian" />
        <VelocityTrack items={rowTwo} baseVelocity={-42} variant="crimson" />

        {/* Left & right edge fade masks */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-[#09090b] to-transparent sm:w-32" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-[#09090b] to-transparent sm:w-32" />
      </div>
    </div>
  );
}
