import { useEffect, useRef, useState } from 'react';

/**
 * React Bits — Magnet
 * Smoothly pulls interactive elements toward the pointer within range (auto-disabled on touch devices).
 */
export default function Magnet({
  children,
  padding = 55,
  disabled = false,
  magnetStrength = 3.2,
  activeTransition = 'transform 0.25s cubic-bezier(0.22, 1, 0.36, 1)',
  inactiveTransition = 'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)',
  className = '',
}) {
  const [isActive, setIsActive] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const magnetRef = useRef(null);

  useEffect(() => {
    if (disabled) return undefined;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;
    if (prefersReduced || isCoarsePointer) return undefined;

    const handleMouseMove = (e) => {
      if (!magnetRef.current) return;
      const { left, top, width, height } = magnetRef.current.getBoundingClientRect();
      const centerX = left + width / 2;
      const centerY = top + height / 2;
      const distX = Math.abs(centerX - e.clientX);
      const distY = Math.abs(centerY - e.clientY);

      if (distX < width / 2 + padding && distY < height / 2 + padding) {
        setIsActive(true);
        const offsetX = (e.clientX - centerX) / magnetStrength;
        const offsetY = (e.clientY - centerY) / magnetStrength;
        setPosition({ x: offsetX, y: offsetY });
      } else {
        setIsActive(false);
        setPosition({ x: 0, y: 0 });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [padding, disabled, magnetStrength]);

  const tx = disabled ? 0 : position.x;
  const ty = disabled ? 0 : position.y;

  return (
    <div ref={magnetRef} className={className || 'inline-block'}>
      <div
        style={{
          transform: `translate3d(${tx}px, ${ty}px, 0)`,
          transition: isActive && !disabled ? activeTransition : inactiveTransition,
          willChange: 'transform',
        }}
      >
        {children}
      </div>
    </div>
  );
}
