import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Code2, Terminal } from 'lucide-react';

const SNIPPETS = {
  frontend: {
    filename: 'useAppointmentSlots.jsx',
    badge: 'React · Next.js',
    lines: [
      { text: 'const { slots, isLoading } = useRealTimeSlots({', tone: 'base' },
      { text: '  role: user.role, // patient | admin | doctor', tone: 'muted' },
      { text: '  optimizeImages: true, // AWS S3 + Next/Image', tone: 'accent' },
      { text: '  validateSchema: strictVendorRules,', tone: 'base' },
      { text: '});', tone: 'base' },
      { text: 'return <BookingGrid slots={slots} status="ready" />;', tone: 'highlight' },
    ],
  },
  backend: {
    filename: 'BusTrackingController.java',
    badge: 'Java · Spring Boot',
    lines: [
      { text: '@RestController @RequestMapping("/api/v1/bus")', tone: 'accent' },
      { text: 'public ResponseEntity<LocationDTO> trackLive(', tone: 'base' },
      { text: '    @RequestParam String routeId) {', tone: 'base' },
      { text: '  // Uses phone GPS / cell network (no bus hardware)', tone: 'muted' },
      { text: '  return ResponseEntity.ok(service.getLatest(routeId));', tone: 'highlight' },
      { text: '}', tone: 'base' },
    ],
  },
};

function toneClass(tone) {
  switch (tone) {
    case 'accent':
      return 'text-red-400';
    case 'highlight':
      return 'text-[#f4f1ea] font-semibold';
    case 'muted':
      return 'text-zinc-500';
    default:
      return 'text-zinc-300';
  }
}

function CodeTyper({ snippet }) {
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const [progress, setProgress] = useState(() =>
    prefersReduced
      ? { line: snippet.lines.length, chars: 999 }
      : { line: 0, chars: 0 }
  );

  useEffect(() => {
    if (prefersReduced) return undefined;

    let currentLine = 0;
    let currentChar = 0;

    const interval = setInterval(() => {
      if (currentLine >= snippet.lines.length) {
        clearInterval(interval);
        return;
      }

      const targetText = snippet.lines[currentLine].text;
      currentChar += 3;

      if (currentChar >= targetText.length) {
        currentLine += 1;
        currentChar = 0;
      }

      setProgress({ line: currentLine, chars: currentChar });
    }, 28);

    return () => clearInterval(interval);
  }, [snippet, prefersReduced]);

  return (
    <div className="min-h-[210px] space-y-1.5 px-4 py-3.5 text-[12.5px] leading-relaxed sm:min-h-[196px] sm:px-5 sm:py-4 sm:text-sm">
      {snippet.lines.map((line, idx) => {
        const isCompleted = idx < progress.line;
        const isCurrent = idx === progress.line;
        if (idx > progress.line) return null;

        const textToShow = isCompleted ? line.text : line.text.slice(0, progress.chars);

        return (
          <div key={idx} className="flex items-start gap-3">
            <span className="w-4 shrink-0 select-none text-right text-xs text-zinc-600">
              {idx + 1}
            </span>
            <span className={`whitespace-pre-wrap break-words ${toneClass(line.tone)}`}>
              {textToShow}
              {isCurrent && (
                <motion.span
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ duration: 0.75, repeat: Infinity }}
                  className="ml-0.5 inline-block h-4 w-[2px] align-middle bg-red-500"
                />
              )}
            </span>
          </div>
        );
      })}

      {progress.line >= snippet.lines.length && (
        <motion.div
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-3 flex items-center gap-2 pt-2 text-xs font-medium text-red-400"
        >
          <Terminal className="h-3.5 w-3.5" />
          <span>Compiled cleanly · Ready for production</span>
        </motion.div>
      )}
    </div>
  );
}

export default function LiveCodeStage() {
  const [activeTab, setActiveTab] = useState('frontend');
  const snippet = SNIPPETS[activeTab];

  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#111114]/95 shadow-2xl backdrop-blur-md">
      {/* Window header + interactive tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-black/40 px-5 py-3.5">
        <div className="flex items-center gap-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-red-500" />
          <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
          <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
          <span className="ml-2 flex items-center gap-1.5 text-xs font-medium text-zinc-400">
            <Code2 className="h-3.5 w-3.5 text-red-400" />
            {snippet.filename}
          </span>
        </div>

        <div className="flex items-center gap-1 rounded-lg border border-white/10 bg-black/50 p-1">
          {Object.entries(SNIPPETS).map(([key, item]) => (
            <button
              key={key}
              type="button"
              onClick={() => setActiveTab(key)}
              className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors ${
                activeTab === key
                  ? 'bg-red-600 text-white'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              {item.badge}
            </button>
          ))}
        </div>
      </div>

      {/* Animated live typing code stage */}
      <CodeTyper key={activeTab} snippet={snippet} />

      {/* Current Role footer */}
      <div className="border-t border-white/10 bg-black/30 px-5 py-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-400 sm:text-sm">
          <span className="font-semibold text-[#f4f1ea]">
            Golden Leaves Technologies Pvt Ltd
          </span>
          <span className="font-medium text-red-400">Apr 2025 – Present</span>
        </div>
      </div>
    </div>
  );
}
