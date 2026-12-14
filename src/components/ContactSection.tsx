import { useEffect, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  Copy,
  Instagram,
  MapPin,
  Send,
} from 'lucide-react';
import { ARTWORK_TYPE_OPTIONS } from '../data/content';
import { SITE_CONFIG, buildWhatsAppUrl } from '../config/siteConfig';
import { LUXURY_EASE, MagneticAction, WordReveal } from './MotionPrimitives';
import { WhatsAppIcon } from './WhatsAppIcon';

interface ContactSectionProps {
  preselectedArtworkType: string;
}

interface EnquiryFormState {
  name: string;
  phone: string;
  email: string;
  location: string;
  artworkType: string;
  dimensions: string;
  description: string;
}

type FormErrors = Partial<Record<keyof EnquiryFormState, string>>;

type SubmissionState =
  | { status: 'idle' }
  | { status: 'submitting' }
  | { status: 'needs_configuration'; formattedBrief: string }
  | { status: 'submitted'; message: string }
  | { status: 'error'; message: string };

const INITIAL_FORM: EnquiryFormState = {
  name: '',
  phone: '',
  email: '',
  location: '',
  artworkType: ARTWORK_TYPE_OPTIONS[0],
  dimensions: '',
  description: '',
};

function formatEnquiryBrief(values: EnquiryFormState): string {
  return [
    `Project Enquiry — ${SITE_CONFIG.businessName}`,
    `Name: ${values.name.trim()}`,
    `Phone: ${values.phone.trim()}`,
    `Email: ${values.email.trim()}`,
    `Project Location: ${values.location.trim()}`,
    `Project Category: ${values.artworkType}`,
    `Approximate Wall Dimensions: ${values.dimensions.trim() || 'Not specified yet'}`,
    `Project Description: ${values.description.trim()}`,
  ].join('\n');
}

