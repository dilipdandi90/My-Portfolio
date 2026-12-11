/**
 * React Bits — ShinyText
 * Sweeps a luminous crimson-bone specular sheen across editorial labels.
 */
export default function ShinyText({
  text = '',
  disabled = false,
  speed = 4.2,
  className = '',
}) {
  return (
    <span
      className={`inline-block bg-clip-text text-transparent ${
        disabled ? '' : 'animate-shiny-text'
      } ${className}`}
      style={{
        '--shiny-duration': `${speed}s`,
        backgroundImage:
          'linear-gradient(120deg, rgba(244,241,234,0.55) 36%, rgba(239,68,68,0.95) 50%, rgba(244,241,234,0.55) 64%)',
        backgroundSize: '220% 100%',
      }}
    >
      {text}
    </span>
  );
}
