import { useRef } from 'react';
import { ArrowRight, Instagram } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ARTWORK_ASSETS } from '../config/artworkAssets';
import { SITE_CONFIG } from '../config/siteConfig';
import { ArtworkImage } from './ArtworkImage';
import {
  LUXURY_EASE,
  MagneticAction,
  WordReveal,
  useIsDesktop,
} from './MotionPrimitives';

interface HeroProps {
  onStartProject: () => void;
}

export function Hero({ onStartProject }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const isDesktop = useIsDesktop();
  const enableParallax = isDesktop && !prefersReducedMotion;
  const heroAsset = ARTWORK_ASSETS.heroMural;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // Subtle compositor-only parallax on desktop; simplified static layer on mobile
  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '16%']);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '10%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.78], [1, 0.15]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-[100svh] flex flex-col justify-end pt-24 pb-8 sm:pt-28 sm:pb-14 lg:pb-16 overflow-hidden bg-[#0B0B0B]"
    >
      {/* Full-Bleed Cinematic Artwork Background */}
      <motion.div
        style={enableParallax ? { y: backgroundY } : undefined}
        className="absolute inset-0 z-0 will-change-transform"
      >
        <ArtworkImage
          asset={heroAsset}
          priority
          className="w-full h-full"
          imgClassName="animate-hero-zoom object-center"
        />
        {/* Measured layered dark obsidian scrims for >= 4.5:1 typography contrast */}
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-[#0B0B0B]/70 to-[#0B0B0B]/45"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#0B0B0B]/88 via-[#0B0B0B]/35 to-transparent"
          aria-hidden="true"
        />
        <div
          className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#0B0B0B] to-transparent"
          aria-hidden="true"
        />
      </motion.div>

      {/* Main Editorial Exhibition Composition */}
      <motion.div
        style={enableParallax ? { y: contentY, opacity: contentOpacity } : undefined}
        className="relative z-10 max-w-[1360px] w-full mx-auto px-4 sm:px-8 lg:px-12"
      >
        <div className="max-w-4xl">
          {/* Quiet Exhibition Provenance Lead */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: LUXURY_EASE }}
            className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] sm:text-xs tracking-[0.18em] sm:tracking-[0.22em] uppercase text-[#C49A52] mb-4 sm:mb-6"
          >
            <span>{SITE_CONFIG.location.shortLabel}</span>
            <span aria-hidden="true" className="text-[#C49A52]/50">
              ·
            </span>
            <span>{SITE_CONFIG.location.coverage}</span>
          </motion.div>

          {/* Fluid Staggered Word-by-Word Masked Headline */}
          <WordReveal
            as="h1"
            immediate
            delay={0.18}
            lines={[
              {
                text: 'ART THAT TRANSFORMS',
                italicWords: ['TRANSFORMS'],
                accentWords: ['TRANSFORMS'],
              },
              {
                text: 'EVERY SPACE.',
              },
            ]}
            className="font-serif text-[clamp(2.15rem,9.2vw,5.5rem)] leading-[1.01] tracking-[-0.015em] text-[#F5F0E8] font-light"
          />

          {/* Supporting Copy Fade-In */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.48, ease: LUXURY_EASE }}
            className="mt-5 sm:mt-7 text-[15px] sm:text-lg lg:text-[1.2rem] leading-[1.68] text-[#F5F0E8]/82 max-w-2xl font-light"
          >
            Custom murals and artistic creations that turn ordinary walls into extraordinary
            experiences.
          </motion.p>

          {/* Full-Width Stacked Mobile / Inline Desktop CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.62, ease: LUXURY_EASE }}
            className="mt-7 sm:mt-10 flex flex-col sm:flex-row sm:items-center gap-3.5 sm:gap-4"
          >
            <MagneticAction strength={0.2} className="w-full sm:w-auto">
              <a
                href="#portfolio"
                className="group w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-3 px-7 sm:px-8 py-3.5 sm:py-4 bg-[#C49A52] text-[#0B0B0B] text-xs tracking-[0.18em] uppercase font-medium hover:bg-[#DFBE7F] transition-colors duration-200 whitespace-nowrap"
              >
                <span>EXPLORE ARTWORK</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </a>
            </MagneticAction>

            <MagneticAction strength={0.2} className="w-full sm:w-auto">
              <button
                type="button"
                onClick={onStartProject}
                className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center px-7 sm:px-8 py-3.5 sm:py-4 border border-[#F5F0E8]/40 bg-[#0B0B0B]/50 backdrop-blur-xs text-[#F5F0E8] text-xs tracking-[0.18em] uppercase font-medium hover:border-[#C49A52] hover:text-[#DFBE7F] transition-colors duration-200 whitespace-nowrap cursor-pointer"
              >
                START A PROJECT
              </button>
            </MagneticAction>
          </motion.div>
        </div>

        {/* Exhibition Lower Bar & Animated Scroll Track */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.85, delay: 0.8, ease: LUXURY_EASE }}
          className="mt-10 sm:mt-14 lg:mt-20 pt-5 sm:pt-6 border-t border-[#F5F0E8]/15 flex flex-col sm:flex-row sm:items-end justify-between gap-4 sm:gap-6 text-xs text-[#A5A5A5]"
        >
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] sm:text-xs text-[#F5F0E8]/75">
              <span>Custom Murals</span>
              <span aria-hidden="true">·</span>
              <span>Gym Wall Art</span>
              <span aria-hidden="true">·</span>
              <span>Home Interior Art</span>
              <span aria-hidden="true">·</span>
              <span>Commercial Wall Art</span>
              <span aria-hidden="true">·</span>
              <span>Custom Portraits</span>
            </div>
            {heroAsset.isPlaceholder && (
              <p className="text-[11px] text-[#A5A5A5]/70 leading-snug">
                {heroAsset.placeholderNote}
              </p>
            )}
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-8 w-full sm:w-auto">
            <a
              href={SITE_CONFIG.social.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 py-1 text-[#F5F0E8]/80 hover:text-[#C49A52] transition-colors whitespace-nowrap"
            >
              <Instagram className="w-3.5 h-3.5 text-[#C49A52]" aria-hidden="true" />
              <span>{SITE_CONFIG.social.instagramHandle}</span>
            </a>

            {/* Animated Scroll Indicator */}
            <a
              href="#about"
              aria-label="Scroll to artist story"
              className="inline-flex items-center gap-2.5 text-[10px] sm:text-[11px] tracking-[0.2em] uppercase text-[#A5A5A5] hover:text-[#F5F0E8] transition-colors whitespace-nowrap"
            >
              <span>Scroll</span>
              <span className="relative block w-px h-7 sm:h-9 bg-[#F5F0E8]/20 overflow-hidden">
                <span className="animate-scroll-track absolute inset-x-0 top-0 h-1/2 bg-[#C49A52]" />
              </span>
            </a>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
