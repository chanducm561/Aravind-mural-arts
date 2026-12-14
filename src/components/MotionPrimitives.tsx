import {
  useEffect,
  useRef,
  useState,
  type MouseEvent,
  type ReactNode,
} from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'motion/react';
import { ArrowUp } from 'lucide-react';

export const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * Tracks whether the viewport is a fine-pointer desktop (>= 1024px).
 * Used to disable heavy parallax and magnetic pointer effects on touch/mobile devices.
 */
export function useIsDesktop(): boolean {
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(pointer: fine) and (min-width: 1024px)');
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  return isDesktop;
}

/**
 * Hairline scroll progress bar pinned to the top viewport edge.
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#C49A52]/70 via-[#DFBE7F] to-[#C49A52] origin-left z-50 pointer-events-none"
    />
  );
}

/**
 * Masked word-by-word heading reveal.
 * Renders immediately in the DOM with smooth compositor-only transform glides.
 */
interface WordRevealLine {
  text: string;
  italicWords?: string[];
  accentWords?: string[];
}

interface WordRevealProps {
  lines: WordRevealLine[];
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
  delay?: number;
  immediate?: boolean;
}

export function WordReveal({
  lines,
  as: Tag = 'h2',
  className = '',
  delay = 0,
  immediate = false,
}: WordRevealProps) {
  const prefersReducedMotion = useReducedMotion();
  let runningWordIndex = 0;

  return (
    <Tag className={className}>
      {lines.map((line, lineIdx) => {
        const words = line.text.split(' ');
        const italicSet = new Set(line.italicWords ?? []);
        const accentSet = new Set(line.accentWords ?? []);

        return (
          <span key={lineIdx} className="block">
            {words.map((word, wordIdx) => {
              const currentIndex = runningWordIndex++;
              const isItalic = italicSet.has(word);
              const isAccent = accentSet.has(word);
              const isLastInLine = wordIdx === words.length - 1;

              return (
                <span
                  key={`${lineIdx}-${wordIdx}`}
                  className="inline-block overflow-hidden align-bottom pb-[0.06em] -mb-[0.06em] max-w-full"
                >
                  <motion.span
                    className={`inline-block ${isItalic ? 'italic font-light' : ''} ${
                      isAccent ? 'text-[#C49A52]' : ''
                    }`}
                    initial={
                      prefersReducedMotion
                        ? { opacity: 1, y: 0 }
                        : { y: '108%', opacity: 0.001 }
                    }
                    {...(immediate
                      ? { animate: { y: '0%', opacity: 1 } }
                      : {
                          whileInView: { y: '0%', opacity: 1 },
                          viewport: { once: true, margin: '-40px' },
                        })}
                    transition={{
                      duration: 0.72,
                      delay: delay + currentIndex * 0.06,
                      ease: LUXURY_EASE,
                    }}
                  >
                    {word}
                  </motion.span>
                  {!isLastInLine && '\u00A0'}
                </span>
              );
            })}
          </span>
        );
      })}
    </Tag>
  );
}

/**
 * Cinematic image reveal with clip-path veil lifting and counter-scale glide.
 */
interface CurtainRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function CurtainReveal({
  children,
  className = '',
  delay = 0,
}: CurtainRevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ clipPath: 'inset(8% 0% 0% 0%)', opacity: 0.25 }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.8, delay, ease: LUXURY_EASE }}
      className={className}
    >
      <motion.div
        initial={{ scale: 1.05 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 1.0, delay, ease: LUXURY_EASE }}
        className="w-full h-full"
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

/**
 * Desktop-only subtle magnetic attraction for primary buttons and links.
 * Automatically disabled on touch devices and when reduced motion is preferred.
 */
interface MagneticActionProps {
  children: ReactNode;
  className?: string;
  strength?: number;
}

