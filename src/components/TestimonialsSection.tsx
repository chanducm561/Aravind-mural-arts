import { Star } from 'lucide-react';
import { motion } from 'motion/react';
import { CLIENT_REVIEWS } from '../data/content';
import { LUXURY_EASE, WordReveal } from './MotionPrimitives';

export function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="py-16 sm:py-24 lg:py-36 bg-[#0B0B0B] border-t border-[#282828]"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Editorial Section Index */}
        <div className="flex items-center justify-between pb-6 sm:pb-10 mb-10 sm:mb-14 lg:mb-16 border-b border-[#282828] text-xs">
          <div className="flex items-center gap-3">
            <span className="text-[#C49A52] tabular-nums">05</span>
            <span className="text-[#A5A5A5] tracking-[0.18em] sm:tracking-[0.2em] uppercase">
              Client Reviews
            </span>
          </div>
          <span className="hidden sm:inline text-[#A5A5A5]">
            Hyderabad · Bengaluru
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-12 items-end pb-10 sm:pb-14">
          <div className="lg:col-span-7">
            <WordReveal
              as="h2"
              lines={[
                { text: 'VOICES FROM' },
                {
                  text: 'COMMISSIONED SPACES.',
                  italicWords: ['SPACES.'],
                  accentWords: ['SPACES.'],
                },
              ]}
              className="font-serif text-[clamp(1.9rem,7.8vw,3.1rem)] leading-[1.06] text-[#F5F0E8] font-light"
            />
          </div>

          <p className="lg:col-span-5 lg:ml-auto max-w-md text-sm text-[#A5A5A5] leading-relaxed">
            Reflections from homeowners, studio founders, and private collectors who
            commissioned custom murals and hand-painted portraits.
          </p>
        </div>

        {/* 3-Column Editorial Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-7 lg:gap-8">
          {CLIENT_REVIEWS.map((review, idx) => (
            <motion.figure
              key={review.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{
                duration: 0.5,
                delay: idx * 0.08,
                ease: LUXURY_EASE,
              }}
              className="flex flex-col justify-between p-6 sm:p-8 lg:p-9 bg-[#151515] border border-[#282828] hover:border-[#C49A52]/55 transition-colors duration-300"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-5 sm:mb-6">
                  <span className="text-[11px] tracking-[0.15em] uppercase text-[#C49A52]">
                    {review.discipline}
                  </span>

                  <div
                    className="flex items-center gap-0.5 text-[#C49A52] shrink-0"
                    aria-label={`${review.rating} out of 5 stars`}
                  >
                    {Array.from({ length: review.rating }).map((_, starIdx) => (
                      <Star
                        key={starIdx}
                        className="w-3.5 h-3.5 fill-[#C49A52]"
                        strokeWidth={1.25}
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                </div>

                <blockquote className="font-serif italic text-[1.12rem] sm:text-[1.22rem] leading-[1.62] text-[#F5F0E8]/90 font-light">
                  &ldquo;{review.quote}&rdquo;
                </blockquote>
              </div>

              <figcaption className="mt-9 pt-5 border-t border-[#282828]">
                <p className="text-sm font-medium text-[#F5F0E8]">{review.clientName}</p>
                <p className="mt-1 text-xs text-[#A5A5A5]">
                  {review.clientRole} &nbsp;·&nbsp; {review.location}
                </p>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
