import { useEffect, useRef } from 'react';

/**
 * React Bits inspired — CrimsonThreads
 * Interactive mouse-reactive silk/thread waves in obsidian & crimson.
 */
export default function CrimsonThreads({ className = '' }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);
    let animId;
    let time = 0;

    const mouse = { x: width * 0.65, y: height * 0.45, targetX: width * 0.65, targetY: height * 0.45 };

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.targetX = e.clientX - rect.left;
      mouse.targetY = e.clientY - rect.top;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);

    const threadCount = 14;

    const render = () => {
      time += prefersReduced ? 0 : 0.012;
      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < threadCount; i += 1) {
        const ratio = i / (threadCount - 1);
        const baseY = height * (0.28 + ratio * 0.48);
        const alpha = 0.08 + Math.sin(ratio * Math.PI) * 0.22;

        ctx.beginPath();
        ctx.lineWidth = i % 3 === 0 ? 1.5 : 0.85;
        ctx.strokeStyle =
          i % 4 === 0
            ? `rgba(239, 68, 68, ${alpha * 1.25})`
            : `rgba(220, 38, 38, ${alpha * 0.85})`;

        const steps = 42;
        for (let s = 0; s <= steps; s += 1) {
          const px = (s / steps) * width;
          const distToMouse = Math.hypot(px - mouse.x, baseY - mouse.y);
          const pull = Math.max(0, 1 - distToMouse / 340);
          const mouseWave = Math.sin(pull * Math.PI) * (mouse.y - baseY) * 0.22;

          const wave =
            Math.sin(px * 0.0045 + time + i * 0.42) * (24 + i * 2.2) +
            Math.cos(px * 0.0022 - time * 0.7 + i) * 14 +
            mouseWave;

          const py = baseY + wave;
          if (s === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();
      }

      if (!prefersReduced) {
        animId = requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full opacity-80 ${className}`}
    />
  );
}
