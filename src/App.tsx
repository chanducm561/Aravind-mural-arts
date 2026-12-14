import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { PortfolioSection } from './components/PortfolioSection';
import { WhyChooseSection } from './components/WhyChooseSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { StickyWhatsApp } from './components/StickyWhatsApp';
import {
  BackToTopControl,
  ExhibitionCursor,
  ScrollProgressBar,
} from './components/MotionPrimitives';

export default function App() {
  const [selectedArtworkType, setSelectedArtworkType] = useState<string>('');

  useEffect(() => {
    const canonicalUrl = `${window.location.origin}${window.location.pathname}`;
    let canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.rel = 'canonical';
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.href = canonicalUrl;

    let ogUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (!ogUrl) {
      ogUrl = document.createElement('meta');
      ogUrl.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrl);
    }
    ogUrl.content = canonicalUrl;
  }, []);

  const scrollToContact = useCallback((artworkType?: string) => {
    if (artworkType) {
      setSelectedArtworkType(artworkType);
    }
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#0B0B0B] text-[#F5F0E8]">
        {/* Accessible Skip Link */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#C49A52] focus:text-[#0B0B0B] focus:text-sm focus:font-medium"
        >
          Skip to main content
        </a>

        {/* Global Scroll Progress Hairline & Desktop Exhibition Cursor */}
        <ScrollProgressBar />
        <ExhibitionCursor />

        <Navbar onStartProject={() => scrollToContact()} />

        <main id="main-content">
          <Hero onStartProject={() => scrollToContact()} />
          <AboutSection />
          <ServicesSection onEnquireService={(type) => scrollToContact(type)} />
          <PortfolioSection onEnquireSimilar={(type) => scrollToContact(type)} />
          <WhyChooseSection />
          <TestimonialsSection />
          <ContactSection preselectedArtworkType={selectedArtworkType} />
        </main>

        <Footer />
        <BackToTopControl />
        <StickyWhatsApp onOpenFullForm={(type) => scrollToContact(type)} />
      </div>
    </MotionConfig>
  );
}
