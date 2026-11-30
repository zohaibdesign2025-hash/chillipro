import React from 'react';
import { Product, CollectionCategory, CollectionMeta, SwatchOption } from './catalog';
import { VANCE_PACKSHOTS, VANCE_EDITORIAL_VISUALS } from './vanceVisuals';

export type VanceFilterCategory =
  | 'Hot Sauces'
  | 'Mabooch'
  | 'Spices'
  | 'Achar';

export type VanceIntensity = 'Mild' | 'Hot' | 'Extreme' | 'Madness';
export type VanceHeelHeight = VanceIntensity;
export type VanceFilterColour =
  | 'Smoky'
  | 'Garlic'
  | 'Citrus'
  | 'Fruity'
  | 'Herbal'
  | 'Fiery';
export type VanceMaterial = 'Habanero' | 'Ghost Pepper' | 'Piri Piri' | 'Olives' | 'Crushed Chilli';

export interface VanceImageFocus {
  objectPosition: string;
  transformOrigin: string;
  scale: number;
}

export interface VanceFilterMeta {
  filterCategory: VanceFilterCategory;
  colours: VanceFilterColour[];
  sizes: string[];
  intensity: VanceIntensity;
  heelHeight: VanceIntensity;
  material: VanceMaterial;
  arabicName: string;
  heatDots: number; // 1 to 5
  statusTag?: string;
  ribbonTag?: string;
  compareAtPriceUsd?: number;
  isFeatured?: boolean;
  isBestSeller?: boolean;
  subtitle: string;
  subtitleAr: string;
  galleryImages: string[];
  imageFocus?: VanceImageFocus;
}

export const DR_CHILLI_SIZES = ['90 ml', '150 ml', '250 ml'] as const;
export const DR_CHILLI_INTENSITIES: VanceIntensity[] = [
  'Mild',
  'Hot',
  'Extreme',
  'Madness',
];

export function getVanceProductImageProps(
  productId: string,
  imageSrc?: string
): { className: string; style?: React.CSSProperties } {
  const isRealLineup =
    imageSrc === VANCE_EDITORIAL_VISUALS.realSaucesLineup ||
    imageSrc === VANCE_EDITORIAL_VISUALS.realJarsLineup;
  const meta = VANCE_PRODUCT_META[productId];

  if (isRealLineup && meta?.imageFocus) {
    return {
      className: 'object-cover',
      style: {
        objectPosition: meta.imageFocus.objectPosition,
        transformOrigin: meta.imageFocus.transformOrigin,
        transform: `scale(${meta.imageFocus.scale})`,
      },
    };
  }

  if (isRealLineup) {
    return {
      className: 'object-cover object-center',
      style: {
        transformOrigin: '50% 50%',
        transform: 'scale(1.25)',
      },
    };
  }

  if (
    imageSrc === VANCE_PACKSHOTS.prodBottleStudio ||
    imageSrc === VANCE_EDITORIAL_VISUALS.headerBanner
  ) {
    return { className: 'object-contain' };
  }

  return { className: 'object-cover object-center' };
}

export const VANCE_COLLECTION_META: Record<CollectionCategory, CollectionMeta> = {
  All: {
    slug: 'All',
    title: 'All Products — Hot Sauces, Mabooch, Spices & Achar',
    description:
      'Authentic Bahraini small-batch hot sauces (15 varieties), traditional Mabooch, aromatic chilli spices, and hand-packed Achar.',
  },
  'Bean bags': {
    slug: 'Bean bags',
    title: 'Extreme & Madness Collection',
    description:
      'High-voltage Ghost, Cobra, Volcano, and Madness Reaper recipes crafted for true heat seekers.',
  },
  Hammocks: {
    slug: 'Hammocks',
    title: 'Mild & Everyday Sauces',
    description:
      'Flavor-first Bahraini infusions — Lumi, Isbar Bahrini, Toot Baharain, Tamr Hindi, and Green Jalapeño.',
  },
  'Loungers & Daybeds': {
    slug: 'Loungers & Daybeds',
    title: 'Hot Sauces (15 Items)',
    description:
      'All 15 small-batch Dr. Chilli hot sauces across Mild, Hot, Extreme, and Madness intensities in 90 ml, 150 ml, and 250 ml bottles.',
  },
  'Outdoor lounge chairs': {
    slug: 'Outdoor lounge chairs',
    title: 'Achar',
    description:
      'Briny, bold Bahraini pickles and chili olives including Wanaseh, Mango Chilli Achar, and Spiced Lumi Achar.',
  },
  'Ottomans & footstools': {
    slug: 'Ottomans & footstools',
    title: 'Mabooch',
    description:
      'Traditional Bahraini crushed chilli Mabooch — Maabooch Shagra, Ala Kyfik, Green Chilli, and Madness Red.',
  },
  'Side Tables': {
    slug: 'Side Tables',
    title: 'Spices',
    description:
      'Sun-dried Bahraini chilli flakes, Shagra powder, smoked BBQ rubs, and Lumi chilli seasonings.',
  },
  Accessories: {
    slug: 'Accessories',
    title: 'Special Offers',
    description:
      'Limited-time special offer pricing on Dr. Chilli best sellers and signature Bahraini sauces.',
  },
};

function makeIntensitySwatch(intensity: VanceIntensity): SwatchOption {
  if (intensity === 'Mild') {
    return {
      name: 'Mild',
      hex: '#C9A24B',
      mill: 'Source',
      textureNote: 'Warm and friendly. Flavor-first heat for everyday meals.',
    };
  }
  if (intensity === 'Extreme') {
    return {
      name: 'Extreme',
      hex: '#FF5A1F',
      mill: 'Ostuni',
      textureNote: 'Serious volcanic kick crafted with smoked ghost and scorpion chillies.',
    };
  }
  if (intensity === 'Madness') {
    return {
      name: 'Madness',
      hex: '#141010',
      mill: 'Ostuni',
      textureNote: 'Maximum intensity reserve — handle with caution.',
    };
  }
  return {
    name: 'Hot',
    hex: '#D7191F',
    mill: 'Source',
    textureNote: 'Bold Bahraini chilli heat balanced with rich flavor.',
  };
}

const STANDARD_SIZES = ['90 ml', '150 ml', '250 ml'];

