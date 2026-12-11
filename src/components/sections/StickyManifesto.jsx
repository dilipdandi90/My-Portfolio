import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { Briefcase, Languages, Terminal } from 'lucide-react';
import SplitText from '../reactbits/SplitText';
import SpotlightCard from '../reactbits/SpotlightCard';
import DecryptedText from '../reactbits/DecryptedText';
import { MaskReveal } from '../motion/ScrollReveal';
import { experience, profile } from '../../data/portfolio';

export default function StickyManifesto() {
  const timelineRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 65%'],
  });
  const lineScaleY = useSpring(scrollYProgress, { stiffness: 140, damping: 28 });

  const job = experience[0];

  return (
    <section
      id="experience"
      className="relative border-t border-white/10 bg-[#09090b] py-16 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-14 lg:grid-cols-12 lg:items-start">
          {/* Sticky left narrative column (MotionSites scrollytelling pattern) */}
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <DecryptedText
              text="02 · Engineering Story & Experience"
              className="text-sm font-semibold tracking-wide text-red-400"
            />

            <h2 className="mt-4 text-4xl leading-[1.08] font-bold tracking-tight text-[#f4f1ea] sm:text-5xl">
              <SplitText
                text="Turning messy requirements into maintainable code."
                tag="span"
                splitType="words"
                delay={45}
              />
            </h2>

            <p className="mt-5 text-base leading-relaxed text-zinc-300 sm:text-lg">
              {profile.summary}
            </p>

            {/* Human detail card */}
            <div className="mt-8 rounded-2xl border border-white/10 bg-[#111114] p-6">
              <div className="flex items-center gap-2 text-sm font-semibold text-red-400">
                <Terminal className="h-4 w-4" />
                <span>How I actually work</span>
              </div>
              <p className="mt-3 text-base leading-relaxed text-zinc-200">
                {profile.humanNote}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-white/10 pt-4">
                <span className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-400">
                  <Languages className="h-4 w-4 text-red-500" />
                  Spoken:
                </span>
                {profile.languages.map((lang) => (
                  <span
                    key={lang}
                    className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1 text-sm font-medium text-zinc-200"
                  >
                    {lang}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Scrolling right work-experience column with scroll-scrubbed crimson spine */}
          <div className="lg:col-span-7">
            <MaskReveal>
              <div className="mb-8 rounded-2xl border border-red-500/30 bg-gradient-to-br from-red-950/35 via-[#111114] to-[#111114] p-6 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <span className="inline-flex items-center gap-2 rounded-full border border-red-500/30 bg-red-500/10 px-3.5 py-1 text-xs font-semibold text-red-400">
                      <Briefcase className="h-3.5 w-3.5" />
                      {job.status}
                    </span>
                    <h3 className="mt-3 text-2xl font-bold tracking-tight text-[#f4f1ea] sm:text-3xl">
                      {job.role}
                    </h3>
                    <p className="mt-1 text-base font-medium text-zinc-200">
                      {job.company} · {job.location}
                    </p>
                  </div>
                  <span className="rounded-xl border border-white/10 bg-black/40 px-3.5 py-1.5 text-sm font-medium text-zinc-200">
                    {job.period}
                  </span>
                </div>
                <p className="mt-4 text-base leading-relaxed text-zinc-300">
                  {job.overview}
                </p>
              </div>
            </MaskReveal>

            <div ref={timelineRef} className="relative pl-7 sm:pl-9">
              {/* Background track */}
              <div className="absolute top-2 bottom-2 left-2.5 w-[2px] bg-white/10" />
              {/* Scroll-scrubbed crimson spine */}
              <motion.div
                style={{ scaleY: lineScaleY }}
                className="absolute top-2 bottom-2 left-2.5 w-[2px] origin-top bg-gradient-to-b from-red-500 via-red-600 to-rose-400"
              />

              <div className="space-y-4">
                {job.highlights.map((item, idx) => (
                  <MaskReveal key={item.tag} delay={idx * 0.05}>
                    <div className="relative">
                      <span className="absolute top-7 -left-[22px] h-2.5 w-2.5 rounded-full border-2 border-[#09090b] bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.8)] sm:-left-[30px]" />
                      <SpotlightCard className="p-5 sm:p-6">
                        <div className="flex items-center justify-between gap-3">
                          <span className="text-sm font-semibold text-red-400">
                            {item.tag}
                          </span>
                          <span className="text-xs font-medium text-zinc-500">
                            0{idx + 1}
                          </span>
                        </div>
                        <p className="mt-2.5 text-base leading-relaxed text-zinc-200">
                          {item.text}
                        </p>
                      </SpotlightCard>
                    </div>
                  </MaskReveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