export function MagneticAction({
  children,
  className = '',
  strength = 0.22,
}: MagneticActionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const isFinePointer = useIsDesktop();

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 22, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 260, damping: 22, mass: 0.4 });

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (!isFinePointer || prefersReducedMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = event.clientX - (rect.left + rect.width / 2);
    const relY = event.clientY - (rect.top + rect.height / 2);
    x.set(relX * strength);
    y.set(relY * strength);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={isFinePointer && !prefersReducedMotion ? { x: springX, y: springY } : undefined}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
}

/**
 * Minimal desktop-only contextual exhibition cursor.
 * Only activates on fine-pointer desktops (>= 1024px) and never replaces the native pointer;
 * displays a refined gold frame badge when hovering gallery artworks (data-cursor="VIEW").
 */
export function ExhibitionCursor() {
  const prefersReducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [cursorLabel, setCursorLabel] = useState<string | null>(null);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const smoothX = useSpring(mouseX, { stiffness: 420, damping: 34, mass: 0.3 });
  const smoothY = useSpring(mouseY, { stiffness: 420, damping: 34, mass: 0.3 });

  useEffect(() => {
    if (typeof window === 'undefined' || prefersReducedMotion) return;
    const mq = window.matchMedia('(pointer: fine) and (min-width: 1024px)');
    const updateEnabled = () => setEnabled(mq.matches);
    updateEnabled();
    mq.addEventListener('change', updateEnabled);
    return () => mq.removeEventListener('change', updateEnabled);
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!enabled) return;

    const handleMove = (event: globalThis.MouseEvent) => {
      mouseX.set(event.clientX);
      mouseY.set(event.clientY);
      setVisible(true);

      const target = event.target as HTMLElement | null;
      const cursorTarget = target?.closest<HTMLElement>('[data-cursor]');
      setCursorLabel(cursorTarget?.dataset.cursor ?? null);
    };

    const handleLeave = () => {
      setVisible(false);
      setCursorLabel(null);
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [enabled, mouseX, mouseY]);

  if (!enabled || !visible || !cursorLabel) {
    return null;
  }

  return (
    <motion.div
      aria-hidden="true"
      style={{
        x: smoothX,
        y: smoothY,
      }}
      initial={{ opacity: 0, scale: 0.7 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.7 }}
      transition={{ duration: 0.18, ease: LUXURY_EASE }}
      className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 z-[60] pointer-events-none select-none hidden lg:flex items-center justify-center w-20 h-20 rounded-full bg-[#0B0B0B]/85 backdrop-blur-sm border border-[#C49A52] text-[10px] tracking-[0.22em] text-[#F5F0E8] font-medium"
    >
      {cursorLabel}
    </motion.div>
  );
}

/**
 * Refined animated Back-to-Top button with live circular gold progress ring.
 */
export function BackToTopControl() {
  const [visible, setVisible] = useState(false);
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
  });

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 560);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={handleScrollTop}
          aria-label="Scroll back to top"
          initial={{ opacity: 0, y: 16, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.9 }}
          transition={{ duration: 0.25, ease: LUXURY_EASE }}
          className="fixed bottom-20 right-4 sm:bottom-22 sm:right-8 z-30 w-11 h-11 sm:w-12 sm:h-12 flex items-center justify-center bg-[#0B0B0B]/90 backdrop-blur-md text-[#F5F0E8] hover:text-[#C49A52] transition-colors cursor-pointer group"
        >
          <svg
            className="absolute inset-0 w-full h-full -rotate-90"
            viewBox="0 0 48 48"
            aria-hidden="true"
          >
            <circle
              cx="24"
              cy="24"
              r="21"
              fill="none"
              stroke="#282828"
              strokeWidth="1.25"
            />
            <motion.circle
              cx="24"
              cy="24"
              r="21"
              fill="none"
              stroke="#C49A52"
              strokeWidth="1.5"
              style={{ pathLength: smoothProgress }}
            />
          </svg>
          <ArrowUp
            className="w-4 h-4 relative z-10 transition-transform duration-200 group-hover:-translate-y-0.5"
            strokeWidth={1.6}
            aria-hidden="true"
          />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
