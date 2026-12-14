import { useMemo, useState } from 'react';
import { ArrowUpRight, Expand, Instagram } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_PROJECTS,
  getAsset,
  type PortfolioCategory,
  type PortfolioProject,
} from '../data/content';
import { SITE_CONFIG } from '../config/siteConfig';
import { ArtworkImage } from './ArtworkImage';
import { LightboxModal } from './LightboxModal';
import { CurtainReveal, LUXURY_EASE, WordReveal } from './MotionPrimitives';

interface PortfolioSectionProps {
  onEnquireSimilar: (artworkType: string) => void;
}

export function PortfolioSection({ onEnquireSimilar }: PortfolioSectionProps) {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>('ALL');
  const [lightboxState, setLightboxState] = useState<{
    index: number;
    direction: number;
  } | null>(null);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'ALL') {
      return PORTFOLIO_PROJECTS;
    }
    return PORTFOLIO_PROJECTS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const handleOpenLightbox = (index: number) => {
    setLightboxState({ index, direction: 0 });
  };

  const handleCloseLightbox = () => {
    setLightboxState(null);
  };

  const handleNavigateLightbox = (delta: number) => {
    setLightboxState((prev) => {
      if (!prev || filteredProjects.length === 0) return prev;
      const nextIndex =
        (prev.index + delta + filteredProjects.length) % filteredProjects.length;
      return { index: nextIndex, direction: delta };
    });
  };

  const handleCommissionFromLightbox = (project: PortfolioProject) => {
    setLightboxState(null);
    onEnquireSimilar(project.serviceEnquiryValue);
  };

  return (
    <section
      id="portfolio"
      className="py-16 sm:py-24 lg:py-36 bg-[#0B0B0B] border-t border-[#282828]"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Editorial Section Index */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-6 sm:pb-10 mb-10 sm:mb-14 lg:mb-16 border-b border-[#282828] text-xs">
          <div className="flex items-center gap-3">
            <span className="text-[#C49A52] tabular-nums">03</span>
            <span className="text-[#A5A5A5] tracking-[0.18em] sm:tracking-[0.2em] uppercase">
              Exhibition Gallery
            </span>
          </div>
          <a
            href={SITE_CONFIG.social.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 py-1 text-[#F5F0E8]/80 hover:text-[#C49A52] transition-colors whitespace-nowrap"
          >
            <Instagram className="w-3.5 h-3.5 text-[#C49A52]" aria-hidden="true" />
            <span>Original Works on Instagram</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Exhibition Title & Honest Sample Concept Notice */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-12 items-end">
          <div className="lg:col-span-7">
            <WordReveal
              as="h2"
              lines={[
                { text: 'THE ART' },
                {
                  text: 'EXHIBITION.',
                  italicWords: ['EXHIBITION.'],
                  accentWords: ['EXHIBITION.'],
                },
              ]}
              className="font-serif text-[clamp(2.1rem,8.8vw,3.75rem)] leading-[1.03] text-[#F5F0E8] font-light"
            />
          </div>

          <div className="lg:col-span-5 lg:ml-auto max-w-md">
            {SITE_CONFIG.usingPlaceholderPhotography && (
              <p className="text-xs sm:text-sm leading-relaxed text-[#A5A5A5]">
                Preview notice: The visuals below are{' '}
                <span className="text-[#F5F0E8]">sample concepts</span> demonstrating scale and
                atmosphere—not Aravind’s verified completed projects. Replace files inside{' '}
                <span className="text-[#F5F0E8]/85">/public/images/</span> or explore verified
                artwork on{' '}
                <a
                  href={SITE_CONFIG.social.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#C49A52] hover:text-[#DFBE7F] underline underline-offset-4"
                >
                  {SITE_CONFIG.social.instagramHandle}
                </a>
                .
              </p>
            )}
          </div>
        </div>

        {/* Touch-Scrollable Animated Category Filter Bar */}
        <div
          role="tablist"
          aria-label="Filter exhibition gallery by category"
          className="mt-9 sm:mt-12 -mx-4 px-4 sm:mx-0 sm:px-0 border-b border-[#282828] flex items-center gap-6 sm:gap-9 overflow-x-auto no-scrollbar"
        >
          {PORTFOLIO_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => {
                  setActiveCategory(category);
                  setLightboxState(null);
                }}
                className={`relative min-h-[44px] py-3 text-xs tracking-[0.16em] sm:tracking-[0.18em] uppercase transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'text-[#F5F0E8] font-medium'
                    : 'text-[#A5A5A5] hover:text-[#F5F0E8]'
                }`}
              >
                <span>{category}</span>
                {isActive && (
                  <motion.span
                    layoutId="portfolio-category-underline"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className="absolute left-0 right-0 bottom-0 h-[1.5px] bg-[#C49A52]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Asymmetrical Masonry-Style Exhibition Grid */}
        <motion.div
          layout
          className="mt-8 sm:mt-12 grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-7 lg:gap-9"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => {
              const asset = getAsset(project.assetKey);
              const isAsymmetricAll = activeCategory === 'ALL';
              const isTallPortrait =
                isAsymmetricAll && project.gridSpanClass.includes('row-span-2');

              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 20, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.05,
                    ease: LUXURY_EASE,
                  }}
                  className={`group flex flex-col ${
                    isAsymmetricAll ? project.gridSpanClass : 'md:col-span-6'
                  }`}
                >
                  <button
                    type="button"
                    data-cursor="VIEW"
                    onClick={() => handleOpenLightbox(index)}
                    aria-label={`Open ${project.title} in full-screen exhibition lightbox`}
                    className={`relative w-full text-left overflow-hidden border border-[#282828] bg-[#151515] cursor-pointer focus-visible:ring-2 focus-visible:ring-[#C49A52] ${
                      isTallPortrait
                        ? 'aspect-[4/5] md:aspect-auto md:h-full md:min-h-[600px]'
                        : project.aspectClass
                    }`}
                  >
                    <CurtainReveal className="w-full h-full">
                      <ArtworkImage
                        asset={asset}
                        className="w-full h-full"
                        imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                        sizes="(max-width: 768px) 100vw, (max-width: 1280px) 60vw, 50vw"
                      />
                    </CurtainReveal>

                    {/* Measured Gradient Overlay for High-Contrast Mobile Legibility */}
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B]/92 via-[#0B0B0B]/30 to-transparent opacity-85 group-hover:opacity-95 transition-opacity duration-300"
                      aria-hidden="true"
                    />

                    {/* Top Minimal Exhibition Index & Expand Icon */}
                    <div className="absolute top-4 sm:top-5 inset-x-4 sm:inset-x-5 flex items-center justify-between">
                      <span className="font-serif italic text-sm text-[#F5F0E8]/90">
                        Plate {project.exhibitionNumber}
                      </span>
                      <span className="w-9 h-9 flex items-center justify-center bg-[#0B0B0B]/75 backdrop-blur-xs border border-[#F5F0E8]/25 text-[#F5F0E8] transition-all duration-300 group-hover:border-[#C49A52] group-hover:text-[#C49A52]">
                        <Expand className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                      </span>
                    </div>

                    {/* Animated Project Title & Sample Concept Metadata */}
                    <div className="absolute inset-x-0 bottom-0 p-4 sm:p-7">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[10px] sm:text-[11px] tracking-[0.15em] uppercase text-[#C49A52]">
                        <span>{project.category}</span>
                        {asset.isPlaceholder && (
                          <>
                            <span aria-hidden="true" className="text-[#F5F0E8]/40">
                              ·
                            </span>
                            <span className="text-[#F5F0E8]/80">Sample Concept</span>
                          </>
                        )}
                      </div>

                      <h3 className="mt-1.5 sm:mt-2 font-serif text-[1.45rem] sm:text-3xl text-[#F5F0E8] font-light leading-tight transition-transform duration-300 ease-out group-hover:-translate-y-1">
                        {project.title}
                      </h3>

                      <p className="mt-1 text-[11px] sm:text-xs text-[#A5A5A5] truncate transition-colors duration-300 group-hover:text-[#F5F0E8]/75">
                        {project.mediumNote}
                      </p>
                    </div>
                  </button>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Animated Full-Screen Exhibition Lightbox */}
      <AnimatePresence>
        {lightboxState !== null && filteredProjects[lightboxState.index] && (
          <LightboxModal
            project={filteredProjects[lightboxState.index]}
            direction={lightboxState.direction}
            currentIndex={lightboxState.index}
            totalCount={filteredProjects.length}
            onClose={handleCloseLightbox}
            onPrev={() => handleNavigateLightbox(-1)}
            onNext={() => handleNavigateLightbox(1)}
            onCommissionSimilar={handleCommissionFromLightbox}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