export const VANCE_PRODUCT_META: Record<string, VanceFilterMeta> = {
  // === 15 HOT SAUCES ===
  'dc-lumi': {
    filterCategory: 'Hot Sauces',
    colours: ['Citrus', 'Fruity'],
    sizes: STANDARD_SIZES,
    intensity: 'Mild',
    heelHeight: 'Mild',
    material: 'Habanero',
    arabicName: 'لومي',
    heatDots: 2,
    statusTag: 'Best Seller',
    ribbonTag: 'Best Seller · -17%',
    compareAtPriceUsd: 12.73, // ~BHD 4.800
    isFeatured: true,
    isBestSeller: true,
    subtitle: 'Mild · Bahraini Lime & Golden Chilli',
    subtitleAr: 'معتدل · نكهة اللومي البحريني المنعشة',
    galleryImages: [
      VANCE_PACKSHOTS.bottleLumi,
      VANCE_EDITORIAL_VISUALS.realSaucesLineup,
      VANCE_EDITORIAL_VISUALS.edMildHotKitchen,
    ],
  },
  'dc-isbar-bahrini': {
    filterCategory: 'Hot Sauces',
    colours: ['Fruity', 'Citrus'],
    sizes: STANDARD_SIZES,
    intensity: 'Mild',
    heelHeight: 'Mild',
    material: 'Habanero',
    arabicName: 'إصبار بحريني',
    heatDots: 2,
    statusTag: 'Popular',
    ribbonTag: 'Featured',
    isFeatured: true,
    isBestSeller: false,
    subtitle: 'Mild · Tangy Bahraini Tamarind Infusion',
    subtitleAr: 'معتدل · إصبار بحريني حامض وحار بلطف',
    galleryImages: [
      VANCE_EDITORIAL_VISUALS.realSaucesLineup,
      VANCE_EDITORIAL_VISUALS.edMildHotKitchen,
      VANCE_PACKSHOTS.prodBottleStudio,
    ],
    imageFocus: {
      objectPosition: '62% 28%',
      transformOrigin: '62% 28%',
      scale: 1.75,
    },
  },
  'dc-toot-bahrini': {
    filterCategory: 'Hot Sauces',
    colours: ['Fruity', 'Smoky'],
    sizes: STANDARD_SIZES,
    intensity: 'Mild',
    heelHeight: 'Mild',
    material: 'Habanero',
    arabicName: 'توت بحريني',
    heatDots: 1,
    statusTag: 'Special Offer',
    ribbonTag: 'Save 16%',
    compareAtPriceUsd: 13.26, // ~BHD 5.000
    isFeatured: true,
    isBestSeller: true,
    subtitle: 'Mild · Velvet Bahraini Mulberry & Gentle Spice',
    subtitleAr: 'معتدل · توت بحريني غني بلمسة فلفل لطيفة',
    galleryImages: [
      VANCE_PACKSHOTS.bottleTootBahrini,
      VANCE_EDITORIAL_VISUALS.realSaucesLineup,
      VANCE_EDITORIAL_VISUALS.edMildHotKitchen,
    ],
  },
  'dc-mango-tango': {
    filterCategory: 'Hot Sauces',
    colours: ['Fruity', 'Citrus', 'Fiery'],
    sizes: STANDARD_SIZES,
    intensity: 'Hot',
    heelHeight: 'Hot',
    material: 'Habanero',
    arabicName: 'مانجو تانجو',
    heatDots: 3,
    statusTag: 'Special Offer',
    ribbonTag: 'Best Seller · -19%',
    compareAtPriceUsd: 13.79, // ~BHD 5.200
    isFeatured: true,
    isBestSeller: true,
    subtitle: 'Hot · Sweet Mango & Orange Habanero',
    subtitleAr: 'حار · نكهة المانجو الاستوائي وفلفل الهابينيرو',
    galleryImages: [
      VANCE_PACKSHOTS.bottleMangoTango,
      VANCE_EDITORIAL_VISUALS.realSaucesLineup,
      VANCE_EDITORIAL_VISUALS.edMildHotKitchen,
    ],
  },
  'dc-tamr-hindi': {
    filterCategory: 'Hot Sauces',
    colours: ['Smoky', 'Fruity'],
    sizes: STANDARD_SIZES,
    intensity: 'Mild',
    heelHeight: 'Mild',
    material: 'Habanero',
    arabicName: 'تمر هندي',
    heatDots: 2,
    statusTag: 'Small Batch',
    ribbonTag: 'Mild Heat',
    subtitle: 'Mild · Roasted Tamarind & Warm Spices',
    subtitleAr: 'معتدل · تمر هندي أصيل بنكهة حارة خفيفة',
    galleryImages: [
      VANCE_EDITORIAL_VISUALS.realSaucesLineup,
      VANCE_EDITORIAL_VISUALS.edMildHotKitchen,
      VANCE_PACKSHOTS.prodBottleStudio,
    ],
    imageFocus: {
      objectPosition: '68% 69%',
      transformOrigin: '68% 69%',
      scale: 1.7,
    },
  },
  'dc-cayenne': {
    filterCategory: 'Hot Sauces',
    colours: ['Fiery', 'Garlic'],
    sizes: STANDARD_SIZES,
    intensity: 'Hot',
    heelHeight: 'Hot',
    material: 'Habanero',
    arabicName: 'كايين',
    heatDots: 3,
    statusTag: 'Hot',
    ribbonTag: 'Classic Hot',
    subtitle: 'Hot · Classic Crisp Red Cayenne Sauce',
    subtitleAr: 'حار · صلصة فلفل الكايين الأحمر الكلاسيكية',
    galleryImages: [
      VANCE_EDITORIAL_VISUALS.realSaucesLineup,
      VANCE_PACKSHOTS.prodBottleStudio,
      VANCE_EDITORIAL_VISUALS.edMildHotKitchen,
    ],
    imageFocus: {
      objectPosition: '31% 71%',
      transformOrigin: '31% 71%',
      scale: 1.7,
    },
  },
  'dc-red-habanero': {
    filterCategory: 'Hot Sauces',
    colours: ['Fiery', 'Citrus'],
    sizes: STANDARD_SIZES,
    intensity: 'Hot',
    heelHeight: 'Hot',
    material: 'Habanero',
    arabicName: 'الحمر',
    heatDots: 4,
    statusTag: 'Best Seller',
    ribbonTag: 'Best Seller · -18%',
    compareAtPriceUsd: 14.59, // ~BHD 5.500
    isFeatured: true,
    isBestSeller: true,
    subtitle: 'Hot · Classic Crimson Red Habanero',
    subtitleAr: 'حار · فلفل الهابينيرو الأحمر الكلاسيكي',
    galleryImages: [
      VANCE_PACKSHOTS.bottleRedHabanero,
      VANCE_EDITORIAL_VISUALS.edMildHotKitchen,
      VANCE_PACKSHOTS.prodBottleStudio,
    ],
  },
  'dc-piri-piri': {
    filterCategory: 'Hot Sauces',
    colours: ['Garlic', 'Citrus', 'Herbal'],
    sizes: STANDARD_SIZES,
    intensity: 'Hot',
    heelHeight: 'Hot',
    material: 'Piri Piri',
    arabicName: 'بيري بيري',
    heatDots: 3,
    statusTag: 'Hot',
    ribbonTag: 'Grill Pick',
    subtitle: 'Hot · Zesty Bird’s Eye & Roasted Garlic',
    subtitleAr: 'حار · فلفل بيري بيري والثوم المشوي',
    galleryImages: [
      VANCE_EDITORIAL_VISUALS.edMildHotKitchen,
      VANCE_PACKSHOTS.prodBottleStudio,
      VANCE_EDITORIAL_VISUALS.edChilliPaste,
    ],
  },
  'dc-green-jalapeno': {
    filterCategory: 'Hot Sauces',
    colours: ['Herbal', 'Citrus'],
    sizes: STANDARD_SIZES,
    intensity: 'Mild',
    heelHeight: 'Mild',
    material: 'Piri Piri',
    arabicName: 'هالابينو أخضر',
    heatDots: 2,
    statusTag: 'New',
    ribbonTag: 'New',
    subtitle: 'Mild · Fresh Green Jalapeño & Coriander',
    subtitleAr: 'معتدل · هالابينو أخضر طازج مع الكزبرة',
    galleryImages: [
      VANCE_PACKSHOTS.bottleLumi,
      VANCE_EDITORIAL_VISUALS.edMildHotKitchen,
    ],
  },
  'dc-smoked-chipotle': {
    filterCategory: 'Hot Sauces',
    colours: ['Smoky', 'Garlic'],
    sizes: STANDARD_SIZES,
    intensity: 'Hot',
    heelHeight: 'Hot',
    material: 'Habanero',
    arabicName: 'شيبوتلي مدخن',
    heatDots: 3,
    statusTag: 'Special Offer',
    ribbonTag: 'Save 15%',
    compareAtPriceUsd: 13.79, // ~BHD 5.200
    subtitle: 'Hot · Slow-Smoked Chipotle & Honey',
    subtitleAr: 'حار · فلفل شيبوتلي مدخن مع لمسة عسل',
    galleryImages: [
      VANCE_PACKSHOTS.prodBottleStudio,
      VANCE_EDITORIAL_VISUALS.edMildHotKitchen,
    ],
  },
  'dc-roasted-garlic': {
    filterCategory: 'Hot Sauces',
    colours: ['Garlic', 'Fiery'],
    sizes: STANDARD_SIZES,
    intensity: 'Hot',
    heelHeight: 'Hot',
    material: 'Piri Piri',
    arabicName: 'ثوم مشوي وفلفل',
    heatDots: 3,
    statusTag: 'Chef Pick',
    ribbonTag: 'Hot',
    subtitle: 'Hot · Confit Garlic & Crushed Red Chilli',
    subtitleAr: 'حار · ثوم مشوي مع الفلفل الأحمر المجروش',
    galleryImages: [
      VANCE_PACKSHOTS.bottleRedHabanero,
      VANCE_EDITORIAL_VISUALS.edMildHotKitchen,
    ],
  },
  'dc-ghost': {
    filterCategory: 'Hot Sauces',
    colours: ['Fiery', 'Smoky'],
    sizes: STANDARD_SIZES,
    intensity: 'Extreme',
    heelHeight: 'Extreme',
    material: 'Ghost Pepper',
    arabicName: 'شبح الفلفل',
    heatDots: 5,
    statusTag: 'Extreme',
    ribbonTag: 'Extreme · -15%',
    compareAtPriceUsd: 17.24, // ~BHD 6.500
    isBestSeller: true,
    subtitle: 'Extreme · Smoked Bhut Jolokia Prescription',
    subtitleAr: 'حار جداً · وصفة فلفل الشبح المدخن',
    galleryImages: [
      VANCE_EDITORIAL_VISUALS.heroCampaign,
      VANCE_EDITORIAL_VISUALS.edExtremeLava,
      VANCE_PACKSHOTS.prodBottleStudio,
    ],
  },
  'dc-cobra': {
    filterCategory: 'Hot Sauces',
    colours: ['Fiery', 'Garlic'],
    sizes: STANDARD_SIZES,
    intensity: 'Extreme',
    heelHeight: 'Extreme',
    material: 'Ghost Pepper',
    arabicName: 'كوبرا',
    heatDots: 5,
    statusTag: 'Extreme',
    ribbonTag: 'Extreme',
    subtitle: 'Extreme · Trinidad Scorpion Blend',
    subtitleAr: 'حار جداً · مزيج فلفل العقرب المركز',
    galleryImages: [
      VANCE_EDITORIAL_VISUALS.edExtremeLava,
      VANCE_EDITORIAL_VISUALS.heroCampaign,
      VANCE_PACKSHOTS.prodBottleStudio,
    ],
  },
  'dc-volcano': {
    filterCategory: 'Hot Sauces',
    colours: ['Smoky', 'Fiery'],
    sizes: STANDARD_SIZES,
    intensity: 'Extreme',
    heelHeight: 'Extreme',
    material: 'Ghost Pepper',
    arabicName: 'بركان',
    heatDots: 5,
    statusTag: 'Extreme',
    ribbonTag: 'Extreme',
    subtitle: 'Extreme · Triple Chilli Reserve',
    subtitleAr: 'حار جداً · خلطة الفلفل الثلاثية البركانية',
    galleryImages: [
      VANCE_EDITORIAL_VISUALS.edExtremeLava,
      VANCE_EDITORIAL_VISUALS.heroCampaign,
      VANCE_PACKSHOTS.prodBottleStudio,
    ],
  },
  'dc-madness-reaper': {
    filterCategory: 'Hot Sauces',
    colours: ['Fiery', 'Smoky'],
    sizes: STANDARD_SIZES,
    intensity: 'Madness',
    heelHeight: 'Madness',
    material: 'Ghost Pepper',
    arabicName: 'مادنس ريبر',
    heatDots: 5,
    statusTag: 'Madness Heat',
    ribbonTag: 'Madness · -17%',
    compareAtPriceUsd: 19.89, // ~BHD 7.500
    isFeatured: true,
    subtitle: 'Madness · Carolina Reaper Pure Fire',
    subtitleAr: 'جنوني · فلفل كارولينا ريبر بأقصى حرارة',
    galleryImages: [
      VANCE_EDITORIAL_VISUALS.heroCampaign,
      VANCE_EDITORIAL_VISUALS.edExtremeLava,
    ],
  },

  // === MABOOCH ===
  'dc-maabooch-shagra': {
    filterCategory: 'Mabooch',
    colours: ['Fiery', 'Garlic', 'Smoky'],
    sizes: STANDARD_SIZES,
    intensity: 'Extreme',
    heelHeight: 'Extreme',
    material: 'Crushed Chilli',
    arabicName: 'معبوج شقراء',
    heatDots: 5,
    statusTag: 'Best Seller',
    ribbonTag: 'Best Seller · -18%',
    compareAtPriceUsd: 14.59, // ~BHD 5.500
    isFeatured: true,
    isBestSeller: true,
    subtitle: 'Mabooch · Authentic Fiery Shagra Chilli',
    subtitleAr: 'معبوج شقراء · حرارة بحرينية أصلية لا تُقاوم',
    galleryImages: [
      VANCE_EDITORIAL_VISUALS.realJarsLineup,
      VANCE_EDITORIAL_VISUALS.edChilliPaste,
      VANCE_EDITORIAL_VISUALS.edMildHotKitchen,
    ],
    imageFocus: {
      objectPosition: '62% 76%',
      transformOrigin: '62% 76%',
      scale: 1.7,
    },
  },
  'dc-ala-kyfik': {
    filterCategory: 'Mabooch',
    colours: ['Smoky', 'Garlic', 'Fiery'],
    sizes: STANDARD_SIZES,
    intensity: 'Hot',
    heelHeight: 'Hot',
    material: 'Crushed Chilli',
    arabicName: 'معبوج على كيفك',
    heatDots: 4,
    statusTag: 'Best Seller',
    ribbonTag: 'Best Seller',
    isBestSeller: true,
    subtitle: 'Mabooch · House-Spiced Crushed Chilli Relish',
    subtitleAr: 'على كيفك · معجون فلفل مجروش بالتوابل الغنية',
    galleryImages: [
      VANCE_EDITORIAL_VISUALS.realJarsLineup,
      VANCE_EDITORIAL_VISUALS.edChilliPaste,
      VANCE_EDITORIAL_VISUALS.edMildHotKitchen,
    ],
    imageFocus: {
      objectPosition: '30% 51%',
      transformOrigin: '30% 51%',
      scale: 1.7,
    },
  },
  'dc-green-mabooch': {
    filterCategory: 'Mabooch',
    colours: ['Herbal', 'Garlic'],
    sizes: STANDARD_SIZES,
    intensity: 'Hot',
    heelHeight: 'Hot',
    material: 'Crushed Chilli',
    arabicName: 'معبوج أخضر',
    heatDots: 3,
    statusTag: 'Small Batch',
    ribbonTag: 'Fresh Batch',
    subtitle: 'Mabooch · Crushed Green Chilli & Coriander',
    subtitleAr: 'معبوج أخضر · فلفل أخضر طازج بالكزبرة والثوم',
    galleryImages: [
      VANCE_EDITORIAL_VISUALS.edChilliPaste,
      VANCE_EDITORIAL_VISUALS.realJarsLineup,
    ],
  },
  'dc-madness-mabooch': {
    filterCategory: 'Mabooch',
    colours: ['Fiery', 'Smoky'],
    sizes: STANDARD_SIZES,
    intensity: 'Madness',
    heelHeight: 'Madness',
    material: 'Crushed Chilli',
    arabicName: 'معبوج مادنس',
    heatDots: 5,
    statusTag: 'Madness',
    ribbonTag: 'Madness · -15%',
    compareAtPriceUsd: 15.38, // ~BHD 5.800
    subtitle: 'Mabooch · Extra-Fiery Shagra & Reaper Jar',
    subtitleAr: 'معبوج مادنس · خلطة الفلفل الأكثر حرارة',
    galleryImages: [
      VANCE_EDITORIAL_VISUALS.edChilliPaste,
      VANCE_EDITORIAL_VISUALS.edExtremeLava,
    ],
  },

  // === SPICES ===
  'dc-bahraini-chilli-flakes': {
    filterCategory: 'Spices',
    colours: ['Fiery', 'Smoky'],
    sizes: STANDARD_SIZES,
    intensity: 'Hot',
    heelHeight: 'Hot',
    material: 'Crushed Chilli',
    arabicName: 'رقائق الفلفل البحريني',
    heatDots: 4,
    statusTag: 'Special Offer',
    ribbonTag: 'Save 20%',
    compareAtPriceUsd: 10.61, // ~BHD 4.000
    isFeatured: true,
    subtitle: 'Spices · Sun-Dried Crushed Red Chilli Flakes',
    subtitleAr: 'توابل · رقائق الفلفل الأحمر المجفف بالشمس',
    galleryImages: [
      VANCE_EDITORIAL_VISUALS.edChilliPaste,
      VANCE_EDITORIAL_VISUALS.edMildHotKitchen,
    ],
  },
  'dc-shagra-powder': {
    filterCategory: 'Spices',
    colours: ['Fiery'],
    sizes: STANDARD_SIZES,
    intensity: 'Extreme',
    heelHeight: 'Extreme',
    material: 'Crushed Chilli',
    arabicName: 'بودرة فلفل شقراء',
    heatDots: 5,
    statusTag: 'Pure Spice',
    ribbonTag: 'Extreme',
    subtitle: 'Spices · Fine Ground Shagra Chilli Powder',
    subtitleAr: 'توابل · مسحوق فلفل شقراء البحريني الأصلي',
    galleryImages: [
      VANCE_EDITORIAL_VISUALS.edExtremeLava,
      VANCE_EDITORIAL_VISUALS.edChilliPaste,
    ],
  },
  'dc-smoked-grill-rub': {
    filterCategory: 'Spices',
    colours: ['Smoky', 'Garlic'],
    sizes: STANDARD_SIZES,
    intensity: 'Hot',
    heelHeight: 'Hot',
    material: 'Crushed Chilli',
    arabicName: 'بهارات الشواء المدخنة',
    heatDots: 3,
    statusTag: 'Best Seller',
    ribbonTag: 'Best Seller',
    isBestSeller: true,
    subtitle: 'Spices · Smoked Paprika, Chilli & Garlic Rub',
    subtitleAr: 'توابل · خلطة التوابل المدخنة للمشويات',
    galleryImages: [
      VANCE_EDITORIAL_VISUALS.edMildHotKitchen,
      VANCE_EDITORIAL_VISUALS.edChilliPaste,
    ],
  },
  'dc-garlic-lime-spice': {
    filterCategory: 'Spices',
    colours: ['Citrus', 'Garlic'],
    sizes: STANDARD_SIZES,
    intensity: 'Mild',
    heelHeight: 'Mild',
    material: 'Crushed Chilli',
    arabicName: 'تتبيلة اللومي والفلفل',
    heatDots: 2,
    statusTag: 'Mild',
    ribbonTag: 'Everyday',
    subtitle: 'Spices · Dried Black Lumi & Mild Chilli Blend',
    subtitleAr: 'توابل · خلطة اللومي الأسود والفلفل المعتدل',
    galleryImages: [
      VANCE_EDITORIAL_VISUALS.edMildHotKitchen,
      VANCE_EDITORIAL_VISUALS.realSaucesLineup,
    ],
  },

  // === ACHAR ===
  'dc-wanaseh': {
    filterCategory: 'Achar',
    colours: ['Herbal', 'Garlic', 'Citrus'],
    sizes: STANDARD_SIZES,
    intensity: 'Hot',
    heelHeight: 'Hot',
    material: 'Olives',
    arabicName: 'أجار زيتون وناسة',
    heatDots: 3,
    statusTag: 'Best Seller',
    ribbonTag: 'Best Seller · -16%',
    compareAtPriceUsd: 15.38, // ~BHD 5.800
    isFeatured: true,
    isBestSeller: true,
    subtitle: 'Achar · Crushed Green Olives & Red Chillies',
    subtitleAr: 'وناسة · زيتون أخضر متبل بالثوم والفلفل الحار',
    galleryImages: [
      VANCE_EDITORIAL_VISUALS.realJarsLineup,
      VANCE_EDITORIAL_VISUALS.edChiliOlives,
      VANCE_EDITORIAL_VISUALS.edChiliOlivesEditorial,
    ],
    imageFocus: {
      objectPosition: '68% 30%',
      transformOrigin: '68% 30%',
      scale: 1.7,
    },
  },
  'dc-mango-achar': {
    filterCategory: 'Achar',
    colours: ['Fruity', 'Fiery'],
    sizes: STANDARD_SIZES,
    intensity: 'Hot',
    heelHeight: 'Hot',
    material: 'Olives',
    arabicName: 'أجار مانجو حار',
    heatDots: 4,
    statusTag: 'Traditional',
    ribbonTag: 'Hot',
    subtitle: 'Achar · Spiced Green Mango Pickle in Mustard Oil',
    subtitleAr: 'أجار مانجو · مخلل المانجو الأخضر بالتوابل الحارة',
    galleryImages: [
      VANCE_EDITORIAL_VISUALS.edChiliOlivesEditorial,
      VANCE_EDITORIAL_VISUALS.edChiliOlives,
    ],
  },
  'dc-lemon-achar': {
    filterCategory: 'Achar',
    colours: ['Citrus', 'Herbal'],
    sizes: STANDARD_SIZES,
    intensity: 'Mild',
    heelHeight: 'Mild',
    material: 'Olives',
    arabicName: 'أجار ليمون وفلفل',
    heatDots: 2,
    statusTag: 'Special Offer',
    ribbonTag: 'Save 16%',
    compareAtPriceUsd: 13.26, // ~BHD 5.000
    subtitle: 'Achar · Preserved Bahraini Lemon & Green Chilli',
    subtitleAr: 'أجار ليمون · ليمون بحريني مخلل مع الفلفل',
    galleryImages: [
      VANCE_EDITORIAL_VISUALS.edChiliOlives,
      VANCE_EDITORIAL_VISUALS.edChiliOlivesEditorial,
    ],
  },
  'dc-mixed-veg-achar': {
    filterCategory: 'Achar',
    colours: ['Fiery', 'Garlic'],
    sizes: STANDARD_SIZES,
    intensity: 'Extreme',
    heelHeight: 'Extreme',
    material: 'Olives',
    arabicName: 'أجار مشكل حار جداً',
    heatDots: 5,
    statusTag: 'Extreme',
    ribbonTag: 'Extreme',
    subtitle: 'Achar · Mixed Bahraini Pickled Vegetables & Chillies',
    subtitleAr: 'أجار مشكل · خضار مخللة مع فلفل حار جداً',
    galleryImages: [
      VANCE_EDITORIAL_VISUALS.edChiliOlivesEditorial,
      VANCE_EDITORIAL_VISUALS.realJarsLineup,
    ],
  },
};

