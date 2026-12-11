import { useState } from 'react';
import { motion } from 'motion/react';
import { Award } from 'lucide-react';
import KineticStackRibbon from '../reactbits/KineticStackRibbon';
import SplitText from '../reactbits/SplitText';
import DecryptedText from '../reactbits/DecryptedText';
import SpotlightCard from '../reactbits/SpotlightCard';
import { MaskReveal } from '../motion/ScrollReveal';
import { certifications, skillGroups } from '../../data/portfolio';

const RIBBON_ROW_ONE = [
  { name: 'React.js', tag: 'UI Core' },
  { name: 'Next.js', tag: 'SSR & SEO' },
  { name: 'JavaScript ES6+', tag: 'Language' },
  { name: 'Tailwind CSS', tag: 'Styling' },
  { name: 'Redux & Context', tag: 'State' },
  { name: 'Shadcn UI', tag: 'Components' },
  { name: 'Material UI', tag: 'Design System' },
];

const RIBBON_ROW_TWO = [
  { name: 'Java', tag: 'Backend' },
  { name: 'Spring Boot', tag: 'REST APIs' },
  { name: 'MySQL', tag: 'Database' },
  { name: 'Redis', tag: 'Caching' },
  { name: 'AWS S3', tag: 'Media Cloud' },
  { name: 'Postman', tag: 'API Testing' },
  { name: 'Docker', tag: 'Containers' },
  { name: 'Strapi CMS', tag: 'Headless' },
];

export default function SkillsArchitecture() {
  const [activeGroup, setActiveGroup] = useState('all');

  const visibleGroups =
    activeGroup === 'all'
      ? skillGroups
      : skillGroups.filter((group) => group.id === activeGroup);

  return (
    <section
      id="skills"
      className="relative border-t border-white/10 bg-[#09090b] py-16 sm:py-28 lg:py-32"
    >
      {/* MotionSites velocity-skewed kinetic badge showcase */}
      <KineticStackRibbon rowOne={RIBBON_ROW_ONE} rowTwo={RIBBON_ROW_TWO} />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <DecryptedText
              text="04 · Technical Stack & Certifications"
              className="text-sm font-semibold tracking-wide text-red-400"
            />
            <h2 className="mt-3 text-4xl font-bold tracking-tight text-[#f4f1ea] sm:text-5xl">
              <SplitText text="Tools I reach for daily." tag="span" splitType="words" />
            </h2>
          </div>

          {/* Filter pills */}
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setActiveGroup('all')}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${
                activeGroup === 'all'
                  ? 'bg-red-600 text-white'
                  : 'border border-white/10 bg-white/[0.04] text-zinc-300 hover:border-red-500/40 hover:text-white'
              }`}
            >
              All
            </button>
            {skillGroups.map((group) => (
              <button
                key={group.id}
                type="button"
                onClick={() => setActiveGroup(group.id)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${
                  activeGroup === group.id
                    ? 'bg-red-600 text-white'
                    : 'border border-white/10 bg-white/[0.04] text-zinc-300 hover:border-red-500/40 hover:text-white'
                }`}
              >
                {group.title.split(' ')[0]}
              </button>
            ))}
          </div>
        </div>

        {/* Skill groups */}
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {visibleGroups.map((group, idx) => (
            <MaskReveal key={group.id} delay={idx * 0.06}>
              <SpotlightCard className="h-full p-5 sm:p-8">
                <span className="text-sm font-semibold text-red-400">
                  {group.label}
                </span>
                <h3 className="mt-2 text-2xl font-bold tracking-tight text-[#f4f1ea] sm:text-[1.7rem]">
                  {group.title}
                </h3>
                <p className="mt-2 text-base text-zinc-300">{group.description}</p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <motion.span
                      key={item}
                      whileHover={{ y: -2, borderColor: 'rgba(239,68,68,0.55)' }}
                      className="rounded-lg border border-white/10 bg-black/50 px-3.5 py-1.5 text-sm font-medium text-zinc-200 transition-colors"
                    >
                      {item}
                    </motion.span>
                  ))}
                </div>
              </SpotlightCard>
            </MaskReveal>
          ))}
        </div>

        {/* Certifications ledger */}
        <div className="mt-16">
          <div className="mb-6 flex items-center gap-2 text-sm font-semibold text-zinc-300 sm:text-base">
            <Award className="h-4 w-4 text-red-500" />
            <span>Verified Coursework &amp; Certifications</span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {certifications.map((cert, i) => (
              <MaskReveal key={cert.title} delay={i * 0.05}>
                <div className="flex h-full flex-col justify-between rounded-xl border border-white/10 bg-[#111114]/85 p-5 transition-colors hover:border-red-500/40">
                  <div>
                    <p className="text-xs font-semibold text-red-400">
                      {cert.issuer}
                    </p>
                    <h4 className="mt-2 text-lg font-bold tracking-tight text-[#f4f1ea]">
                      {cert.title}
                    </h4>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-300">{cert.focus}</p>
                </div>
              </MaskReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