function validateForm(values: EnquiryFormState): FormErrors {
  const errors: FormErrors = {};

  if (values.name.trim().length < 2) {
    errors.name = 'Please enter your full name.';
  }

  const digits = values.phone.replace(/\D/g, '');
  if (digits.length < 10 || digits.length > 15) {
    errors.phone = 'Please enter a valid 10-digit phone or WhatsApp number.';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (values.location.trim().length < 2) {
    errors.location = 'Please enter your city or project location in India.';
  }

  if (!values.artworkType) {
    errors.artworkType = 'Please select a project category.';
  }

  if (values.dimensions.trim().length < 2) {
    errors.dimensions =
      'Please share approximate wall dimensions (e.g., 12 ft × 9 ft or "To be measured").';
  }

  if (values.description.trim().length < 15) {
    errors.description =
      'Please describe your space, theme, or idea in at least 15 characters.';
  }

  return errors;
}

export function ContactSection({ preselectedArtworkType }: ContactSectionProps) {
  const [form, setForm] = useState<EnquiryFormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submission, setSubmission] = useState<SubmissionState>({ status: 'idle' });
  const [copied, setCopied] = useState(false);
  const [whatsappNoticeVisible, setWhatsappNoticeVisible] = useState(false);

  useEffect(() => {
    if (preselectedArtworkType) {
      setForm((prev) => ({ ...prev, artworkType: preselectedArtworkType }));
    }
  }, [preselectedArtworkType]);

  const handleFieldChange = (field: keyof EnquiryFormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (submission.status !== 'idle') {
      setSubmission({ status: 'idle' });
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const brief = formatEnquiryBrief(form);
    const endpoint = SITE_CONFIG.contact.enquiryEndpoint.trim();

    if (!endpoint) {
      setSubmission({
        status: 'needs_configuration',
        formattedBrief: brief,
      });
      return;
    }

    setSubmission({ status: 'submitting' });
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(form),
      });

      if (!response.ok) {
        throw new Error('Delivery endpoint returned an unexpected status.');
      }

      setSubmission({
        status: 'submitted',
        message:
          'Your project enquiry has been sent. Aravind Mural Arts will review your wall details and respond shortly.',
      });
      setForm(INITIAL_FORM);
    } catch {
      setSubmission({
        status: 'error',
        message:
          'We could not reach the configured delivery service right now. Please copy your brief below or message directly via Instagram.',
      });
    }
  };

  const handleCopyBrief = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const currentBrief = formatEnquiryBrief(form);
  const genericWhatsAppMessage = `Hello Aravind Mural Arts, I would like to enquire about a custom ${form.artworkType} project.`;
  const whatsappUrl = buildWhatsAppUrl(
    form.name.trim() ? currentBrief : genericWhatsAppMessage
  );

  const handleWhatsAppClick = () => {
    if (!whatsappUrl) {
      setWhatsappNoticeVisible(true);
    }
  };

  const inputBaseClass =
    'w-full bg-[#0B0B0B] border-b border-x-0 border-t-0 px-0 py-3.5 text-base sm:text-sm text-[#F5F0E8] placeholder:text-[#A5A5A5]/55 focus:border-[#C49A52] focus:outline-none transition-colors duration-200 rounded-none';

  return (
    <section
      id="contact"
      className="py-16 sm:py-24 lg:py-36 bg-[#151515] border-t border-[#282828]"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Editorial Section Index */}
        <div className="flex items-center justify-between pb-6 sm:pb-10 mb-10 sm:mb-14 lg:mb-16 border-b border-[#282828] text-xs">
          <div className="flex items-center gap-3">
            <span className="text-[#C49A52] tabular-nums">06</span>
            <span className="text-[#A5A5A5] tracking-[0.18em] sm:tracking-[0.2em] uppercase">
              Commission Enquiry
            </span>
          </div>
          <span className="hidden sm:inline text-[#A5A5A5]">
            {SITE_CONFIG.location.shortLabel} · Projects Across India
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          {/* Left Column: Direct Studio Contact & WhatsApp */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8 sm:space-y-10">
            <div>
              <WordReveal
                as="h2"
                lines={[
                  { text: "LET'S CREATE" },
                  { text: 'SOMETHING' },
                  {
                    text: 'EXTRAORDINARY.',
                    italicWords: ['EXTRAORDINARY.'],
                    accentWords: ['EXTRAORDINARY.'],
                  },
                ]}
                className="font-serif text-[clamp(1.85rem,7.8vw,3.5rem)] leading-[1.04] text-[#F5F0E8] font-light"
              />

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.65, delay: 0.15, ease: LUXURY_EASE }}
                className="mt-5 sm:mt-6 text-sm sm:text-base leading-[1.78] text-[#A5A5A5] max-w-[46ch]"
              >
                Share your wall dimensions, city, and vision to begin a custom mural or
                portrait consultation with Aravind Mural Arts.
              </motion.p>

              {/* WhatsApp Direct Card */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.6, delay: 0.2, ease: LUXURY_EASE }}
                className="mt-8 sm:mt-10 p-5 sm:p-7 bg-[#0B0B0B] border border-[#282828]"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 text-[11px] tracking-[0.18em] uppercase text-[#C49A52]">
                    <span className="inline-flex items-center justify-center w-9 h-9 bg-[#25D366]/12 border border-[#25D366]/35 text-[#25D366] shrink-0">
                      <WhatsAppIcon className="w-[18px] h-[18px]" />
                    </span>
                    <span>WhatsApp Studio Desk</span>
                  </div>
                </div>

                <p className="mt-4 font-serif text-xl sm:text-2xl text-[#F5F0E8] font-light">
                  Share wall photos directly on WhatsApp
                </p>

                <p className="mt-2 text-sm text-[#A5A5A5] leading-relaxed">
                  Send quick wall snapshots, approximate dimensions, and style references for a
                  faster project discussion.
                </p>

                <p className="mt-4 text-xs text-[#F5F0E8]/75 font-mono break-all sm:break-words">
                  {whatsappUrl
                    ? `WhatsApp: +${SITE_CONFIG.contact.whatsappNumber}`
                    : SITE_CONFIG.contact.whatsappPlaceholderDisplay}
                </p>

                <div className="mt-5">
                  {whatsappUrl ? (
                    <MagneticAction strength={0.16} className="w-full sm:w-auto">
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2.5 px-5 sm:px-6 py-3.5 bg-[#C49A52] text-[#0B0B0B] text-xs tracking-[0.16em] uppercase font-medium hover:bg-[#DFBE7F] transition-colors whitespace-nowrap"
                      >
                        <WhatsAppIcon className="w-4 h-4 shrink-0" />
                        <span>Message on WhatsApp</span>
                        <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                      </a>
                    </MagneticAction>
                  ) : (
                    <button
                      type="button"
                      onClick={handleWhatsAppClick}
                      className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2.5 px-4 sm:px-6 py-3.5 border border-[#C49A52]/70 text-[#C49A52] text-xs tracking-[0.12em] uppercase font-medium hover:bg-[#C49A52]/10 transition-colors cursor-pointer text-center"
                    >
                      <WhatsAppIcon className="w-4 h-4 shrink-0 text-[#25D366]" />
                      <span>WhatsApp Contact (Setup Required)</span>
                    </button>
                  )}
                </div>

                <AnimatePresence>
                  {whatsappNoticeVisible && !whatsappUrl && (
                    <motion.p
                      role="status"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3, ease: LUXURY_EASE }}
                      className="overflow-hidden mt-4 pt-4 border-t border-[#282828] text-xs leading-relaxed text-[#A5A5A5]"
                    >
                      WhatsApp number is not configured yet. Add Aravind’s verified number to{' '}
                      <span className="text-[#F5F0E8]">
                        SITE_CONFIG.contact.whatsappNumber
                      </span>{' '}
                      in <span className="text-[#F5F0E8]">src/config/siteConfig.ts</span>.
                      Until then, visitors can message directly on{' '}
                      <a
                        href={SITE_CONFIG.social.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#C49A52] underline underline-offset-4"
                      >
                        Instagram
                      </a>
                      .
                    </motion.p>
                  )}
                </AnimatePresence>
              </motion.div>
            </div>

            {/* Studio Location & Instagram */}
            <div className="pt-8 border-t border-[#282828] space-y-4 text-sm">
              <div className="flex items-start gap-3 text-[#F5F0E8]/85">
                <MapPin className="w-4 h-4 text-[#C49A52] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p>{SITE_CONFIG.location.fullLabel}</p>
                  <p className="text-xs text-[#A5A5A5] mt-0.5">
                    {SITE_CONFIG.location.coverage}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Instagram className="w-4 h-4 text-[#C49A52] shrink-0" aria-hidden="true" />
                <a
                  href={SITE_CONFIG.social.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 text-[#F5F0E8]/85 hover:text-[#C49A52] transition-colors"
                >
                  <span>Instagram: {SITE_CONFIG.social.instagramHandle}</span>
                  <ArrowUpRight
                    className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Animated Enquiry Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, delay: 0.12, ease: LUXURY_EASE }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              aria-label="Project enquiry form"
              className="p-6 sm:p-9 lg:p-11 bg-[#0B0B0B] border border-[#282828] space-y-7"
            >
              <div className="pb-5 border-b border-[#282828] flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                <h3 className="font-serif text-3xl text-[#F5F0E8] font-light">
                  Project Brief
                </h3>
                <span className="text-[11px] tracking-[0.14em] uppercase text-[#A5A5A5]">
                  All fields required
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-7">
                {/* Customer Name */}
                <div>
                  <label
                    htmlFor="enquiry-name"
                    className="block text-[11px] tracking-[0.16em] uppercase text-[#A5A5A5] mb-1.5"
                  >
                    Customer Name
                  </label>
                  <input
                    id="enquiry-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={form.name}
                    onChange={(e) => handleFieldChange('name', e.target.value)}
                    placeholder="Your full name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'error-name' : undefined}
                    className={`${inputBaseClass} ${
                      errors.name ? 'border-amber-500/90' : 'border-[#282828]'
                    }`}
                  />
                  <AnimatePresence>
                    {errors.name && (
                      <motion.p
                        id="error-name"
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="mt-1.5 text-xs text-amber-400"
                      >
                        {errors.name}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>

                {/* Phone Number */}
                <div>
                  <label
                    htmlFor="enquiry-phone"
                    className="block text-[11px] tracking-[0.16em] uppercase text-[#A5A5A5] mb-1.5"
                  >
                    Phone Number
                  </label>
                  <input
                    id="enquiry-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    value={form.phone}
                    onChange={(e) => handleFieldChange('phone', e.target.value)}
                    placeholder="e.g., +91 98XXX XXXXX"
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? 'error-phone' : undefined}
                    className={`${inputBaseClass} ${
                      errors.phone ? 'border-amber-500/90' : 'border-[#282828]'
                    }`}
                  />
                  <AnimatePresence>
                    {errors.phone && (
                      <motion.p
                        id="error-phone"
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="mt-1.5 text-xs text-amber-400"
                      >
                        {errors.phone}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="enquiry-email"
                    className="block text-[11px] tracking-[0.16em] uppercase text-[#A5A5A5] mb-1.5"
                  >
                    Email Address
                  </label>
                  <input
                    id="enquiry-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={(e) => handleFieldChange('email', e.target.value)}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'error-email' : undefined}
                    className={`${inputBaseClass} ${
                      errors.email ? 'border-amber-500/90' : 'border-[#282828]'
                    }`}
                  />
                  <AnimatePresence>
                    {errors.email && (
                      <motion.p
                        id="error-email"
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="mt-1.5 text-xs text-amber-400"
                      >
                        {errors.email}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>

                {/* Project Location */}
                <div>
                  <label
                    htmlFor="enquiry-location"
                    className="block text-[11px] tracking-[0.16em] uppercase text-[#A5A5A5] mb-1.5"
                  >
                    Project Location
                  </label>
                  <input
                    id="enquiry-location"
                    name="location"
                    type="text"
                    value={form.location}
                    onChange={(e) => handleFieldChange('location', e.target.value)}
                    placeholder="City & area (e.g., Banjara Hills, Hyderabad)"
                    aria-invalid={Boolean(errors.location)}
                    aria-describedby={errors.location ? 'error-location' : undefined}
                    className={`${inputBaseClass} ${
                      errors.location ? 'border-amber-500/90' : 'border-[#282828]'
                    }`}
                  />
                  <AnimatePresence>
                    {errors.location && (
                      <motion.p
                        id="error-location"
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="mt-1.5 text-xs text-amber-400"
                      >
                        {errors.location}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>

                {/* Project Category */}
                <div>
                  <label
                    htmlFor="enquiry-artwork-type"
                    className="block text-[11px] tracking-[0.16em] uppercase text-[#A5A5A5] mb-1.5"
                  >
                    Project Category
                  </label>
                  <select
                    id="enquiry-artwork-type"
                    name="artworkType"
                    value={form.artworkType}
                    onChange={(e) => handleFieldChange('artworkType', e.target.value)}
                    aria-invalid={Boolean(errors.artworkType)}
                    className={`${inputBaseClass} cursor-pointer ${
                      errors.artworkType ? 'border-amber-500/90' : 'border-[#282828]'
                    }`}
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

                {/* Approximate Wall Dimensions */}
                <div>
                  <label
                    htmlFor="enquiry-dimensions"
                    className="block text-[11px] tracking-[0.16em] uppercase text-[#A5A5A5] mb-1.5"
                  >
                    Wall Dimensions
                  </label>
                  <input
                    id="enquiry-dimensions"
                    name="dimensions"
                    type="text"
                    value={form.dimensions}
                    onChange={(e) => handleFieldChange('dimensions', e.target.value)}
                    placeholder="e.g., 14 ft × 10 ft or 24 × 36 in canvas"
                    aria-invalid={Boolean(errors.dimensions)}
                    aria-describedby={errors.dimensions ? 'error-dimensions' : undefined}
                    className={`${inputBaseClass} ${
                      errors.dimensions ? 'border-amber-500/90' : 'border-[#282828]'
                    }`}
                  />
                  <AnimatePresence>
                    {errors.dimensions && (
                      <motion.p
                        id="error-dimensions"
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="mt-1.5 text-xs text-amber-400"
                      >
                        {errors.dimensions}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              {/* Project Description */}
              <div>
                <label
                  htmlFor="enquiry-description"
                  className="block text-[11px] tracking-[0.16em] uppercase text-[#A5A5A5] mb-1.5"
                >
                  Project Description
                </label>
                <textarea
                  id="enquiry-description"
                  name="description"
                  rows={4}
                  value={form.description}
                  onChange={(e) => handleFieldChange('description', e.target.value)}
                  placeholder="Describe your space, wall finish, theme or mood inspiration, and preferred timeline..."
                  aria-invalid={Boolean(errors.description)}
                  aria-describedby={errors.description ? 'error-description' : undefined}
                  className={`${inputBaseClass} resize-y min-h-[116px] ${
                    errors.description ? 'border-amber-500/90' : 'border-[#282828]'
                  }`}
                />
                <AnimatePresence>
                  {errors.description && (
                    <motion.p
                      id="error-description"
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="mt-1.5 text-xs text-amber-400"
                    >
                      {errors.description}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>

              {/* Submit Row */}
              <div className="pt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <MagneticAction strength={0.16} className="w-full sm:w-auto">
                  <button
                    type="submit"
                    disabled={submission.status === 'submitting'}
                    className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2.5 px-7 sm:px-8 py-3.5 sm:py-4 bg-[#C49A52] text-[#0B0B0B] text-xs tracking-[0.18em] uppercase font-medium hover:bg-[#DFBE7F] disabled:opacity-60 transition-colors duration-200 cursor-pointer whitespace-nowrap"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>
                      {submission.status === 'submitting'
                        ? 'Submitting Enquiry...'
                        : 'Prepare Project Enquiry'}
                    </span>
                  </button>
                </MagneticAction>

                <p className="text-xs text-[#A5A5A5]">
                  {SITE_CONFIG.contact.enquiryEndpoint
                    ? 'Direct form delivery is active.'
                    : 'Validation active · Delivery backend not yet configured.'}
                </p>
              </div>

              {/* Honest Delivery Configuration Feedback (Never Claims Fake Submission) */}
              <AnimatePresence mode="wait">
                {submission.status === 'needs_configuration' && (
                  <motion.div
                    key="needs-config"
                    role="status"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.35, ease: LUXURY_EASE }}
                    className="p-5 sm:p-6 bg-[#151515] border border-[#C49A52]/60 space-y-4"
                  >
                    <div className="flex items-start gap-3">
                      <AlertCircle
                        className="w-5 h-5 text-[#C49A52] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div className="space-y-1.5 min-w-0">
                        <p className="text-sm font-medium text-[#F5F0E8]">
                          Enquiry validated — not yet delivered (delivery method required)
                        </p>
                        <p className="text-xs leading-relaxed text-[#A5A5A5] break-words">
                          Your details passed validation, but no live delivery backend or email
                          endpoint is configured yet, so nothing was sent. Configure{' '}
                          <span className="text-[#F5F0E8]">
                            SITE_CONFIG.contact.enquiryEndpoint
                          </span>{' '}
                          or a verified WhatsApp number inside{' '}
                          <span className="text-[#F5F0E8]">src/config/siteConfig.ts</span>.
                        </p>
                      </div>
                    </div>

                    <pre className="p-3.5 sm:p-4 bg-[#0B0B0B] border border-[#282828] text-xs text-[#F5F0E8]/85 whitespace-pre-wrap break-words overflow-x-auto font-sans leading-relaxed">
                      {submission.formattedBrief}
                    </pre>

                    <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3">
                      <button
                        type="button"
                        onClick={() => handleCopyBrief(submission.formattedBrief)}
                        className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#F5F0E8] text-[#0B0B0B] text-xs tracking-[0.12em] uppercase font-medium hover:bg-[#DFBE7F] transition-colors cursor-pointer whitespace-nowrap"
                      >
                        {copied ? (
                          <>
                            <Check className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Brief Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Copy Enquiry Brief</span>
                          </>
                        )}
                      </button>

                      <a
                        href={SITE_CONFIG.social.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 border border-[#282828] text-xs tracking-[0.12em] uppercase text-[#F5F0E8] hover:border-[#C49A52] hover:text-[#C49A52] transition-colors whitespace-nowrap"
                      >
                        <Instagram className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Send via Instagram DM</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </motion.div>
                )}

                {submission.status === 'submitted' && (
                  <motion.div
                    key="submitted"
                    role="status"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35, ease: LUXURY_EASE }}
                    className="p-5 bg-[#151515] border border-[#C49A52] flex items-start gap-3"
                  >
                    <Check
                      className="w-5 h-5 text-[#C49A52] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <p className="text-sm text-[#F5F0E8]">{submission.message}</p>
                  </motion.div>
                )}

                {submission.status === 'error' && (
                  <motion.div
                    key="error"
                    role="alert"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35, ease: LUXURY_EASE }}
                    className="p-5 bg-[#151515] border border-amber-500/70 flex items-start gap-3"
                  >
                    <AlertCircle
                      className="w-5 h-5 text-amber-400 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <p className="text-sm text-[#F5F0E8]">{submission.message}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
