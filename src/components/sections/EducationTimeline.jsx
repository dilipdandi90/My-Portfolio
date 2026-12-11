import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { GraduationCap } from 'lucide-react';
import SplitText from '../reactbits/SplitText';
import DecryptedText from '../reactbits/DecryptedText';
import SpotlightCard from '../reactbits/SpotlightCard';
import { MaskReveal } from '../motion/ScrollReveal';
import { education } from '../../data/portfolio';

export default function EducationTimeline() {
  const trackRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start 75%', 'end 75%'],
  });
  const lineScale = useSpring(scrollYProgress, { stiffness: 130, damping: 26 });

  return (
    <section
      id="education"
      className="relative border-t border-white/10 bg-[#0b0b0e] py-16 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-16 max-w-2xl">
          <DecryptedText
            text="05 · Academic Foundation"
            className="text-sm font-semibold tracking-wide text-red-400"
          />
          <h2 className="mt-3 text-4xl font-bold tracking-tight text-[#f4f1ea] sm:text-5xl">
            <SplitText text="Education & Degrees." tag="span" splitType="words" />
          </h2>
          <p className="mt-4 text-base leading-relaxed text-zinc-300 sm:text-lg">
            Academic qualifications across MCA, BCA, HSC, and SSC.
          </p>
        </div>

        {/* Scroll-scrubbed vertical timeline */}
        <div ref={trackRef} className="relative pl-8 sm:pl-12">
          <div className="absolute top-3 bottom-3 left-3 w-[2px] bg-white/10 sm:left-4" />
          <motion.div
            style={{ scaleY: lineScale }}
            className="absolute top-3 bottom-3 left-3 w-[2px] origin-top bg-gradient-to-b from-red-500 via-red-600 to-rose-400 sm:left-4"
          />

          <div className="space-y-6">
            {education.map((edu, idx) => (
              <MaskReveal key={edu.level} delay={idx * 0.06}>
                <div className="relative">
                  {/* Timeline node */}
                  <span className="absolute top-7 -left-[27px] flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#0b0b0e] bg-red-600 shadow-[0_0_12px_rgba(220,38,38,0.8)] sm:-left-[39px]">
                    <span className="h-1.5 w-1.5 rounded-full bg-white" />
                  </span>

                  <SpotlightCard className="p-5 sm:p-8">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-3">
                          <span className="inline-flex items-center gap-1.5 rounded-lg border border-red-500/40 bg-red-600/15 px-3 py-1 text-sm font-semibold text-red-400">
                            <GraduationCap className="h-4 w-4" />
                            {edu.level}
                          </span>
                          <span className="text-sm font-medium text-zinc-400">
                            Class of {edu.year}
                          </span>
                        </div>

                        <h3 className="mt-3 text-2xl font-bold tracking-tight text-[#f4f1ea] sm:text-[1.7rem]">
                          {edu.degree}
                        </h3>
                        <p className="mt-1 text-base font-medium text-zinc-200">
                          {edu.institution}
                        </p>
                      </div>

                      <div className="rounded-xl border border-white/10 bg-black/50 px-5 py-3 text-right">
                        <p className="text-xs font-medium text-zinc-400">Percentage</p>
                        <p className="text-2xl font-extrabold text-red-400">{edu.score}</p>
                      </div>
                    </div>

                    <p className="mt-4 border-t border-white/10 pt-4 text-base text-zinc-300">
                      {edu.note}
                    </p>
                  </SpotlightCard>
                </div>
              </MaskReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
