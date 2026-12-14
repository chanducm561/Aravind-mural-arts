/**
 * Artwork Asset Registry
 *
 * All demonstration visuals live in /public/images/ using descriptive filenames.
 * To replace any sample concept with Aravind's verified original photography:
 * 1. Overwrite the corresponding file inside /public/images/ (e.g., hero-mural.jpg).
 * 2. Set `isPlaceholder` to `false` below.
 */

export interface ArtworkAsset {
  id: string;
  src: string;
  fallbackSrc: string;
  targetFilename: string;
  alt: string;
  isPlaceholder: boolean;
  placeholderNote: string;
}

export const ARTWORK_ASSETS = {
  heroMural: {
    id: 'hero-mural',
    src: '/images/hero-mural.jpg',
    fallbackSrc: '/src/assets/images/hero_mural_1797239666093.jpg',
    targetFilename: 'hero-mural.jpg',
    alt: 'Sample concept of a monumental hand-painted wall mural in charcoal plaster and antique gold brushwork',
    isPlaceholder: true,
    placeholderNote: 'Sample concept visual · Replace /images/hero-mural.jpg with original artwork',
  },
  gymMural: {
    id: 'gym-mural',
    src: '/images/gym-mural.jpg',
    fallbackSrc: '/src/assets/images/gym_mural_1797239667107.jpg',
    targetFilename: 'gym-mural.jpg',
    alt: 'Sample concept of a dark fitness studio mural featuring dynamic charcoal and antique gold figures',
    isPlaceholder: true,
    placeholderNote: 'Sample concept · /images/gym-mural.jpg',
  },
  homeArt: {
    id: 'home-art',
    src: '/images/home-art.jpg',
    fallbackSrc: '/src/assets/images/home_art_1797239668452.jpg',
    targetFilename: 'home-art.jpg',
    alt: 'Sample concept of a luxury residential living room botanical wall mural in bronze and stone tones',
    isPlaceholder: true,
    placeholderNote: 'Sample concept · /images/home-art.jpg',
  },
  commercialArt: {
    id: 'commercial-art',
    src: '/images/commercial-art.jpg',
    fallbackSrc: '/src/assets/images/commercial_art_1797239668369.jpg',
    targetFilename: 'commercial-art.jpg',
    alt: 'Sample concept of an upscale hospitality dining space featuring an abstract obsidian and gold wall mural',
    isPlaceholder: true,
    placeholderNote: 'Sample concept · /images/commercial-art.jpg',
  },
  customPortrait: {
    id: 'custom-portrait',
    src: '/images/custom-portrait.jpg',
    fallbackSrc: '/src/assets/images/custom_portrait_1797239670579.jpg',
    targetFilename: 'custom-portrait.jpg',
    alt: 'Sample concept of a bespoke fine-art portrait painting resting on a wooden studio easel',
    isPlaceholder: true,
    placeholderNote: 'Sample concept · /images/custom-portrait.jpg',
  },
  artistStudio: {
    id: 'artist-studio',
    src: '/images/artist-studio.jpg',
    fallbackSrc: '/src/assets/images/artist_studio_1797239669453.jpg',
    targetFilename: 'artist-studio.jpg',
    alt: 'Sample studio still life with artist brushes, earth and gold pigments, palette knives, and sketches',
    isPlaceholder: true,
    placeholderNote: 'Sample concept · /images/artist-studio.jpg',
  },
} satisfies Record<string, ArtworkAsset>;

export type ArtworkAssetKey = keyof typeof ARTWORK_ASSETS;
