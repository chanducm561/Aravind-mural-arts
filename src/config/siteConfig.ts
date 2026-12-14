/**
 * Central business configuration for Aravind Mural Arts.
 * Update placeholder values below with verified contact details and backend endpoints.
 */

export const SITE_CONFIG = {
  businessName: 'ARAVIND MURAL ARTS',
  artistName: 'Aravind',
  location: {
    city: 'Hyderabad',
    state: 'Telangana',
    country: 'India',
    shortLabel: 'Hyderabad, India',
    fullLabel: 'Hyderabad, Telangana, India',
    coverage: 'Commissioning Projects Across India',
  },
  social: {
    instagramUrl: 'https://www.instagram.com/__artist_aravind/',
    instagramHandle: '@__artist_aravind',
  },
  contact: {
    /**
     * Replace with the artist's WhatsApp number in international format without '+' or spaces.
     * Example for India: '919876543210'
     * Leave empty ('') while unconfigured so the site never displays a fabricated number.
     */
    whatsappNumber: '',
    whatsappPlaceholderDisplay: '[Artist WhatsApp Number — Configure in siteConfig.ts]',
    /**
     * Replace with a real form submission endpoint (e.g. Formspree, Web3Forms, or custom API URL).
     * Leave empty ('') until configured; the form will validate locally and guide the visitor honestly.
     */
    enquiryEndpoint: '',
    emailPlaceholderDisplay: '[Artist Studio Email — Configure in siteConfig.ts]',
  },
  /**
   * Set to false once Aravind replaces temporary visual concepts with real artwork photography.
   */
  usingPlaceholderPhotography: true,
} as const;

export function buildWhatsAppUrl(prefilledMessage: string): string | null {
  const cleaned = SITE_CONFIG.contact.whatsappNumber.replace(/\D/g, '');
  if (!cleaned) {
    return null;
  }
  return `https://wa.me/${cleaned}?text=${encodeURIComponent(prefilledMessage)}`;
}
