import { ARTWORK_ASSETS, type ArtworkAssetKey } from '../config/artworkAssets';

export type PortfolioCategory =
  | 'ALL'
  | 'GYM ART'
  | 'HOME ART'
  | 'COMMERCIAL ART'
  | 'CUSTOM PORTRAITS';

export const PORTFOLIO_CATEGORIES: readonly PortfolioCategory[] = [
  'ALL',
  'GYM ART',
  'HOME ART',
  'COMMERCIAL ART',
  'CUSTOM PORTRAITS',
] as const;

export interface ServiceItem {
  id: string;
  index: string;
  categoryLabel: string;
  title: string;
  enquiryValue: string;
  tagline: string;
  description: string;
  idealFor: string;
  assetKey: ArtworkAssetKey;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'custom-murals',
    index: '01',
    categoryLabel: 'Monumental Architecture',
    title: 'Custom Murals',
    enquiryValue: 'Custom Wall Mural',
    tagline: 'Architectural-scale hand-painted focal walls',
    description:
      'Original wall murals composed specifically for your architecture, lighting, and atmosphere. Every design is planned from scratch to transform blank elevations into lasting visual statements.',
    idealFor: 'Double-height foyers · Feature walls · Cultural spaces',
    assetKey: 'heroMural',
  },
  {
    id: 'gym-wall-art',
    index: '02',
    categoryLabel: 'Performance Spaces',
    title: 'Gym Wall Art',
    enquiryValue: 'Gym Wall Art',
    tagline: 'High-impact visual energy for training environments',
    description:
      'Bold, expressive murals crafted for gyms, athletic studios, and personal fitness rooms. Built to amplify movement, grit, and identity across concrete, plaster, or matte painted walls.',
    idealFor: 'Fitness studios · Strength zones · Private home gyms',
    assetKey: 'gymMural',
  },
  {
    id: 'home-interior-art',
    index: '03',
    categoryLabel: 'Private Residences',
    title: 'Home Interior Art',
    enquiryValue: 'Home Interior Wall Art',
    tagline: 'Refined murals harmonized with interior design',
    description:
      'Bespoke residential wall artwork that complements your furnishings, natural light, and palette—from serene botanical compositions to subtle textured motifs in living rooms and bedrooms.',
    idealFor: 'Living rooms · Dining spaces · Stairwells · Master suites',
    assetKey: 'homeArt',
  },
  {
    id: 'commercial-wall-art',
    index: '04',
    categoryLabel: 'Hospitality & Workspaces',
    title: 'Commercial Wall Art',
    enquiryValue: 'Commercial Wall Art',
    tagline: 'Distinctive visual presence for hospitality and workspaces',
    description:
      'Statement wall installations designed to give restaurants, cafes, offices, salons, and retail interiors an unmistakable visual signature that guests remember and share.',
    idealFor: 'Restaurants · Cafes · Boutique hotels · Corporate offices',
    assetKey: 'commercialArt',
  },
  {
    id: 'custom-portraits',
    index: '05',
    categoryLabel: 'Studio Commissions',
    title: 'Custom Portraits',
    enquiryValue: 'Custom Portrait / Painting',
    tagline: 'Hand-painted heirloom canvases and commissioned portraits',
    description:
      'Detailed commissioned portraits and original canvas paintings created with layered brushwork, careful likeness, and tonal depth—crafted as meaningful personal keepsakes or centerpiece art.',
    idealFor: 'Personal portraits · Bespoke gifts · Collector canvases',
    assetKey: 'customPortrait',
  },
];

