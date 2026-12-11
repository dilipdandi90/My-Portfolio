import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const DEFAULT_FROM = { opacity: 0, y: 32 };
const DEFAULT_TO = { opacity: 1, y: 0 };

/**
 * React Bits — SplitText
 * Splits text into characters or words and animates them in using GSAP ScrollTrigger.
 */
export default function SplitText({
  text = '',
  className = '',
  delay = 35,
  duration = 0.65,
  ease = 'power3.out',
  splitType = 'chars',
  from = DEFAULT_FROM,
  to = DEFAULT_TO,
  threshold = 0.1,
  tag = 'p',
  onLetterAnimationComplete,
}) {
  const containerRef = useRef(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return undefined;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const targets = el.querySelectorAll('.rb-split-item');

    if (!targets.length) return undefined;

    if (prefersReduced) {
      gsap.set(targets, { opacity: 1, y: 0 });
      return undefined;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(targets, from, {
        ...to,
        duration,
        ease,
        stagger: delay / 1000,
        scrollTrigger: {
          trigger: el,
          start: `top ${(1 - threshold) * 100}%`,
          once: true,
        },
        onComplete: onLetterAnimationComplete,
      });
    }, containerRef);

    return () => ctx.revert();
  }, [text, delay, duration, ease, splitType, from, to, threshold, onLetterAnimationComplete]);

  const Tag = tag;
  const words = text.split(' ');

  return (
    <Tag ref={containerRef} className={`inline-block ${className}`} aria-label={text}>
      {words.map((word, wordIdx) => (
        <span key={`${word}-${wordIdx}`} className="inline-block whitespace-nowrap">
          {splitType === 'words' ? (
            <span className="rb-split-item inline-block will-change-transform">{word}</span>
          ) : (
            word.split('').map((char, charIdx) => (
              <span
                key={`${char}-${charIdx}`}
                className="rb-split-item inline-block will-change-transform"
              >
                {char}
              </span>
            ))
          )}
          {wordIdx < words.length - 1 && <span>&nbsp;</span>}
        </span>
      ))}
    </Tag>
  );
}