interface VanceProductSeed {
  id: string;
  name: string;
  category: Exclude<CollectionCategory, 'All'>;
  collection: string;
  priceUsd: number;
  image: string;
  description: string;
  dimensions: string;
  materials: string[];
  variants: string[];
  swatches: SwatchOption[];
  pairsWithIds: string[];
}

const VANCE_SEEDS: VanceProductSeed[] = [
  // 15 HOT SAUCES
  {
    id: 'dc-lumi',
    name: 'Lumi',
    category: 'Loungers & Daybeds',
    collection: 'Hot Sauces',
    priceUsd: 10.61, // BHD 4.000
    image: VANCE_PACKSHOTS.bottleLumi,
    description:
      'Bright Bahraini citrus and zesty yellow chillies crafted into our signature golden Mild bottle. Warm, tangy, and uplifting over grilled fish, machboos, and fries.',
    dimensions: 'Available in 90 ml / 150 ml / 250 ml · Intensity: Mild',
    materials: ['Bahraini Lime (Lumi)', 'Golden Chilli', 'Sea Salt & Garlic'],
    variants: STANDARD_SIZES,
    swatches: [makeIntensitySwatch('Mild')],
    pairsWithIds: ['dc-wanaseh', 'dc-toot-bahrini'],
  },
  {
    id: 'dc-isbar-bahrini',
    name: 'Isbar Bahrini',
    category: 'Loungers & Daybeds',
    collection: 'Hot Sauces',
    priceUsd: 11.14, // BHD 4.200
    image: VANCE_EDITORIAL_VISUALS.realSaucesLineup,
    description:
      'Our ruby-crimson Bahraini specialty blending tangy tart isbar tamarind fruit with aromatic herbs and gentle pepper warmth.',
    dimensions: 'Available in 90 ml / 150 ml / 250 ml · Intensity: Mild',
    materials: ['Bahraini Isbar Tamarind', 'Red Chilli', 'Aromatic Spices'],
    variants: STANDARD_SIZES,
    swatches: [makeIntensitySwatch('Mild')],
    pairsWithIds: ['dc-lumi', 'dc-ala-kyfik'],
  },
  {
    id: 'dc-toot-bahrini',
    name: 'Toot Baharain',
    category: 'Loungers & Daybeds',
    collection: 'Hot Sauces',
    priceUsd: 11.14, // BHD 4.200
    image: VANCE_PACKSHOTS.bottleTootBahrini,
    description:
      'Deep, velvety Bahraini mulberry infused with mild chillies for a rich sweet-savory glaze that shines on grilled meats, halloumi, and wings.',
    dimensions: 'Available in 90 ml / 150 ml / 250 ml · Intensity: Mild',
    materials: ['Bahraini Mulberry (Toot)', 'Mild Chilli', 'Balsamic Reduction'],
    variants: STANDARD_SIZES,
    swatches: [makeIntensitySwatch('Mild')],
    pairsWithIds: ['dc-mango-tango', 'dc-lumi'],
  },
  {
    id: 'dc-mango-tango',
    name: 'Mango Tango',
    category: 'Loungers & Daybeds',
    collection: 'Hot Sauces',
    priceUsd: 11.14, // BHD 4.200
    image: VANCE_PACKSHOTS.bottleMangoTango,
    description:
      'Sun-ripened mango paired with vibrant orange habanero peppers for a fiery tropical rush — sweet upfront with a lively habanero finish.',
    dimensions: 'Available in 90 ml / 150 ml / 250 ml · Intensity: Hot',
    materials: ['Ripe Mango', 'Orange Habanero', 'Fresh Citrus'],
    variants: STANDARD_SIZES,
    swatches: [makeIntensitySwatch('Hot')],
    pairsWithIds: ['dc-lumi', 'dc-red-habanero'],
  },
  {
    id: 'dc-tamr-hindi',
    name: 'Tamr Hindi',
    category: 'Loungers & Daybeds',
    collection: 'Hot Sauces',
    priceUsd: 10.61, // BHD 4.000
    image: VANCE_EDITORIAL_VISUALS.realSaucesLineup,
    description:
      'Rich, dark roasted tamarind simmered with Bahraini cumin, coriander, and gentle chilli kick. Made for shawarma wraps, kebabs, and street-food favorites.',
    dimensions: 'Available in 90 ml / 150 ml / 250 ml · Intensity: Mild',
    materials: ['Dark Tamarind Pulp', 'Toasted Cumin', 'Warm Red Chilli'],
    variants: STANDARD_SIZES,
    swatches: [makeIntensitySwatch('Mild')],
    pairsWithIds: ['dc-ala-kyfik', 'dc-cayenne'],
  },
  {
    id: 'dc-cayenne',
    name: 'Cayenne',
    category: 'Loungers & Daybeds',
    collection: 'Hot Sauces',
    priceUsd: 11.41, // BHD 4.300
    image: VANCE_EDITORIAL_VISUALS.realSaucesLineup,
    description:
      'Vibrant crimson red cayenne peppers slow-aged with crisp vinegar and roasted garlic. Clean, fiery kick with classic everyday versatility.',
    dimensions: 'Available in 90 ml / 150 ml / 250 ml · Intensity: Hot',
    materials: ['Aged Red Cayenne Peppers', 'Roasted Garlic', 'Natural Vinegar'],
    variants: STANDARD_SIZES,
    swatches: [makeIntensitySwatch('Hot')],
    pairsWithIds: ['dc-maabooch-shagra', 'dc-wanaseh'],
  },
  {
    id: 'dc-red-habanero',
    name: 'Red Habanero',
    category: 'Loungers & Daybeds',
    collection: 'Hot Sauces',
    priceUsd: 11.94, // BHD 4.500
    image: VANCE_PACKSHOTS.bottleRedHabanero,
    description:
      'Small-batch red habanero blended with sun-dried chillies, crushed red pepper spice, and sea salt. Serious kick while keeping rich crimson flavor front and center.',
    dimensions: 'Available in 90 ml / 150 ml / 250 ml · Intensity: Hot',
    materials: ['Fresh Red Habanero', 'Sun-Dried Chillies', 'Apple Cider Vinegar'],
    variants: STANDARD_SIZES,
    swatches: [makeIntensitySwatch('Hot')],
    pairsWithIds: ['dc-mango-tango', 'dc-lumi'],
  },
  {
    id: 'dc-piri-piri',
    name: 'Piri Piri',
    category: 'Loungers & Daybeds',
    collection: 'Hot Sauces',
    priceUsd: 11.14, // BHD 4.200
    image: VANCE_EDITORIAL_VISUALS.edMildHotKitchen,
    description:
      'Vibrant crushed bird’s eye chillies blended with sun-ripened lemon juice, oregano, and toasted garlic. Made for charcoal-grilled chicken.',
    dimensions: 'Available in 90 ml / 150 ml / 250 ml · Intensity: Hot',
    materials: ['African Bird’s Eye Chilli', 'Fresh Lemon', 'Oregano & Garlic'],
    variants: STANDARD_SIZES,
    swatches: [makeIntensitySwatch('Hot')],
    pairsWithIds: ['dc-cayenne', 'dc-wanaseh'],
  },
  {
    id: 'dc-green-jalapeno',
    name: 'Green Jalapeño',
    category: 'Loungers & Daybeds',
    collection: 'Hot Sauces',
    priceUsd: 10.08, // BHD 3.800
    image: VANCE_PACKSHOTS.bottleLumi,
    description:
      'Crisp garden-fresh green jalapeños blended with fresh coriander, garlic, and lime juice for tacos, wraps, and breakfast eggs.',
    dimensions: 'Available in 90 ml / 150 ml / 250 ml · Intensity: Mild',
    materials: ['Green Jalapeño', 'Fresh Coriander', 'Lime Juice'],
    variants: STANDARD_SIZES,
    swatches: [makeIntensitySwatch('Mild')],
    pairsWithIds: ['dc-lumi', 'dc-wanaseh'],
  },
  {
    id: 'dc-smoked-chipotle',
    name: 'Smoked Chipotle',
    category: 'Loungers & Daybeds',
    collection: 'Hot Sauces',
    priceUsd: 11.67, // BHD 4.400
    image: VANCE_PACKSHOTS.prodBottleStudio,
    description:
      'Rich wood-smoked chipotle peppers simmered with roasted garlic and natural spices for burgers, wings, and brisket.',
    dimensions: 'Available in 90 ml / 150 ml / 250 ml · Intensity: Hot',
    materials: ['Smoked Chipotle', 'Roasted Garlic', 'Natural Vinegar'],
    variants: STANDARD_SIZES,
    swatches: [makeIntensitySwatch('Hot')],
    pairsWithIds: ['dc-smoked-grill-rub', 'dc-red-habanero'],
  },
  {
    id: 'dc-roasted-garlic',
    name: 'Roasted Garlic Chilli',
    category: 'Loungers & Daybeds',
    collection: 'Hot Sauces',
    priceUsd: 11.14, // BHD 4.200
    image: VANCE_PACKSHOTS.bottleRedHabanero,
    description:
      'Slow-roasted golden garlic cloves whipped into a bold crimson chilli sauce for shawarma, fries, and rice bowls.',
    dimensions: 'Available in 90 ml / 150 ml / 250 ml · Intensity: Hot',
    materials: ['Roasted Garlic Confit', 'Red Chillies', 'Sea Salt'],
    variants: STANDARD_SIZES,
    swatches: [makeIntensitySwatch('Hot')],
    pairsWithIds: ['dc-piri-piri', 'dc-ala-kyfik'],
  },
  {
    id: 'dc-ghost',
    name: 'Ghost',
    category: 'Loungers & Daybeds',
    collection: 'Hot Sauces',
    priceUsd: 14.59, // BHD 5.500
    image: VANCE_EDITORIAL_VISUALS.heroCampaign,
    description:
      'Crafted with slow-smoked Bhut Jolokia ghost peppers and dark molasses notes. Not for the faint-hearted — deep, lingering volcanic warmth.',
    dimensions: 'Available in 90 ml / 150 ml / 250 ml · Intensity: Extreme',
    materials: ['Bhut Jolokia Ghost Pepper', 'Smoked Paprika', 'Charred Shallot'],
    variants: STANDARD_SIZES,
    swatches: [makeIntensitySwatch('Extreme')],
    pairsWithIds: ['dc-cobra', 'dc-volcano'],
  },
  {
    id: 'dc-cobra',
    name: 'Cobra',
    category: 'Loungers & Daybeds',
    collection: 'Hot Sauces',
    priceUsd: 15.38, // BHD 5.800
    image: VANCE_EDITORIAL_VISUALS.edExtremeLava,
    description:
      'Fast-striking Trinidad Scorpion chilli balanced with black peppercorn and roasted cumin. Prescribed strictly for seasoned heat seekers.',
    dimensions: 'Available in 90 ml / 150 ml / 250 ml · Intensity: Extreme',
    materials: ['Trinidad Scorpion Chilli', 'Cracked Black Pepper', 'Roasted Cumin'],
    variants: STANDARD_SIZES,
    swatches: [makeIntensitySwatch('Extreme')],
    pairsWithIds: ['dc-ghost', 'dc-volcano'],
  },
  {
    id: 'dc-volcano',
    name: 'Volcano',
    category: 'Loungers & Daybeds',
    collection: 'Hot Sauces',
    priceUsd: 15.92, // BHD 6.000
    image: VANCE_EDITORIAL_VISUALS.edExtremeLava,
    description:
      'Our high-voltage Extreme reserve. A triple-chilli blend of Carolina Reaper, Ghost, and smoked habanero.',
    dimensions: 'Available in 90 ml / 150 ml / 250 ml · Intensity: Extreme',
    materials: ['Carolina Reaper', 'Ghost Pepper', 'Smoked Habanero'],
    variants: STANDARD_SIZES,
    swatches: [makeIntensitySwatch('Extreme')],
    pairsWithIds: ['dc-ghost', 'dc-maabooch-shagra'],
  },
  {
    id: 'dc-madness-reaper',
    name: 'Madness Reaper',
    category: 'Loungers & Daybeds',
    collection: 'Hot Sauces',
    priceUsd: 16.45, // BHD 6.200
    image: VANCE_EDITORIAL_VISUALS.heroCampaign,
    description:
      'Our fiercest Madness-tier bottle made with pure Carolina Reaper chillies and scorched aromatics. One drop transforms the whole pot.',
    dimensions: 'Available in 90 ml / 150 ml / 250 ml · Intensity: Madness',
    materials: ['Carolina Reaper', 'Scorpion Pepper', 'Charred Garlic'],
    variants: STANDARD_SIZES,
    swatches: [makeIntensitySwatch('Madness')],
    pairsWithIds: ['dc-madness-mabooch', 'dc-ghost'],
  },

  // MABOOCH
  {
    id: 'dc-maabooch-shagra',
    name: 'Maabooch Shagra',
    category: 'Ottomans & footstools',
    collection: 'Mabooch',
    priceUsd: 11.94, // BHD 4.500
    image: VANCE_EDITORIAL_VISUALS.realJarsLineup,
    description:
      'Fiery orange-red Bahraini shagra chilli maabooch prepared in small batches with pure oil, pickled aromatics, and bold heat.',
    dimensions: 'Available in 90 ml / 150 ml / 250 ml · Intensity: Extreme',
    materials: ['Shagra Red Chillies', 'Pure Olive Oil', 'Toasted Coriander & Garlic'],
    variants: STANDARD_SIZES,
    swatches: [makeIntensitySwatch('Extreme')],
    pairsWithIds: ['dc-wanaseh', 'dc-ala-kyfik'],
  },
  {
    id: 'dc-ala-kyfik',
    name: 'Ala Kyfik',
    category: 'Ottomans & footstools',
    collection: 'Mabooch',
    priceUsd: 10.61, // BHD 4.000
    image: VANCE_EDITORIAL_VISUALS.realJarsLineup,
    description:
      'The secret behind every great dish — coarse-crushed red chillies, sun-dried spices, and garlic confit. Spoon over eggs, grills, or warm bread.',
    dimensions: 'Available in 90 ml / 150 ml / 250 ml · Intensity: Hot',
    materials: ['Sun-Dried Crushed Chillies', 'Roasted Garlic', 'Bahraini Spice Blend'],
    variants: STANDARD_SIZES,
    swatches: [makeIntensitySwatch('Hot')],
    pairsWithIds: ['dc-wanaseh', 'dc-maabooch-shagra'],
  },
  {
    id: 'dc-green-mabooch',
    name: 'Green Chilli Mabooch',
    category: 'Ottomans & footstools',
    collection: 'Mabooch',
    priceUsd: 11.14, // BHD 4.200
    image: VANCE_EDITORIAL_VISUALS.edChilliPaste,
    description:
      'Fresh crushed green chillies infused with Bahraini herbs, roasted garlic, and cold-pressed olive oil.',
    dimensions: 'Available in 90 ml / 150 ml / 250 ml · Intensity: Hot',
    materials: ['Green Chillies', 'Fresh Herbs', 'Olive Oil'],
    variants: STANDARD_SIZES,
    swatches: [makeIntensitySwatch('Hot')],
    pairsWithIds: ['dc-maabooch-shagra', 'dc-lumi'],
  },
  {
    id: 'dc-madness-mabooch',
    name: 'Madness Red Mabooch',
    category: 'Ottomans & footstools',
    collection: 'Mabooch',
    priceUsd: 13.00, // BHD 4.900
    image: VANCE_EDITORIAL_VISUALS.edChilliPaste,
    description:
      'Ultra-fiery Bahraini mabooch fortified with Carolina Reaper and Shagra chillies for true spice champions.',
    dimensions: 'Available in 90 ml / 150 ml / 250 ml · Intensity: Madness',
    materials: ['Shagra Chillies', 'Carolina Reaper', 'Pure Olive Oil'],
    variants: STANDARD_SIZES,
    swatches: [makeIntensitySwatch('Madness')],
    pairsWithIds: ['dc-madness-reaper', 'dc-maabooch-shagra'],
  },

  // SPICES
  {
    id: 'dc-bahraini-chilli-flakes',
    name: 'Bahraini Crushed Chilli Flakes',
    category: 'Side Tables',
    collection: 'Spices',
    priceUsd: 8.49, // BHD 3.200
    image: VANCE_EDITORIAL_VISUALS.edChilliPaste,
    description:
      'Sun-dried whole red chillies coarsely crushed to release rich aroma and clean heat over pizza, pasta, grills, and eggs.',
    dimensions: 'Available in 90 ml / 150 ml / 250 ml · Intensity: Hot',
    materials: ['Sun-Dried Red Chillies', 'Crushed Chilli Seeds'],
    variants: STANDARD_SIZES,
    swatches: [makeIntensitySwatch('Hot')],
    pairsWithIds: ['dc-smoked-grill-rub', 'dc-lumi'],
  },
  {
    id: 'dc-shagra-powder',
    name: 'Shagra Chilli Spice Powder',
    category: 'Side Tables',
    collection: 'Spices',
    priceUsd: 9.28, // BHD 3.500
    image: VANCE_EDITORIAL_VISUALS.edExtremeLava,
    description:
      'Stone-ground Bahraini Shagra chilli powder with deep crimson color and intense heat for marinades and stews.',
    dimensions: 'Available in 90 ml / 150 ml / 250 ml · Intensity: Extreme',
    materials: ['100% Ground Shagra Chillies'],
    variants: STANDARD_SIZES,
    swatches: [makeIntensitySwatch('Extreme')],
    pairsWithIds: ['dc-maabooch-shagra', 'dc-bahraini-chilli-flakes'],
  },
  {
    id: 'dc-smoked-grill-rub',
    name: 'Smoked Chilli BBQ Rub',
    category: 'Side Tables',
    collection: 'Spices',
    priceUsd: 9.81, // BHD 3.700
    image: VANCE_EDITORIAL_VISUALS.edMildHotKitchen,
    description:
      'Bold blend of smoked paprika, crushed chilli, roasted garlic, and cracked black pepper built for charcoal grilling.',
    dimensions: 'Available in 90 ml / 150 ml / 250 ml · Intensity: Hot',
    materials: ['Smoked Paprika', 'Crushed Chilli', 'Garlic & Black Pepper'],
    variants: STANDARD_SIZES,
    swatches: [makeIntensitySwatch('Hot')],
    pairsWithIds: ['dc-piri-piri', 'dc-smoked-chipotle'],
  },
  {
    id: 'dc-garlic-lime-spice',
    name: 'Lumi & Chilli Seasoning',
    category: 'Side Tables',
    collection: 'Spices',
    priceUsd: 8.49, // BHD 3.200
    image: VANCE_EDITORIAL_VISUALS.edMildHotKitchen,
    description:
      'Aromatic Bahraini dried black lime ground with mild red chilli and sea salt — effortless zing on seafood, fries, and rice.',
    dimensions: 'Available in 90 ml / 150 ml / 250 ml · Intensity: Mild',
    materials: ['Bahraini Dried Lumi', 'Mild Red Chilli', 'Sea Salt'],
    variants: STANDARD_SIZES,
    swatches: [makeIntensitySwatch('Mild')],
    pairsWithIds: ['dc-lumi', 'dc-wanaseh'],
  },

  // ACHAR
  {
    id: 'dc-wanaseh',
    name: 'Wanaseh Chili Olives',
    category: 'Outdoor lounge chairs',
    collection: 'Achar',
    priceUsd: 13.00, // BHD 4.900
    image: VANCE_EDITORIAL_VISUALS.realJarsLineup,
    description:
      'Briny, bold and addictive. Hand-crushed green olives marinated in extra virgin olive oil with green chillies, garlic, lemon zest, and thyme.',
    dimensions: 'Available in 90 ml / 150 ml / 250 ml · Intensity: Hot',
    materials: ['Crushed Green Olives', 'Fresh Green Chilli', 'Cold-Pressed Olive Oil'],
    variants: STANDARD_SIZES,
    swatches: [makeIntensitySwatch('Hot')],
    pairsWithIds: ['dc-ala-kyfik', 'dc-maabooch-shagra'],
  },
  {
    id: 'dc-mango-achar',
    name: 'Mango Chilli Achar',
    category: 'Outdoor lounge chairs',
    collection: 'Achar',
    priceUsd: 11.41, // BHD 4.300
    image: VANCE_EDITORIAL_VISUALS.edChiliOlivesEditorial,
    description:
      'Traditional Bahraini green mango pickle cured with mustard seeds, fenugreek, turmeric, and fiery red chillies.',
    dimensions: 'Available in 90 ml / 150 ml / 250 ml · Intensity: Hot',
    materials: ['Green Mango', 'Red Chillies', 'Bahraini Pickling Spices'],
    variants: STANDARD_SIZES,
    swatches: [makeIntensitySwatch('Hot')],
    pairsWithIds: ['dc-wanaseh', 'dc-maabooch-shagra'],
  },
  {
    id: 'dc-lemon-achar',
    name: 'Spiced Lumi Achar',
    category: 'Outdoor lounge chairs',
    collection: 'Achar',
    priceUsd: 11.14, // BHD 4.200
    image: VANCE_EDITORIAL_VISUALS.edChiliOlives,
    description:
      'Tangy preserved Bahraini lemons cured with whole green chillies, fennel seeds, and aromatic oil.',
    dimensions: 'Available in 90 ml / 150 ml / 250 ml · Intensity: Mild',
    materials: ['Bahraini Lemon', 'Green Chillies', 'Pickling Herbs'],
    variants: STANDARD_SIZES,
    swatches: [makeIntensitySwatch('Mild')],
    pairsWithIds: ['dc-lumi', 'dc-wanaseh'],
  },
  {
    id: 'dc-mixed-veg-achar',
    name: 'Mixed Fiery Achar',
    category: 'Outdoor lounge chairs',
    collection: 'Achar',
    priceUsd: 12.20, // BHD 4.600
    image: VANCE_EDITORIAL_VISUALS.edChiliOlivesEditorial,
    description:
      'Crunchy cauliflower, carrot, garlic cloves, and fiery red chillies cured in spiced pickling oil.',
    dimensions: 'Available in 90 ml / 150 ml / 250 ml · Intensity: Extreme',
    materials: ['Mixed Pickled Vegetables', 'Red Chillies', 'Garlic & Mustard Oil'],
    variants: STANDARD_SIZES,
    swatches: [makeIntensitySwatch('Extreme')],
    pairsWithIds: ['dc-maabooch-shagra', 'dc-wanaseh'],
  },
];