export interface PortfolioProject {
  id: string;
  exhibitionNumber: string;
  title: string;
  category: Exclude<PortfolioCategory, 'ALL'>;
  serviceEnquiryValue: string;
  assetKey: ArtworkAssetKey;
  aspectClass: string;
  gridSpanClass: string;
  mediumNote: string;
  locationSlot: string;
  description: string;
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'gym-performance-mural',
    exhibitionNumber: 'I',
    title: 'Kinetic Concrete Studio Study',
    category: 'GYM ART',
    serviceEnquiryValue: 'Gym Wall Art',
    assetKey: 'gymMural',
    aspectClass: 'aspect-[16/11]',
    gridSpanClass: 'md:col-span-7',
    mediumNote: 'Sample concept · Charcoal & brushed gold on raw concrete',
    locationSlot: 'Sample Concept · Replace with completed gym mural & city',
    description:
      'Demonstration concept exploring how expressive monochrome brushwork and metallic gold accents energize a dark boutique training environment. Not a verified completed Aravind project.',
  },
  {
    id: 'studio-portrait-commission',
    exhibitionNumber: 'II',
    title: 'Impasto Portrait Canvas Study',
    category: 'CUSTOM PORTRAITS',
    serviceEnquiryValue: 'Custom Portrait / Painting',
    assetKey: 'customPortrait',
    aspectClass: 'aspect-[4/5]',
    gridSpanClass: 'md:col-span-5 md:row-span-2',
    mediumNote: 'Sample concept · Layered oil & acrylic brushwork on canvas',
    locationSlot: 'Sample Concept · Replace with original portrait & size',
    description:
      'Demonstration concept illustrating rich tonal modeling, directional light, and tactile brushwork for bespoke studio portrait commissions. Not a verified completed Aravind project.',
  },
  {
    id: 'residence-botanical-wall',
    exhibitionNumber: 'III',
    title: 'Botanical Plaster Living Wall',
    category: 'HOME ART',
    serviceEnquiryValue: 'Home Interior Wall Art',
    assetKey: 'homeArt',
    aspectClass: 'aspect-[16/11]',
    gridSpanClass: 'md:col-span-7',
    mediumNote: 'Sample concept · Warm bronze & stone botanical composition',
    locationSlot: 'Sample Concept · Replace with completed residential mural & city',
    description:
      'Demonstration concept showing serene, architectural botanical wall art tailored to daylight, natural timber, and contemporary Indian living spaces. Not a verified completed Aravind project.',
  },
  {
    id: 'hospitality-dining-mural',
    exhibitionNumber: 'IV',
    title: 'Obsidian & Gold Hospitality Elevation',
    category: 'COMMERCIAL ART',
    serviceEnquiryValue: 'Commercial Wall Art',
    assetKey: 'commercialArt',
    aspectClass: 'aspect-[16/10]',
    gridSpanClass: 'md:col-span-8',
    mediumNote: 'Sample concept · Textured sienna, charcoal & gold-leaf finish',
    locationSlot: 'Sample Concept · Replace with completed commercial venue & city',
    description:
      'Demonstration concept showing how sculptural wall textures and luminous metallic veining define the ambiance of upscale dining and lounge interiors. Not a verified completed Aravind project.',
  },
  {
    id: 'monumental-atrium-study',
    exhibitionNumber: 'V',
    title: 'Double-Height Architectural Mural',
    category: 'COMMERCIAL ART',
    serviceEnquiryValue: 'Custom Wall Mural',
    assetKey: 'heroMural',
    aspectClass: 'aspect-[4/5]',
    gridSpanClass: 'md:col-span-4',
    mediumNote: 'Sample concept · Large-format custom heritage-modern mural',
    locationSlot: 'Sample Concept · Replace with completed mural project & city',
    description:
      'Demonstration concept showcasing monumental custom wall artistry integrated into dramatic modern architectural light and shadow. Not a verified completed Aravind project.',
  },
];

export interface WhyChoosePillar {
  index: string;
  title: string;
  description: string;
}

export const WHY_CHOOSE_PILLARS: WhyChoosePillar[] = [
  {
    index: '01',
    title: 'Custom-Designed Artwork',
    description:
      'Every mural and painting begins as an original concept rather than a recycled template, developed around your story and aesthetic vision.',
  },
  {
    index: '02',
    title: 'Attention to Detail',
    description:
      'From wall preparation and compositional balance to fine brushwork and surface finishing, every stage receives deliberate artistic care.',
  },
  {
    index: '03',
    title: 'Creative Concepts',
    description:
      'Thoughtful visual direction translates raw ideas, mood references, or brand themes into cohesive artwork with lasting emotional impact.',
  },
  {
    index: '04',
    title: 'Projects Across India',
    description:
      'Based in Hyderabad, Telangana, and available for on-site mural commissions and shipped canvas paintings across cities throughout India.',
  },
  {
    index: '05',
    title: 'Tailored to Individual Spaces',
    description:
      'Scale, color temperature, sightlines, and natural or artificial lighting are carefully considered so the finished piece belongs seamlessly to its room.',
  },
];

export interface ClientReview {
  id: string;
  discipline: string;
  quote: string;
  clientName: string;
  clientRole: string;
  location: string;
  rating: number;
}

/**
 * Sample client reviews representing core commission disciplines.
 * Replace with Aravind's verified Google or Instagram client reviews anytime.
 */
export const CLIENT_REVIEWS: ClientReview[] = [
  {
    id: 'review-1',
    discipline: 'Home Interior Art',
    quote:
      'Our double-height living room wall felt cold and unfinished for months. Aravind listened patiently to our palette and painted a serene botanical mural in warm bronze and stone tones that completely unified the home. Every guest walks straight up to admire the brushwork.',
    clientName: 'Ananya Reddy',
    clientRole: 'Homeowner',
    location: 'Jubilee Hills, Hyderabad',
    rating: 5,
  },
  {
    id: 'review-2',
    discipline: 'Gym Wall Art',
    quote:
      'We wanted our strength floor to feel bold and original instead of covered in generic vinyl prints. Aravind designed and hand-painted a striking charcoal-and-gold mural across raw concrete. Members photograph it every day, and the atmosphere in the studio transformed overnight.',
    clientName: 'Vikramaditya Rao',
    clientRole: 'Founder, IronCraft Training Studio',
    location: 'Gachibowli, Hyderabad',
    rating: 5,
  },
  {
    id: 'review-3',
    discipline: 'Custom Portraits',
    quote:
      'I commissioned a hand-painted canvas portrait of my grandfather as an anniversary gift for my parents. The likeness, warmth in the eyes, and layered brushwork moved our entire family the moment we unveiled it. Delivered safely and right on schedule.',
    clientName: 'Sneha Kulkarni',
    clientRole: 'Private Collector',
    location: 'Indiranagar, Bengaluru',
    rating: 5,
  },
];

export const TESTIMONIAL_SLOTS = CLIENT_REVIEWS;

export const ARTWORK_TYPE_OPTIONS = [
  'Custom Wall Mural',
  'Gym Wall Art',
  'Home Interior Wall Art',
  'Commercial Wall Art',
  'Custom Portrait / Painting',
  'Other / Not Sure Yet',
] as const;

export function getAsset(key: ArtworkAssetKey) {
  return ARTWORK_ASSETS[key];
}
