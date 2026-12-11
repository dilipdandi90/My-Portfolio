import { motion } from 'motion/react';
import { useMemo } from 'react';

/**
 * React Bits — BlurText
 * Reveals words or characters from blurred + offset state into crisp focus.
 */
export default function BlurText({
  text = '',
  delay = 75,
  className = '',
  animateBy = 'words',
  direction = 'top',
  stepDuration = 0.38,
  as = 'p',
}) {
  const elements = useMemo(
    () => (animateBy === 'words' ? text.split(' ') : text.split('')),
    [text, animateBy]
  );

  const yOffset = direction === 'top' ? -18 : 18;
  const Tag = motion[as] || motion.p;

  return (
    <Tag className={`flex flex-wrap ${className}`} aria-label={text}>
      {elements.map((segment, index) => (
        <motion.span
          key={`${segment}-${index}`}
          initial={{ filter: 'blur(10px)', opacity: 0, y: yOffset }}
          whileInView={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: stepDuration,
            delay: (index * delay) / 1000,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="inline-block will-change-[transform,filter,opacity]"
        >
          {segment === ' ' ? '\u00A0' : segment}
          {animateBy === 'words' && index < elements.length - 1 ? '\u00A0' : ''}
        </motion.span>
      ))}
    </Tag>
  );
}
