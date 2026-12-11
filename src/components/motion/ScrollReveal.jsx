import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

/**
 * MotionSites-inspired clip-path & subtle vertical reveal on viewport entry.
 */
export function MaskReveal({ children, delay = 0, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28, clipPath: 'inset(0 0 18% 0)' }}
      whileInView={{ opacity: 1, y: 0, clipPath: 'inset(0 0 0% 0)' }}
      viewport={{ once: true, margin: '-70px' }}
      transition={{ duration: 0.72, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * MotionSites scroll-linked depth wrapper driven by container scroll progress.
 */
export function ScrollScaleFrame({ children, className = '' }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'center center'],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [0.95, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.45, 1], [0.55, 0.9, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [36, 0]);

  return (
    <motion.div
      ref={ref}
      style={{ scale, opacity, y }}
      className={`will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
}
