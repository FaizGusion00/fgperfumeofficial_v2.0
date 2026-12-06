import { FragranceProduct, BrandConfig } from '../types/fragrance.ts';

export const INITIAL_BRAND_CONFIG: BrandConfig = {
  brandName: 'FGPerfume',
  parentCompany: 'FG Universal Empire',
  country: 'Malaysia',
  whatsappNumber: '601153604570', // Official customer concierge (+60 11-5360 4570)
  officialEmail: 'sales.fgperfume@gmail.com',
  instagramHandle: '@fgperfume.my',
  logoUrl: null,
};

export const FRAGRANCES: FragranceProduct[] = [
  {
    id: 'ice-nova',
    slug: 'ice-nova',
    name: 'Ice Nova',
    subtitle: 'Signature Masculine Extrait',
    category: 'Masculine',
    collection: 'Signature Duo',
    tagline: 'A sharp, magnetic freshness forged for the modern connoisseur.',
    description:
      'Engineered with meticulous precision, Ice Nova captures the sensation of sub-zero clarity meeting intense, magnetic warmth. Housed in a bespoke 30ml fluted obsidian glass flacon with a brushed black-and-gold cap and accompanied by a collector’s geometric presentation box.',
    olfactiveFamily: 'Aromatic Crisp Woody',
    pricePlaceholderText: 'RM 49.99',
    defaultPriceMYR: 49.99,
    originalPriceMYR: 89.90,
    promoLabel: 'Promosi Khas Hingga Akhir Januari 2027',
    promoEndDate: '31 Januari 2027',
    variants: [
      {
        size: '30ml Extrait de Parfum',
        priceMYR: 49.99,
        originalPriceMYR: 89.90,
      },
    ],
    notes: {
      top: ['Frosted Bergamot', 'Glacial Juniper', 'Crushed Pink Peppercorn'],
      heart: ['Silver Fir Needle', 'Crisp Lavender', 'Clean Mineral Amber'],
      base: ['Cedarwood Smoke', 'Nordic Moss', 'Clean Magnetic Musk'],
      isVerified: true,
    },
    atmosphereTone: {
      accent: '#d4af37',
      border: 'rgba(212, 175, 55, 0.35)',
      gradient: 'from-[#141210] via-[#1a1815] to-[#0c0b0a]',
      tagBg: 'rgba(212, 175, 55, 0.12)',
      textAccent: '#fef08a',
    },
    imagePlaceholder: {
      silhouetteType: 'masculine-angular',
      bottleColor: '#181614',
      labelColor: '#fef08a',
      accentLight: '#d4af37',
    },
    customImageUrl: '/assets/aistudio/fgmen_v2.0_6661412e.jpg',
  },
  {
    id: 'royal-musc',
    slug: 'royal-musc',
    name: 'Royal Musc',
    subtitle: 'Signature Feminine Extrait',
    category: 'Feminine',
    collection: 'Signature Duo',
    tagline: 'An aura of quiet opulence, soft sensual musk, and timeless grace.',
    description:
      'Sensual, intimate, and unmistakably refined. Royal Musc weaves delicate powdery floral whispers with a warm, velvety cocoon of white musk. Presented in a 30ml frosted blush glass flacon crowned with a sculptural spherical alabaster cap and a luxury ribboned presentation gift box.',
    olfactiveFamily: 'Soft Floral Velvet Musk',
    pricePlaceholderText: 'RM 49.99',
    defaultPriceMYR: 49.99,
    originalPriceMYR: 89.90,
    promoLabel: 'Promosi Khas Hingga Akhir Januari 2027',
    promoEndDate: '31 Januari 2027',
    variants: [
      {
        size: '30ml Extrait de Parfum',
        priceMYR: 49.99,
        originalPriceMYR: 89.90,
      },
    ],
    notes: {
      top: ['Petal Dew Accord', 'Sparkling Neroli', 'White Peach Skin'],
      heart: ['Powdery Iris Root', 'Damask Rose Petals', 'Velvet Heliotrope'],
      base: ['Noble White Musc', 'Creamy Sandalwood', 'Soft Ambergris'],
      isVerified: true,
    },
    atmosphereTone: {
      accent: '#e0a996',
      border: 'rgba(224, 169, 150, 0.35)',
      gradient: 'from-[#1c1412] via-[#241a17] to-[#120d0b]',
      tagBg: 'rgba(224, 169, 150, 0.12)',
      textAccent: '#fecdd3',
    },
    imagePlaceholder: {
      silhouetteType: 'feminine-curved',
      bottleColor: '#2b1c19',
      labelColor: '#ffe4e6',
      accentLight: '#fb7185',
    },
    customImageUrl: '/assets/aistudio/fglady_v2.0_6cd7b580.jpg',
  },
];
