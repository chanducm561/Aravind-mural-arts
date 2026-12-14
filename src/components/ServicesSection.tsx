import { useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { SERVICES, getAsset } from '../data/content';
import { ArtworkImage } from './ArtworkImage';
import {
  CurtainReveal,
  LUXURY_EASE,
  MagneticAction,
  WordReveal,
} from './MotionPrimitives';

interface ServicesSectionProps {
  onEnquireService: (artworkType: string) => void;
}

export function ServicesSection({ onEnquireService }: ServicesSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeService = SERVICES[activeIndex] ?? SERVICES[0];
  const activeAsset = getAsset(activeService.assetKey);

  return (
    <section
      id="services"
      className="py-16 sm:py-24 lg:py-36 bg-[#151515] border-t border-[#282828]"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Editorial Section Index */}
        <div className="flex items-center justify-between pb-6 sm:pb-10 mb-10 sm:mb-14 lg:mb-16 border-b border-[#282828] text-xs">
          <div className="flex items-center gap-3">
            <span className="text-[#C49A52] tabular-nums">02</span>
            <span className="text-[#A5A5A5] tracking-[0.18em] sm:tracking-[0.2em] uppercase">
              Commission Disciplines
            </span>
          </div>
          <span className="hidden sm:inline text-[#A5A5A5]">
            Five Bespoke Visual Mediums
          </span>
        </div>

        {/* Section Heading */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-12 items-end mb-10 sm:mb-14 lg:mb-20">
          <div className="lg:col-span-7">
            <WordReveal
              as="h2"
              lines={[
                { text: 'CURATED WALL ART' },
                {
                  text: 'FOR EVERY INTERIOR.',
                  italicWords: ['INTERIOR.'],
                  accentWords: ['INTERIOR.'],
                },
              ]}
              className="font-serif text-[clamp(2rem,8.4vw,3.6rem)] leading-[1.04] text-[#F5F0E8] font-light"
            />
          </div>
          <p className="lg:col-span-5 text-sm sm:text-base leading-[1.75] text-[#A5A5A5] max-w-md lg:ml-auto">
            Select a discipline to preview its visual mood and architectural scale—every mural
            and painting is created from scratch for your space.
          </p>
        </div>

        {/* Desktop Interactive Exhibition Stage + Editorial Index */}
        <div className="hidden lg:grid lg:grid-cols-12 gap-14 items-start">
          {/* Left Interactive Service List */}
          <div className="lg:col-span-6 divide-y divide-[#282828] border-y border-[#282828]">
            {SERVICES.map((service, idx) => {
              const isActive = idx === activeIndex;
              return (
                <div
                  key={service.id}
                  onMouseEnter={() => setActiveIndex(idx)}
                  className="py-7 transition-colors duration-300"
                >
                  <button
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-expanded={isActive}
                    className="w-full text-left flex items-baseline justify-between gap-6 group cursor-pointer"
                  >
                    <div className="flex items-baseline gap-5">
                      <span
                        className={`text-xs tabular-nums transition-colors duration-300 ${
                          isActive ? 'text-[#C49A52]' : 'text-[#A5A5A5]/60'
                        }`}
                      >
                        {service.index}
                      </span>
                      <div>
                        <p className="text-[11px] tracking-[0.18em] uppercase text-[#A5A5A5] mb-1">
                          {service.categoryLabel}
                        </p>
                        <h3
                          className={`font-serif text-3xl xl:text-[2.35rem] leading-[1.12] font-light transition-all duration-300 ${
                            isActive
                              ? 'text-[#F5F0E8] translate-x-1.5'
                              : 'text-[#F5F0E8]/55 group-hover:text-[#F5F0E8]/85'
                          }`}
                        >
                          {service.title}
                        </h3>
                      </div>
                    </div>

                    <ArrowUpRight
                      className={`w-5 h-5 shrink-0 transition-all duration-300 ${
                        isActive
                          ? 'text-[#C49A52] rotate-45'
                          : 'text-[#A5A5A5]/45 group-hover:text-[#F5F0E8]/80'
                      }`}
                      strokeWidth={1.4}
                      aria-hidden="true"
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        key={`detail-${service.id}`}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.38, ease: LUXURY_EASE }}
                        className="overflow-hidden"
                      >
                        <div className="pl-9 pt-4 pr-4 space-y-4">
                          <p className="text-sm leading-[1.8] text-[#F5F0E8]/78 max-w-[50ch]">
                            {service.description}
                          </p>
                          <p className="text-xs text-[#A5A5A5]">{service.idealFor}</p>
                          <div className="pt-2">
                            <MagneticAction strength={0.16}>
                              <button
                                type="button"
                                onClick={() => onEnquireService(service.enquiryValue)}
                                className="group/enq inline-flex items-center gap-2.5 text-xs tracking-[0.16em] uppercase font-medium text-[#C49A52] hover:text-[#DFBE7F] py-2 cursor-pointer whitespace-nowrap"
                              >
                                <span>Enquire About {service.title}</span>
                                <ArrowRight
                                  className="w-4 h-4 transition-transform duration-200 group-hover/enq:translate-x-1"
                                  strokeWidth={1.6}
                                  aria-hidden="true"
                                />
                              </button>
                            </MagneticAction>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Right Sticky Large-Format Artwork Preview Stage */}
          <div className="lg:col-span-6 lg:sticky lg:top-28">
            <div className="relative aspect-[4/3] xl:aspect-[11/9] border border-[#282828] bg-[#0B0B0B] overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeService.id}
                  initial={{ opacity: 0, scale: 1.06 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.55, ease: LUXURY_EASE }}
                  className="absolute inset-0"
                >
                  <ArtworkImage
                    asset={activeAsset}
                    priority
                    className="w-full h-full"
                    imgClassName="object-cover"
                    sizes="50vw"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B]/85 via-transparent to-transparent"
                    aria-hidden="true"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-7 flex items-end justify-between gap-4">
                    <div>
                      <p className="text-[11px] tracking-[0.18em] uppercase text-[#C49A52]">
                        {activeService.index} · {activeService.categoryLabel}
                      </p>
                      <p className="mt-1 font-serif text-2xl text-[#F5F0E8] font-light">
                        {activeService.tagline}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onEnquireService(activeService.enquiryValue)}
                      className="px-4 py-2.5 bg-[#0B0B0B]/85 backdrop-blur-xs border border-[#C49A52]/60 text-[11px] tracking-[0.16em] uppercase text-[#F5F0E8] hover:bg-[#C49A52] hover:text-[#0B0B0B] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      Enquire
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-3 flex items-center justify-between text-xs text-[#A5A5A5]">
              <span>
                {activeService.title} · {activeService.index} / 0{SERVICES.length}
              </span>
              {activeAsset.isPlaceholder && (
                <span className="text-[11px] text-[#A5A5A5]/75">
                  {activeAsset.placeholderNote}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Mobile & Tablet Touch-First Editorial Stack (Zero Hover-Only Hidden Content) */}
        <div className="lg:hidden divide-y divide-[#282828] border-t border-[#282828]">
          {SERVICES.map((service) => {
            const asset = getAsset(service.assetKey);
            return (
              <article key={service.id} className="py-8 sm:py-10 space-y-4 sm:space-y-5">
                <CurtainReveal className="aspect-[4/3] border border-[#282828] bg-[#0B0B0B]">
                  <ArtworkImage
                    asset={asset}
                    className="w-full h-full"
                    sizes="100vw"
                  />
                </CurtainReveal>

                {asset.isPlaceholder && (
                  <p className="text-[11px] text-[#A5A5A5]/75 -mt-1.5">
                    {asset.placeholderNote}
                  </p>
                )}

                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#A5A5A5]">
                    <span className="text-[#C49A52] tabular-nums">{service.index}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tracking-[0.14em] uppercase">
                      {service.categoryLabel}
                    </span>
                  </div>

                  <h3 className="mt-2 font-serif text-[1.75rem] sm:text-3xl text-[#F5F0E8] font-light leading-tight">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm leading-[1.75] text-[#F5F0E8]/80">
                    {service.description}
                  </p>

                  <p className="mt-3 text-xs text-[#A5A5A5] leading-relaxed">
                    {service.idealFor}
                  </p>

                  <button
                    type="button"
                    onClick={() => onEnquireService(service.enquiryValue)}
                    className="mt-5 w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center sm:justify-start gap-2.5 px-5 sm:px-0 py-3 sm:py-2 border border-[#C49A52]/60 sm:border-0 text-xs tracking-[0.14em] uppercase font-medium text-[#C49A52] hover:text-[#DFBE7F] hover:border-[#DFBE7F] transition-colors cursor-pointer"
                  >
                    <span>Enquire About {service.title}</span>
                    <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={1.6} aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
