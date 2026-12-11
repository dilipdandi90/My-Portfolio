import { Fragment, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, ChevronRight, Layers, Sparkles, X } from 'lucide-react';
import SplitText from '../reactbits/SplitText';
import DecryptedText from '../reactbits/DecryptedText';
import SpotlightCard from '../reactbits/SpotlightCard';
import TiltedCard from '../reactbits/TiltedCard';
import Magnet from '../reactbits/Magnet';
import { ScrollScaleFrame } from '../motion/ScrollReveal';
import { projects } from '../../data/portfolio';

export default function ProjectScrollDeck() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section
      id="projects"
      className="relative border-t border-white/10 bg-[#0b0b0e] py-16 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <div>
            <DecryptedText
              text="03 · Selected Systems & Builds"
              className="text-sm font-semibold tracking-wide text-red-400"
            />
            <h2 className="mt-3 text-4xl font-bold tracking-tight text-[#f4f1ea] sm:text-5xl">
              <SplitText text="Built to ship, not sit in drafts." tag="span" splitType="words" />
            </h2>
          </div>
          <p className="max-w-lg text-base leading-relaxed text-zinc-300">
            Real web applications spanning live transit GPS tracking, multi-role hospital
            scheduling, and SEO-tuned real estate platforms wired to Java Spring Boot and AWS S3.
          </p>
        </div>

        {/* Scroll-linked unfolding project deck */}
        <div className="grid gap-8 md:grid-cols-2">
          {projects.map((project) => (
            <ScrollScaleFrame key={project.id}>
              <TiltedCard rotateAmplitude={5} scaleOnHover={1.015} className="h-full">
                <SpotlightCard className="flex h-full flex-col justify-between p-5 sm:p-8">
                  <div>
                    {/* Top row */}
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="text-sm font-semibold text-red-400">
                        {project.index} · {project.category}
                      </span>
                      <span className="rounded-full border border-red-500/30 bg-red-500/10 px-3 py-1 text-xs font-medium text-red-300">
                        {project.impact}
                      </span>
                    </div>

                    <h3 className="mt-4 text-2xl font-bold tracking-tight text-[#f4f1ea] sm:text-[1.75rem]">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-base font-medium text-zinc-400">
                      {project.subtitle}
                    </p>

                    <p className="mt-4 text-base leading-relaxed text-zinc-200">
                      {project.summary}
                    </p>

                    {/* Architecture flow readout */}
                    <div className="mt-5 rounded-xl border border-white/10 bg-black/50 px-4 py-3">
                      <div className="flex items-center gap-1.5 text-xs font-medium text-zinc-400">
                        <Layers className="h-3.5 w-3.5 text-red-500" />
                        Architecture Flow
                      </div>
                      <div className="mt-1.5 flex flex-wrap items-center gap-1.5 text-sm font-medium text-zinc-200">
                        {project.architecture.map((step, i) => (
                          <Fragment key={step}>
                            <span>{step}</span>
                            {i < project.architecture.length - 1 && (
                              <ChevronRight className="h-3.5 w-3.5 shrink-0 text-red-400" />
                            )}
                          </Fragment>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Stack & action */}
                  <div className="mt-6 border-t border-white/10 pt-5">
                    <div className="flex flex-wrap gap-2">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium text-zinc-200 sm:text-sm"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-5 flex items-center justify-between">
                      <Magnet padding={25} magnetStrength={4}>
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-red-400 transition-colors hover:text-red-300 sm:text-base"
                        >
                          Inspect Case Breakdown
                          <ArrowUpRight className="h-4 w-4" />
                        </button>
                      </Magnet>
                    </div>
                  </div>
                </SpotlightCard>
              </TiltedCard>
            </ScrollScaleFrame>
          ))}
        </div>
      </div>

      {/* Case Breakdown Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88svh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-red-500/30 bg-[#111114] p-6 shadow-2xl sm:p-9"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project breakdown"
                className="absolute top-5 right-5 flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-zinc-400 transition-colors hover:border-red-500/40 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>

              <span className="text-sm font-semibold text-red-400">
                {selectedProject.index} · {selectedProject.category}
              </span>
              <h3 className="mt-2 text-2xl font-bold tracking-tight text-[#f4f1ea] sm:text-3xl">
                {selectedProject.title}
              </h3>
              <p className="mt-1 text-base text-zinc-400">{selectedProject.subtitle}</p>

              <div className="mt-5 rounded-xl border border-white/10 bg-black/50 p-4">
                <p className="text-xs font-medium text-zinc-400">System Pipeline</p>
                <div className="mt-1.5 flex flex-wrap items-center gap-1.5 text-sm font-medium text-red-300 sm:text-base">
                  {selectedProject.architecture.map((step, i) => (
                    <Fragment key={step}>
                      <span>{step}</span>
                      {i < selectedProject.architecture.length - 1 && (
                        <ChevronRight className="h-4 w-4 shrink-0 text-red-500" />
                      )}
                    </Fragment>
                  ))}
                </div>
              </div>

              <div className="mt-6 space-y-3">
                <p className="flex items-center gap-2 text-sm font-semibold text-zinc-300">
                  <Sparkles className="h-4 w-4 text-red-500" />
                  Implementation Notes
                </p>
                <ul className="space-y-3">
                  {selectedProject.points.map((pt, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 text-base leading-relaxed text-zinc-200"
                    >
                      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-red-500" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap gap-2 border-t border-white/10 pt-5">
                {selectedProject.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1 text-sm font-medium text-zinc-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