export const VANCE_PRODUCTS: Product[] = VANCE_SEEDS.map((seed) => {
  const meta = VANCE_PRODUCT_META[seed.id];
  return {
    id: seed.id,
    name: seed.name,
    collection: seed.collection,
    fabricMill: 'Dr. Chilli Bahrain',
    category: seed.category,
    subType: meta?.filterCategory || 'Hot Sauces',
    usage: 'Indoor',
    texture: 'Woven Linen',
    loungeStyle: 'Structured',
    priceUsd: seed.priceUsd,
    isNew: meta?.statusTag === 'Best Seller' || meta?.statusTag === 'New' || meta?.statusTag === 'Special Offer',
    image: seed.image,
    gallery: meta?.galleryImages || [seed.image],
    swatches: seed.swatches,
    extraSwatchesCount: 0,
    variants: seed.variants,
    dimensionsFront: { width: seed.dimensions, height: meta?.intensity || 'Hot' },
    dimensionsSide: { length: meta?.material || 'Real Chillies', height: meta?.subtitle || seed.collection },
    bullets: [
      meta?.subtitle || seed.collection,
      'Small-batch crafted in Bahrain with 100% real chillies',
      'Same-day & next-day local delivery across Bahrain',
    ],
    headlineDescription: meta?.subtitle || seed.collection,
    extendedDescription: seed.description,
    description: seed.description,
    materials: seed.materials,
    pairsWithIds: seed.pairsWithIds,
  };
});
