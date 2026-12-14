import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Check, Copy, Instagram, X } from 'lucide-react';
import { ARTWORK_TYPE_OPTIONS } from '../data/content';
import { SITE_CONFIG, buildWhatsAppUrl } from '../config/siteConfig';
import { LUXURY_EASE } from './MotionPrimitives';
import { WhatsAppIcon } from './WhatsAppIcon';

interface StickyWhatsAppProps {
  onOpenFullForm: (artworkType: string) => void;
}

export function StickyWhatsApp({ onOpenFullForm }: StickyWhatsAppProps) {
  const [open, setOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<string>(ARTWORK_TYPE_OPTIONS[0]);
  const [cityAndSize, setCityAndSize] = useState('');
  const [note, setNote] = useState('');
  const [copied, setCopied] = useState(false);
  const [showConfigHint, setShowConfigHint] = useState(false);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open]);

  const composedMessage = [
    `Hello ${SITE_CONFIG.businessName},`,
    `I would like to enquire about: ${selectedService}.`,
    cityAndSize.trim() ? `City / Wall Size: ${cityAndSize.trim()}` : null,
    note.trim() ? `Details: ${note.trim()}` : null,
  ]
    .filter(Boolean)
    .join('\n');

  const whatsappUrl = buildWhatsAppUrl(composedMessage);

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(composedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const handleGoToFullForm = () => {
    setOpen(false);
    onOpenFullForm(selectedService);
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-8 z-40 flex flex-col items-end">
      {/* Quick Enquiry Drawer / Popover */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="sticky-whatsapp-panel"
            role="dialog"
            aria-label="Quick WhatsApp project enquiry"
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.25, ease: LUXURY_EASE }}
            className="mb-3 w-[calc(100vw-2rem)] max-w-[360px] bg-[#151515] border border-[#282828] shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="px-5 py-4 bg-[#0B0B0B] border-b border-[#282828] flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <span className="inline-flex items-center justify-center w-9 h-9 bg-[#25D366]/14 border border-[#25D366]/35 text-[#25D366] shrink-0">
                  <WhatsAppIcon className="w-[18px] h-[18px]" />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] tracking-[0.16em] uppercase text-[#C49A52] truncate">
                    WhatsApp Enquiry
                  </p>
                  <p className="font-serif text-base text-[#F5F0E8] truncate">
                    {SITE_CONFIG.businessName}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close WhatsApp enquiry panel"
                className="inline-flex items-center justify-center w-9 h-9 -mr-1 text-[#A5A5A5] hover:text-[#F5F0E8] transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" strokeWidth={1.6} />
              </button>
            </div>

            {/* Body */}
            <div className="p-5 space-y-4 max-h-[68svh] overflow-y-auto">
              <div>
                <label
                  htmlFor="wa-quick-service"
                  className="block text-[11px] tracking-[0.15em] uppercase text-[#A5A5A5] mb-1.5"
                >
                  Artwork Type
                </label>
                <select
                  id="wa-quick-service"
                  value={selectedService}
                  onChange={(e) => setSelectedService(e.target.value)}
                  className="w-full bg-[#0B0B0B] border border-[#282828] px-3 py-2.5 text-base sm:text-sm text-[#F5F0E8] focus:border-[#C49A52] focus:outline-none rounded-none cursor-pointer"
                >
                  {ARTWORK_TYPE_OPTIONS.map((option) => (
                    <option
                      key={option}
                      value={option}
                      className="bg-[#0B0B0B] text-[#F5F0E8]"
                    >
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="wa-quick-city"
                  className="block text-[11px] tracking-[0.15em] uppercase text-[#A5A5A5] mb-1.5"
                >
                  City &amp; Wall Size
                </label>
                <input
                  id="wa-quick-city"
                  type="text"
                  value={cityAndSize}
                  onChange={(e) => setCityAndSize(e.target.value)}
                  placeholder="e.g., Hyderabad · 12 ft × 9 ft"
                  className="w-full bg-[#0B0B0B] border border-[#282828] px-3 py-2.5 text-base sm:text-sm text-[#F5F0E8] placeholder:text-[#A5A5A5]/55 focus:border-[#C49A52] focus:outline-none rounded-none"
                />
              </div>

              <div>
                <label
                  htmlFor="wa-quick-note"
                  className="block text-[11px] tracking-[0.15em] uppercase text-[#A5A5A5] mb-1.5"
                >
                  Short Project Idea
                </label>
                <textarea
                  id="wa-quick-note"
                  rows={2}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Share theme, room type, or timeline..."
                  className="w-full bg-[#0B0B0B] border border-[#282828] px-3 py-2.5 text-base sm:text-sm text-[#F5F0E8] placeholder:text-[#A5A5A5]/55 focus:border-[#C49A52] focus:outline-none rounded-none resize-none"
                />
              </div>

              {/* Primary WhatsApp Launch / Setup Disclosure */}
              {whatsappUrl ? (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[46px] inline-flex items-center justify-center gap-2.5 px-4 py-3 bg-[#25D366] text-[#0B0B0B] text-xs tracking-[0.14em] uppercase font-semibold hover:bg-[#2be06f] transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span>Send on WhatsApp</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
              ) : (
                <div className="space-y-3">
                  <button
                    type="button"
                    onClick={() => setShowConfigHint(true)}
                    className="w-full min-h-[46px] inline-flex items-center justify-center gap-2.5 px-4 py-3 bg-[#C49A52] text-[#0B0B0B] text-xs tracking-[0.14em] uppercase font-medium hover:bg-[#DFBE7F] transition-colors cursor-pointer"
                  >
                    <WhatsAppIcon className="w-4 h-4 shrink-0" />
                    <span>Start WhatsApp Chat</span>
                  </button>

                  {showConfigHint && (
                    <p
                      role="status"
                      className="text-[11px] leading-relaxed text-[#A5A5A5] bg-[#0B0B0B] border border-[#282828] p-3"
                    >
                      Add Aravind’s verified WhatsApp number in{' '}
                      <span className="text-[#F5F0E8]">src/config/siteConfig.ts</span> to
                      launch WhatsApp directly. Until then, copy your message below or open the
                      full enquiry form.
                    </p>
                  )}

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={handleCopyMessage}
                      className="min-h-[40px] inline-flex items-center justify-center gap-1.5 px-3 py-2 border border-[#282828] text-[11px] tracking-[0.1em] uppercase text-[#F5F0E8] hover:border-[#C49A52] hover:text-[#C49A52] transition-colors cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#C49A52]" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Copy Text</span>
                        </>
                      )}
                    </button>

                    <a
                      href={SITE_CONFIG.social.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[40px] inline-flex items-center justify-center gap-1.5 px-3 py-2 border border-[#282828] text-[11px] tracking-[0.1em] uppercase text-[#F5F0E8] hover:border-[#C49A52] hover:text-[#C49A52] transition-colors"
                    >
                      <Instagram className="w-3.5 h-3.5 text-[#C49A52]" aria-hidden="true" />
                      <span>Instagram</span>
                    </a>
                  </div>
                </div>
              )}

              <button
                type="button"
                onClick={handleGoToFullForm}
                className="w-full pt-2 border-t border-[#282828] text-center text-[11px] tracking-[0.14em] uppercase text-[#A5A5A5] hover:text-[#C49A52] transition-colors cursor-pointer"
              >
                Open Full Project Brief Form
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sticky Trigger Button */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-controls="sticky-whatsapp-panel"
        aria-label={open ? 'Close WhatsApp enquiry widget' : 'Open WhatsApp project enquiry'}
        className="group min-h-[48px] h-12 sm:h-12 px-3.5 sm:px-5 inline-flex items-center justify-center gap-2.5 bg-[#0B0B0B]/95 backdrop-blur-md border border-[#25D366]/65 hover:border-[#25D366] text-[#F5F0E8] shadow-xl transition-all duration-200 cursor-pointer"
      >
        {open ? (
          <X className="w-5 h-5 text-[#F5F0E8]" strokeWidth={1.6} />
        ) : (
          <WhatsAppIcon className="w-5 h-5 text-[#25D366] transition-transform duration-200 group-hover:scale-105" />
        )}
        <span className="hidden sm:inline text-xs tracking-[0.16em] uppercase font-medium whitespace-nowrap">
          {open ? 'Close' : 'WhatsApp Enquiry'}
        </span>
      </button>
    </div>
  );
}
