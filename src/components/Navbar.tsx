import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X, Instagram, ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { LUXURY_EASE, MagneticAction } from './MotionPrimitives';

const NAV_LINKS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'services', label: 'Services', href: '#services' },
  { id: 'portfolio', label: 'Portfolio', href: '#portfolio' },
  { id: 'contact', label: 'Contact', href: '#contact' },
] as const;

interface NavbarProps {
  onStartProject: () => void;
}

export function Navbar({ onStartProject }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('home');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scroll-spy for animated active nav underline
  useEffect(() => {
    const sectionIds = NAV_LINKS.map((link) => link.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-32% 0px -52% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileOpen]);

  const handleMobileNavClick = (sectionId: string) => {
    setActiveSection(sectionId);
    setMobileOpen(false);
  };

  const handleMobileStartProject = () => {
    setMobileOpen(false);
    onStartProject();
  };

  return (
    <>
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: LUXURY_EASE }}
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-[#0B0B0B]/92 backdrop-blur-md border-b border-[#282828]'
            : 'bg-gradient-to-b from-[#0B0B0B]/80 via-[#0B0B0B]/30 to-transparent border-b border-transparent'
        }`}
      >
        <div
          className={`max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-12 flex items-center justify-between gap-3 sm:gap-8 transition-all duration-300 ${
            scrolled ? 'h-16 lg:h-[4.25rem]' : 'h-16 lg:h-22'
          }`}
        >
          {/* Zone 1: Minimal Animated Brand Wordmark */}
          <a
            href="#home"
            onClick={() => setActiveSection('home')}
            className="group font-serif text-[14px] sm:text-lg lg:text-[1.35rem] font-normal tracking-[0.12em] sm:tracking-[0.18em] text-[#F5F0E8] hover:text-[#DFBE7F] transition-colors duration-300 whitespace-nowrap shrink-0"
          >
            <span className="inline-block transition-transform duration-300 lg:group-hover:tracking-[0.2em]">
              {SITE_CONFIG.businessName}
            </span>
          </a>

          {/* Zone 2: 5 Clean Single-Line Nav Links with Shared Active Underline */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-9 text-[13px] tracking-[0.08em] text-[#F5F0E8]/75"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setActiveSection(link.id)}
                  className={`relative py-2 whitespace-nowrap shrink-0 transition-colors duration-200 ${
                    isActive ? 'text-[#F5F0E8]' : 'hover:text-[#F5F0E8]'
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute left-0 right-0 bottom-0 h-[1.5px] bg-[#C49A52]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action (Desktop) / Menu Toggle (Mobile) */}
          <div className="flex items-center shrink-0">
            <div className="hidden lg:block">
              <MagneticAction strength={0.18}>
                <button
                  type="button"
                  onClick={onStartProject}
                  className="relative overflow-hidden inline-flex items-center justify-center px-5 py-2.5 border border-[#C49A52] bg-[#C49A52] text-[#0B0B0B] text-xs tracking-[0.14em] uppercase font-medium hover:bg-[#DFBE7F] hover:border-[#DFBE7F] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Start a Project
                </button>
              </MagneticAction>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 -mr-2 text-[#F5F0E8] hover:text-[#C49A52] transition-colors cursor-pointer"
            >
              <Menu className="w-6 h-6" strokeWidth={1.4} />
            </button>
          </div>
        </div>
      </motion.header>

      {/* Animated Full-Screen Mobile Navigation Curtain */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            initial={{ opacity: 0, clipPath: 'inset(0% 0% 100% 0%)' }}
            animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
            exit={{ opacity: 0, clipPath: 'inset(0% 0% 100% 0%)' }}
            transition={{ duration: 0.42, ease: LUXURY_EASE }}
            className="fixed inset-0 z-50 lg:hidden bg-[#0B0B0B] flex flex-col justify-between overflow-y-auto px-5 py-5 pb-[max(1.5rem,env(safe-area-inset-bottom))]"
          >
            <div className="flex items-center justify-between border-b border-[#282828] pb-4 shrink-0">
              <a
                href="#home"
                onClick={() => handleMobileNavClick('home')}
                className="font-serif text-[14px] tracking-[0.14em] text-[#F5F0E8] whitespace-nowrap"
              >
                {SITE_CONFIG.businessName}
              </a>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex items-center justify-center w-11 h-11 -mr-2 text-[#F5F0E8] hover:text-[#C49A52] transition-colors cursor-pointer"
              >
                <X className="w-6 h-6" strokeWidth={1.4} />
              </button>
            </div>

            <nav aria-label="Mobile Navigation Links" className="flex flex-col my-auto py-5">
              {NAV_LINKS.map((link, index) => {
                const isActive = activeSection === link.id;
                return (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    onClick={() => handleMobileNavClick(link.id)}
                    initial={{ opacity: 0, x: -14 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.36,
                      delay: 0.08 + index * 0.05,
                      ease: LUXURY_EASE,
                    }}
                    className={`flex items-baseline justify-between py-3.5 min-h-[52px] border-b border-[#282828]/80 font-serif text-[1.75rem] sm:text-3xl transition-colors ${
                      isActive
                        ? 'text-[#C49A52]'
                        : 'text-[#F5F0E8] hover:text-[#C49A52]'
                    }`}
                  >
                    <span>{link.label}</span>
                    <span className="font-sans text-xs text-[#A5A5A5] tabular-nums">
                      0{index + 1}
                    </span>
                  </motion.a>
                );
              })}
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.36, delay: 0.3, ease: LUXURY_EASE }}
              className="space-y-4 pt-4 border-t border-[#282828] shrink-0"
            >
              <button
                type="button"
                onClick={handleMobileStartProject}
                className="w-full min-h-[48px] py-3.5 px-6 bg-[#C49A52] text-[#0B0B0B] text-xs tracking-[0.16em] uppercase font-medium hover:bg-[#DFBE7F] transition-colors cursor-pointer"
              >
                Start a Project
              </button>
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#A5A5A5] pt-1">
                <span>{SITE_CONFIG.location.shortLabel}</span>
                <a
                  href={SITE_CONFIG.social.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 py-1 text-[#F5F0E8] hover:text-[#C49A52] transition-colors"
                >
                  <Instagram className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{SITE_CONFIG.social.instagramHandle}</span>
                  <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
