import { useEffect, useRef, type TouchEvent } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { getAsset, type PortfolioProject } from '../data/content';
import { ArtworkImage } from './ArtworkImage';
import { LUXURY_EASE } from './MotionPrimitives';

interface LightboxModalProps {
  project: PortfolioProject;
  direction: number;
  currentIndex: number;
  totalCount: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  onCommissionSimilar: (project: PortfolioProject) => void;
}

export function LightboxModal({
  project,
  direction,
  currentIndex,
  totalCount,
  onClose,
  onPrev,
  onNext,
  onCommissionSimilar,
}: LightboxModalProps) {
  const asset = getAsset(project.assetKey);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowLeft') {
        onPrev();
      } else if (event.key === 'ArrowRight') {
        onNext();
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose, onPrev, onNext]);

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = event.changedTouches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null || totalCount <= 1) return;
    const endX = event.changedTouches[0]?.clientX ?? touchStartX.current;
    const deltaX = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(deltaX) > 48) {
      if (deltaX < 0) {
        onNext();
      } else {
        onPrev();
      }
    }
  };

  const xOffset = direction === 0 ? 0 : direction > 0 ? 36 : -36;

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} full-screen artwork preview`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.28, ease: LUXURY_EASE }}
      className="fixed inset-0 z-50 bg-[#0B0B0B]/97 backdrop-blur-lg flex flex-col justify-between"
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-3 px-4 sm:px-8 py-3.5 sm:py-4 border-b border-[#282828] shrink-0">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-[11px] sm:text-xs text-[#A5A5A5] min-w-0">
          <span className="font-serif italic text-sm text-[#F5F0E8] whitespace-nowrap">
            Plate {project.exhibitionNumber}
          </span>
          <span aria-hidden="true">·</span>
          <span className="text-[#C49A52] tracking-[0.12em] uppercase truncate">
            {project.category}
          </span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums whitespace-nowrap">
            {String(currentIndex + 1).padStart(2, '0')} /{' '}
            {String(totalCount).padStart(2, '0')}
          </span>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close full-screen artwork viewer"
          className="inline-flex items-center justify-center w-11 h-11 -mr-2 text-[#F5F0E8] hover:text-[#C49A52] transition-colors cursor-pointer shrink-0"
        >
          <X className="w-6 h-6" strokeWidth={1.4} />
        </button>
      </div>

      {/* Main Exhibition Lightbox Stage */}
      <div className="flex-1 overflow-y-auto px-4 sm:px-8 lg:px-12 py-5 sm:py-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] flex items-start lg:items-center">
        <div className="max-w-[1300px] w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-center">
          {/* Animated Artwork Frame with Touch Swipe */}
          <div className="lg:col-span-8 relative">
            <div
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              className="relative overflow-hidden border border-[#282828] bg-[#151515] flex items-center justify-center min-h-[240px] max-h-[54vh] sm:max-h-[64vh] lg:max-h-[74vh]"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, x: xOffset, scale: 0.985 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: -xOffset * 0.6, scale: 0.985 }}
                  transition={{ duration: 0.32, ease: LUXURY_EASE }}
                  className="w-full h-full flex items-center justify-center"
                >
                  <ArtworkImage
                    asset={asset}
                    priority
                    className="w-full h-full max-h-[54vh] sm:max-h-[64vh] lg:max-h-[74vh]"
                    imgClassName="object-contain max-h-[54vh] sm:max-h-[64vh] lg:max-h-[74vh] w-full"
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            {totalCount > 1 && (
              <div className="mt-3.5 sm:mt-4 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={onPrev}
                  aria-label="Previous artwork"
                  className="min-h-[44px] inline-flex items-center gap-1.5 sm:gap-2 px-3.5 sm:px-4 py-2.5 border border-[#282828] text-xs tracking-[0.12em] uppercase text-[#F5F0E8] hover:border-[#C49A52] hover:text-[#C49A52] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                  <span>Previous</span>
                </button>

                <span className="text-[11px] text-[#A5A5A5] text-center">
                  <span className="sm:hidden">Swipe to browse</span>
                  <span className="hidden sm:inline">Use arrow keys or Escape</span>
                </span>

                <button
                  type="button"
                  onClick={onNext}
                  aria-label="Next artwork"
                  className="min-h-[44px] inline-flex items-center gap-1.5 sm:gap-2 px-3.5 sm:px-4 py-2.5 border border-[#282828] text-xs tracking-[0.12em] uppercase text-[#F5F0E8] hover:border-[#C49A52] hover:text-[#C49A52] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Next</span>
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>

          {/* Caption & Commission Action */}
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={`caption-${project.id}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.28, ease: LUXURY_EASE }}
              className="lg:col-span-4 space-y-4 sm:space-y-5"
            >
              <div>
                <p className="text-[11px] tracking-[0.18em] uppercase text-[#C49A52]">
                  {project.category}
                </p>
                <h3 className="mt-1.5 sm:mt-2 font-serif text-2xl sm:text-4xl text-[#F5F0E8] font-light leading-tight">
                  {project.title}
                </h3>
              </div>

              <p className="text-sm leading-[1.75] text-[#F5F0E8]/80">
                {project.description}
              </p>

              <div className="pt-3.5 border-t border-[#282828] space-y-1.5 text-xs text-[#A5A5A5]">
                <p>{project.mediumNote}</p>
                <p>{project.locationSlot}</p>
                {asset.isPlaceholder && (
                  <p className="text-[#C49A52] pt-1">
                    Demonstration sample concept · Replace /images/{asset.targetFilename}
                  </p>
                )}
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onCommissionSimilar(project)}
                  className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3.5 bg-[#C49A52] text-[#0B0B0B] text-xs tracking-[0.16em] uppercase font-medium hover:bg-[#DFBE7F] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Enquire About Similar Work</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}
