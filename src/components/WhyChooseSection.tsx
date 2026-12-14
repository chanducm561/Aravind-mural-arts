import { motion } from 'motion/react';
import { WHY_CHOOSE_PILLARS } from '../data/content';
import { LUXURY_EASE, WordReveal } from './MotionPrimitives';

export function WhyChooseSection() {
  return (
    <section
      id="why-choose-us"
      className="py-16 sm:py-24 lg:py-36 bg-[#151515] border-t border-[#282828]"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Editorial Section Index */}
        <div className="flex items-center justify-between pb-6 sm:pb-10 mb-10 sm:mb-14 lg:mb-16 border-b border-[#282828] text-xs">
          <div className="flex items-center gap-3">
            <span className="text-[#C49A52] tabular-nums">04</span>
            <span className="text-[#A5A5A5] tracking-[0.18em] sm:tracking-[0.2em] uppercase">
              Studio Philosophy
            </span>
          </div>
          <span className="hidden sm:inline text-[#A5A5A5]">
            Five Foundations of Every Commission
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          {/* Left Column */}
          <div className="lg:col-span-4">
            <WordReveal
              as="h2"
              lines={[
                { text: 'CRAFTED WITH' },
                {
                  text: 'INTENTION.',
                  italicWords: ['INTENTION.'],
                  accentWords: ['INTENTION.'],
                },
              ]}
              className="font-serif text-[clamp(2rem,8.4vw,3.1rem)] leading-[1.06] text-[#F5F0E8] font-light"
            />
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.65, delay: 0.15, ease: LUXURY_EASE }}
              className="mt-5 sm:mt-6 text-sm sm:text-base leading-[1.78] text-[#A5A5A5]"
            >
              Every commission is treated as a dedicated artistic collaboration—balancing
              original visual thinking with careful execution suited to your architecture.
            </motion.p>
          </div>

          {/* Right 5-Pillar Editorial Grid */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8 sm:gap-y-12">
            {WHY_CHOOSE_PILLARS.map((pillar, idx) => (
              <motion.div
                key={pillar.index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.06,
                  ease: LUXURY_EASE,
                }}
                className="group pt-7 border-t border-[#282828] hover:border-[#C49A52]/70 transition-colors duration-300"
              >
                <span className="text-xs text-[#C49A52] tabular-nums">
                  {pillar.index}
                </span>
                <h3 className="mt-3 font-serif text-2xl sm:text-[1.75rem] text-[#F5F0E8] font-light leading-snug">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-[1.75] text-[#A5A5A5]">
                  {pillar.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
