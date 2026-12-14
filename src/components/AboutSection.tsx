import { useRef } from 'react';
import { ArrowUpRight, Instagram } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ARTWORK_ASSETS } from '../config/artworkAssets';
import { SITE_CONFIG } from '../config/siteConfig';
import { ArtworkImage } from './ArtworkImage';
import {
  CurtainReveal,
  LUXURY_EASE,
  WordReveal,
  useIsDesktop,
} from './MotionPrimitives';

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const isDesktop = useIsDesktop();
  const enableParallax = isDesktop && !prefersReducedMotion;
  const studioAsset = ARTWORK_ASSETS.artistStudio;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const frameParallaxY = useTransform(scrollYProgress, [0, 1], [28, -28]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-16 sm:py-24 lg:py-36 bg-[#0B0B0B] border-t border-[#282828]"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Editorial Section Index */}
        <div className="flex items-center justify-between pb-6 sm:pb-10 mb-10 sm:mb-14 lg:mb-16 border-b border-[#282828] text-xs">
          <div className="flex items-center gap-3">
            <span className="text-[#C49A52] tabular-nums">01</span>
            <span className="text-[#A5A5A5] tracking-[0.18em] sm:tracking-[0.2em] uppercase">
              The Artist &amp; Studio
            </span>
          </div>
          <span className="hidden sm:inline text-[#A5A5A5]">
            {SITE_CONFIG.location.fullLabel}
          </span>
        </div>

        {/* Asymmetrical Exhibition Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-stretch">
          {/* Narrative Column */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <WordReveal
                as="h2"
                lines={[
                  { text: 'BEYOND WALLS.' },
                  {
                    text: 'BEYOND IMAGINATION.',
                    italicWords: ['IMAGINATION.'],
                    accentWords: ['IMAGINATION.'],
                  },
                ]}
                className="font-serif text-[clamp(2rem,8.4vw,3.75rem)] leading-[1.04] tracking-[-0.01em] text-[#F5F0E8] font-light"
              />

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.65, delay: 0.15, ease: LUXURY_EASE }}
                className="mt-7 sm:mt-9 space-y-5 text-[15px] sm:text-base leading-[1.78] text-[#F5F0E8]/80 max-w-[58ch] font-light"
              >
                <p>
                  {SITE_CONFIG.businessName} is the custom mural and fine-art practice of{' '}
                  {SITE_CONFIG.artistName}, based in {SITE_CONFIG.location.fullLabel} and
                  commissioning original works across India. Every blank wall is approached as
                  an architectural canvas waiting for emotion, depth, and unmistakable presence.
                </p>

                <p>
                  From expressive custom concepts for residential interiors and private studios
                  to monumental commercial installations and hand-painted portraits, each
                  commission is defined by meticulous attention to detail—harmonizing pigment,
                  texture, scale, and surrounding light.
                </p>
              </motion.div>

              {/* Four Authentic Studio Focus Points */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.6, delay: 0.25, ease: LUXURY_EASE }}
                className="mt-8 sm:mt-10 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5 sm:gap-y-6 pt-7 sm:pt-8 border-t border-[#282828] max-w-[58ch]"
              >
                <div>
                  <p className="font-serif text-xl text-[#F5F0E8]">Custom Concepts</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#A5A5A5]">
                    Original artwork conceived specifically for each room, story, and palette.
                  </p>
                </div>
                <div>
                  <p className="font-serif text-xl text-[#F5F0E8]">
                    Residential &amp; Commercial
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#A5A5A5]">
                    Designed for private homes, fitness studios, hospitality venues, and offices.
                  </p>
                </div>
                <div>
                  <p className="font-serif text-xl text-[#F5F0E8]">Attention to Detail</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#A5A5A5]">
                    Layered brushwork, compositional balance, and clean surface execution.
                  </p>
                </div>
                <div>
                  <p className="font-serif text-xl text-[#F5F0E8]">Across India</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#A5A5A5]">
                    Hyderabad studio traveling for mural commissions and shipping custom portraits.
                  </p>
                </div>
              </motion.div>

              {/* Editable Artist Note */}
              <div className="mt-7 sm:mt-8 pt-6 border-t border-[#282828] max-w-[58ch]">
                <p className="text-[11px] tracking-[0.16em] uppercase text-[#C49A52] mb-2">
                  Editable Artist Statement
                </p>
                <p className="text-xs leading-relaxed text-[#A5A5A5]">
                  [Editable Placeholder: Insert Aravind’s personal story, preferred mediums, or
                  creative philosophy in his own voice. No awards, years of experience, or
                  client names have been fabricated.]
                </p>
              </div>
            </div>

            <div className="mt-8 sm:mt-10 pt-6 border-t border-[#282828] flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs text-[#A5A5A5]">
                Follow live mural progress &amp; studio reels
              </span>
              <a
                href={SITE_CONFIG.social.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 py-1 text-sm text-[#C49A52] hover:text-[#DFBE7F] transition-colors"
              >
                <Instagram className="w-4 h-4" aria-hidden="true" />
                <span>{SITE_CONFIG.social.instagramHandle}</span>
                <ArrowUpRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          {/* Asymmetrical Framed Visual Column (Parallax Desktop-Only) */}
          <div className="lg:col-span-6 lg:pl-6 flex flex-col justify-center">
            <motion.div
              style={enableParallax ? { y: frameParallaxY } : undefined}
              className="will-change-transform"
            >
              <CurtainReveal className="relative border border-[#282828] aspect-[4/5] sm:aspect-[5/6] lg:aspect-[4/5] bg-[#151515]">
                <ArtworkImage
                  asset={studioAsset}
                  className="w-full h-full"
                  imgClassName="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </CurtainReveal>

              <div className="mt-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 text-xs text-[#A5A5A5]">
                <span className="text-[#F5F0E8]/80">
                  Pigments, Charcoal Studies &amp; Surface Craft
                </span>
                {studioAsset.isPlaceholder && (
                  <span className="text-[11px] text-[#A5A5A5]/75">
                    {studioAsset.placeholderNote}
                  </span>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
