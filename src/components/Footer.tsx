import { ArrowUpRight, Instagram } from 'lucide-react';
import { motion } from 'motion/react';
import { SITE_CONFIG } from '../config/siteConfig';
import { LUXURY_EASE } from './MotionPrimitives';

const FOOTER_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Contact', href: '#contact' },
] as const;

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0B0B0B] border-t border-[#282828]">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.7, ease: LUXURY_EASE }}
        className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-12 py-12 sm:py-16 lg:py-20 pb-[max(3rem,env(safe-area-inset-bottom))]"
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 sm:gap-10 pb-10 sm:pb-14 border-b border-[#282828]">
          {/* Brand & Location */}
          <div className="md:col-span-5 space-y-3 sm:space-y-4">
            <a
              href="#home"
              className="inline-block font-serif text-xl sm:text-2xl lg:text-3xl font-light tracking-[0.12em] sm:tracking-[0.16em] text-[#F5F0E8] hover:text-[#DFBE7F] transition-colors"
            >
              {SITE_CONFIG.businessName}
            </a>
            <p className="text-sm text-[#A5A5A5]">
              {SITE_CONFIG.location.shortLabel} &nbsp;·&nbsp;{' '}
              {SITE_CONFIG.location.coverage}
            </p>
            <p className="text-xs text-[#A5A5A5]/80 max-w-sm leading-[1.75]">
              Custom murals, gym wall art, home interior art, commercial wall art, and bespoke
              portraits hand-painted for architectural spaces across India.
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-4">
            <p className="text-[11px] tracking-[0.2em] uppercase text-[#C49A52] mb-4 sm:mb-5">
              Navigation
            </p>
            <nav aria-label="Footer Navigation" className="flex flex-wrap gap-x-6 gap-y-2">
              {FOOTER_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="py-1.5 text-sm text-[#A5A5A5] hover:text-[#F5F0E8] transition-colors whitespace-nowrap"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Social */}
          <div className="md:col-span-3 md:text-right">
            <p className="text-[11px] tracking-[0.2em] uppercase text-[#C49A52] mb-4 sm:mb-5">
              Connect
            </p>
            <a
              href={SITE_CONFIG.social.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 py-1.5 text-sm text-[#F5F0E8] hover:text-[#C49A52] transition-colors whitespace-nowrap"
            >
              <Instagram className="w-4 h-4 text-[#C49A52]" aria-hidden="true" />
              <span>{SITE_CONFIG.social.instagramHandle}</span>
              <ArrowUpRight
                className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>

        <div className="pt-7 sm:pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#A5A5A5]">
          <p>
            &copy; {currentYear} {SITE_CONFIG.businessName}. All rights reserved.
          </p>
          <p>{SITE_CONFIG.location.fullLabel}</p>
        </div>
      </motion.div>
    </footer>
  );
}
