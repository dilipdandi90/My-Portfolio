import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowDown, ArrowRight, ArrowUpRight, Mail, MapPin } from 'lucide-react';
import SplitText from '../reactbits/SplitText';
import BlurText from '../reactbits/BlurText';
import DecryptedText from '../reactbits/DecryptedText';
import ShinyText from '../reactbits/ShinyText';
import Magnet from '../reactbits/Magnet';
import CrimsonThreads from '../reactbits/CrimsonThreads';
import LiveCodeStage from '../reactbits/LiveCodeStage';
import { useSmoothScroll } from '../motion/smoothScrollContext';
import { profile } from '../../data/portfolio';

export default function HeroParallaxStage() {
  const containerRef = useRef(null);
  const { scrollTo } = useSmoothScroll();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  // MotionSites scroll-linked parallax transforms
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 110]);
  const contentScale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.72, 1], [1, 0.6, 0]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative flex min-h-[100svh] w-full items-center overflow-hidden bg-[#09090b] pt-24 pb-12 sm:pt-28 sm:pb-16"
    >
      {/* Parallax architectural backdrop + React Bits CrimsonThreads */}
      <motion.div
        style={{ scale: bgScale }}
        className="pointer-events-none absolute inset-0 origin-center"
      >
        <div className="bg-architectural-grid absolute inset-0 opacity-60" />
        <div className="bg-crimson-vignette absolute inset-0" />
        <CrimsonThreads />
        <div className="noise-overlay absolute inset-0" />
      </motion.div>

      {/* Scroll-linked main hero composition */}
      <motion.div
        style={{ y: contentY, scale: contentScale, opacity: contentOpacity }}
        className="relative z-10 mx-auto w-full max-w-6xl px-4 will-change-transform sm:px-6"
      >
        {/* Top meta bar */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
          <div className="flex items-center gap-3">
            <span className="inline-block h-2.5 w-2.5 rounded-full bg-red-500 shadow-[0_0_12px_#ef4444]" />
            <DecryptedText
              text="Software Developer · Pune, Maharashtra, India"
              animateOn="view"
              speed={28}
              className="text-sm font-medium text-zinc-300"
            />
          </div>
          <div className="flex flex-wrap items-center gap-2 text-sm text-zinc-300">
            <MapPin className="h-4 w-4 text-red-500" />
            <span className="inline-flex items-center gap-1.5">
              <span>{profile.originFrom}</span>
              <ArrowRight className="h-3.5 w-3.5 text-red-400" />
              <span>{profile.originTo}</span>
            </span>
            <span className="text-zinc-700">·</span>
            <ShinyText text={profile.availability} className="text-sm font-semibold" />
          </div>
        </div>

        {/* Display headline — single line */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <p className="text-sm font-semibold tracking-wide text-red-400 sm:text-base">
              Frontend Craft &amp; Java Spring Boot Architecture
            </p>
            <span className="hidden text-zinc-600 sm:inline">·</span>
            <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-0.5 text-xs font-medium text-zinc-300 sm:text-sm">
              1.5+ years building production web apps
            </span>
          </div>

          <h1 className="text-[clamp(2.2rem,8.3vw,4.9rem)] max-[385px]:text-[1.95rem] leading-[1.04] font-extrabold tracking-[-0.03em] text-[#f4f1ea] whitespace-nowrap sm:tracking-tight">
            <SplitText
              text="Dilip Santosh"
              tag="span"
              delay={24}
              duration={0.62}
              className="mr-1.5 sm:mr-4"
            />
            <SplitText
              text="Dandi"
              tag="span"
              delay={32}
              duration={0.68}
              className="text-red-500"
            />
          </h1>
        </div>

        {/* Human statement + interactive live coding stage */}
        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <BlurText
              text="I build responsive, SEO-aware React and Next.js interfaces wired cleanly to Java Spring Boot REST APIs—with real attention to role-based access, form validation, and speed."
              delay={32}
              stepDuration={0.34}
              className="text-lg leading-relaxed text-zinc-200 sm:text-2xl"
            />

            <div className="mt-8 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <Magnet padding={40} magnetStrength={3.5} className="w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() => scrollTo('#projects')}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-red-600 px-7 py-3.5 text-sm font-semibold text-white transition-all hover:bg-red-500 hover:shadow-[0_0_30px_rgba(220,38,38,0.45)] sm:w-auto sm:py-4 sm:text-base"
                >
                  Inspect Projects
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </Magnet>

              <Magnet padding={40} magnetStrength={4} className="w-full sm:w-auto">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex w-full items-center justify-center gap-2.5 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3.5 text-sm font-medium text-[#f4f1ea] transition-colors hover:border-red-500/50 hover:bg-red-500/10 sm:w-auto sm:py-4 sm:text-base"
                >
                  <Mail className="h-4 w-4 text-red-400" />
                  {profile.email}
                </a>
              </Magnet>

              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-2 py-2 text-sm font-medium text-zinc-300 transition-colors hover:text-red-400 sm:justify-start sm:text-base"
              >
                LinkedIn / {profile.linkedinHandle}
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Right interactive live coding animation stage */}
          <div className="lg:col-span-6">
            <LiveCodeStage />
          </div>
        </div>

        {/* Scroll prompt */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.7 }}
          className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5"
        >
          <span className="text-sm text-zinc-400">
            Languages: {profile.languages.join(' · ')}
          </span>
          <button
            type="button"
            onClick={() => scrollTo('#experience')}
            className="group flex items-center gap-2 text-sm font-medium text-zinc-300 transition-colors hover:text-red-400"
          >
            Scroll to explore
            <motion.span
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ArrowDown className="h-4 w-4 text-red-500" />
            </motion.span>
          </button>
        </motion.div>
      </motion.div>
    </section>
  );
}
