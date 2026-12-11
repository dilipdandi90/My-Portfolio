import { useCallback, useEffect, useRef, useState } from 'react';

const DEFAULT_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/<>{}#*+';

/**
 * React Bits — DecryptedText
 * Cycles random characters before resolving into the target string.
 */
export default function DecryptedText({
  text = '',
  speed = 38,
  maxIterations = 10,
  sequential = true,
  characters = DEFAULT_CHARS,
  className = '',
  encryptedClassName = 'text-red-500/80',
  animateOn = 'view',
}) {
  const [displayText, setDisplayText] = useState(text);
  const isScramblingRef = useRef(false);
  const hasAnimatedRef = useRef(false);
  const containerRef = useRef(null);

  const runDecrypt = useCallback(() => {
    if (isScramblingRef.current) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setDisplayText(text);
      return;
    }

    isScramblingRef.current = true;
    let iteration = 0;
    const revealedIndices = new Set();

    const interval = setInterval(() => {
      iteration += 1;
      if (sequential) {
        const nextIndex = Math.floor((iteration / maxIterations) * text.length);
        for (let i = 0; i <= nextIndex; i += 1) {
          revealedIndices.add(i);
        }
      }

      const scrambled = text
        .split('')
        .map((char, idx) => {
          if (char === ' ') return ' ';
          if (sequential && revealedIndices.has(idx)) return char;
          if (!sequential && iteration >= maxIterations) return char;
          return characters[Math.floor(Math.random() * characters.length)];
        })
        .join('');

      setDisplayText(scrambled);

      if (iteration >= maxIterations + (sequential ? 4 : 0)) {
        clearInterval(interval);
        setDisplayText(text);
        isScramblingRef.current = false;
      }
    }, speed);
  }, [text, speed, maxIterations, sequential, characters]);

  useEffect(() => {
    if (animateOn !== 'view' && animateOn !== 'both') return undefined;
    const el = containerRef.current;
    if (!el) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimatedRef.current) {
            hasAnimatedRef.current = true;
            runDecrypt();
          }
        });
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [animateOn, runDecrypt]);

  return (
    <span
      ref={containerRef}
      onMouseEnter={animateOn === 'hover' || animateOn === 'both' ? runDecrypt : undefined}
      className={`inline-block font-sans ${className}`}
    >
      {displayText.split('').map((char, i) => {
        const isResolved = char === text[i];
        return (
          <span key={i} className={isResolved ? '' : encryptedClassName}>
            {char}
          </span>
        );
      })}
    </span>
  );
}
