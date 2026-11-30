export type CurrencyCode = 'BHD' | 'USD' | 'AUD' | 'NZD' | 'EUR' | 'GBP' | 'SGD';

export interface CurrencyConfig {
  code: CurrencyCode;
  label: string;
  rate: number;
  symbol: string;
}

export const CURRENCIES: CurrencyConfig[] = [
  { code: 'BHD', label: 'Bahrain: BHD', rate: 0.377, symbol: 'BHD ' },
  { code: 'USD', label: 'United States: USD', rate: 1, symbol: '$' },
  { code: 'EUR', label: 'Europe: EUR', rate: 0.92, symbol: '€' },
  { code: 'GBP', label: 'United Kingdom: GBP', rate: 0.79, symbol: '£' },
];

export const AC_DEFAULT_CURRENCY: CurrencyConfig = {
  code: 'GBP',
  label: 'United Kingdom: GBP',
  rate: 0.79,
  symbol: '£',
};

export const KALEIDO_DEFAULT_CURRENCY: CurrencyConfig = {
  code: 'SGD',
  label: 'Singapore: SGD',
  rate: 1.34,
  symbol: 'S$',
};

export const VANCE_DEFAULT_CURRENCY: CurrencyConfig = {
  code: 'BHD',
  label: 'Bahrain (BHD)',
  rate: 0.377,
  symbol: 'BHD ',
};

export function formatPrice(usdAmount: number, currency: CurrencyConfig, showDecimals = false): string {
  const converted = usdAmount * currency.rate;
  if (currency.code === 'BHD') {
    const formattedBhd = converted.toLocaleString('en-US', {
      minimumFractionDigits: 3,
      maximumFractionDigits: 3,
    });
    return `${currency.symbol}${formattedBhd}`;
  }
  const formatted = showDecimals
    ? converted.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
    : Math.round(converted).toLocaleString('en-US');
  return `${currency.symbol}${formatted}`;
}

export interface SwatchOption {
  name: string;
  hex: string;
  mill: 'Source' | 'Ostuni';
  textureNote: string;
}

export type CollectionCategory =
  | 'All'
  | 'Bean bags'
  | 'Hammocks'
  | 'Loungers & Daybeds'
  | 'Outdoor lounge chairs'
  | 'Ottomans & footstools'
  | 'Side Tables'
  | 'Accessories';

export interface CollectionMeta {
  slug: CollectionCategory;
  title: string;
  description: string;
}

export const COLLECTION_META: Record<CollectionCategory, CollectionMeta> = {
  All: {
    slug: 'All',
    title: 'All Prescriptions — Hot Sauces, Olives & Pastes',
    description:
      'Authentic Bahraini small-batch hot sauces (Lumi, Isbar Bahrini, Toot Baharain, Mango Tango, Tamr Hindi, Cayenne), Wanaseh chili olives, and Ala Kyfik & Maabooch Shagra pastes.',
  },
  'Bean bags': {
    slug: 'Bean bags',
    title: 'Extreme Collection',
    description:
      'Maabooch Shagra, Ghost, Cobra, and Volcano — high-voltage small-batch sauces and pastes with a reputation to match.',
  },
  Hammocks: {
    slug: 'Hammocks',
    title: 'Mild Collection',
    description:
      'Warm and friendly. Flavor first — Lumi, Isbar Bahrini, Toot Baharain, Mango Tango, and Tamr Hindi crafted for everyday drizzling.',
  },
  'Loungers & Daybeds': {
    slug: 'Loungers & Daybeds',
    title: 'Hot Sauces',
    description:
      'From signature Bahraini Mild infusions like Lumi & Isbar Bahrini to classic Cayenne, Red Habanero, and Piri Piri.',
  },
  'Outdoor lounge chairs': {
    slug: 'Outdoor lounge chairs',
    title: 'Chili Olives (Wanaseh)',
    description:
      'Briny, bold and addictive. Wanaseh hand-packed green olives marinated with sliced red chillies, garlic, and aromatic herbs.',
  },
  'Ottomans & footstools': {
    slug: 'Ottomans & footstools',
    title: 'Chilli Pastes (Ala Kyfik & Maabooch)',
    description:
      'The secret behind every great dish — Ala Kyfik crushed pepper relish and fiery Maabooch Shagra sealed under our red lid.',
  },
  'Side Tables': {
    slug: 'Side Tables',
    title: 'Prescription Gift Sets',
    description:
      'Curated multi-bottle tasting boxes, signature trios, and Dare Kits packaged for spice lovers across Bahrain.',
  },
  Accessories: {
    slug: 'Accessories',
    title: 'Mini Trio & Add-Ons',
    description:
      'Pocket heat samplers, prescription tasting notes, and artisan jar refills.',
  },
};

export interface Product {
  id: string;
  name: string;
  collection: string;
  fabricMill: string;
  category: Exclude<CollectionCategory, 'All'>;
  subType: string;
  usage: 'Indoor & Outdoor' | 'Outdoor' | 'Indoor';
  texture: 'Bouclé' | 'Woven Linen' | 'Canvas Weave' | 'Hardwood';
  loungeStyle: 'Structured' | 'Reclined' | 'Horizontal' | 'Companion';
  priceUsd: number;
  compareAtUsd?: number;
  giftBadge?: string;
  dosageTop?: string;
  dosageMain?: string;
  discountBadge?: string;
  rating?: number;
  reviewCount?: number;
  isNew?: boolean;
  image: string;
  gallery: string[];
  swatches: SwatchOption[];
  extraSwatchesCount: number;
  timberOption?: string;
  variants: string[];
  dimensionsFront: { width: string; height: string };
  dimensionsSide: { length: string; height: string };
  bullets: string[];
  headlineDescription: string;
  extendedDescription: string;
  description: string;
  materials: string[];
  pairsWithIds: string[];
}

export const IMAGES = {
  heroTerrace: '/assets/aistudio/header_images_8215fe27.png',
  heroCollectionBanner: '/assets/aistudio/Dr._Chilli_Premium_Sauce_Collection_c0fcdff2.png',
  categoryBeanbag: '/assets/aistudio/Lumi_bahrain_b0309fcd.png',
  categoryHammock: '/assets/aistudio/Toot_bahrain_d68fe6d2.png',
  slideshowDaybed: '/assets/aistudio/Screenshot_53_d11ec09a.png',
  productTajHammock: '/assets/aistudio/Mango_tango_1517aeeb.png',
  productKyotoBeanbag: '/assets/aistudio/tomar_bahrain_0a46ac6d.png',
  productSolaceChair: '/assets/aistudio/image_0734a37e.png',
  editorialSanctuary: '/assets/aistudio/image_94c8d69b.png',
  realJarsLineup: '/assets/aistudio/image_741a2bef.png',
};

const COMMON_SWATCHES: SwatchOption[] = [
  { name: 'Garlic', hex: '#EBE7DF', mill: 'Ostuni', textureNote: 'Soft chalk linen bouclé' },
  { name: 'Lead Chine', hex: '#63605A', mill: 'Ostuni', textureNote: 'Weathered coastal charcoal' },
  { name: 'Warm Taupe', hex: '#9A8E7D', mill: 'Ostuni', textureNote: 'Earthy mélange weave' },
  { name: 'Coastal Indigo', hex: '#2B3E52', mill: 'Ostuni', textureNote: 'Deep marine slate' },
  { name: 'Natural Canvas', hex: '#D3C9B8', mill: 'Source', textureNote: 'Classic architectural oat' },
  { name: 'Sage Mist', hex: '#7C8575', mill: 'Source', textureNote: 'Muted olive botanical' },
  { name: 'Espresso', hex: '#49413A', mill: 'Source', textureNote: 'Rich roasted umber' },
  { name: 'Sandstone', hex: '#C4B399', mill: 'Source', textureNote: 'Warm travertine beige' },
];

export const PRODUCTS: Product[] = [
  {
    id: 'laze-daybed-standard',
    name: 'Daybed',
    collection: 'LAZE COLLECTION',
    fabricMill: 'OSTUNI BY MOKUM®',
    category: 'Loungers & Daybeds',
    subType: 'DAYBED',
    usage: 'Indoor & Outdoor',
    texture: 'Bouclé',
    loungeStyle: 'Horizontal',
    priceUsd: 5195,
    isNew: true,
    image: IMAGES.slideshowDaybed,
    gallery: [IMAGES.slideshowDaybed, IMAGES.heroTerrace, IMAGES.editorialSanctuary],
    swatches: COMMON_SWATCHES,
    extraSwatchesCount: 6,
    timberOption: 'Kwila',
    variants: ['Standard', 'Low Profile'],
    dimensionsFront: { width: '875 / 34', height: '455 / 18' },
    dimensionsSide: { length: '2105 / 83', height: '310 / 12' },
    bullets: [
      'Dual foam layers for optimum comfort',
      'Removable covers for easy cleaning',
      'Enduring hardwood and outdoor textiles',
      'Available in two height configurations',
      '5 Year Warranty & Lifetime Guarantee',
    ],
    headlineDescription:
      'This generously proportioned daybed is a celebration of relaxed outdoor living - perfectly proportioned for stretching out solo.',
    extendedDescription:
      'The dual-layer outdoor foam squab delivers the perfect balance of architectural support and sink-in softness, wrapped in weather-defying European textiles.',
    description:
      'The Laze daybed offers uncompromised resilience and generous proportions for resort-style lounging at home. Enduring comfort meets timeless design.',
    materials: [
      'FSC-certified solid Kwila hardwood plinth',
      'Quick-dry dual-density reticulated outdoor foam',
      'Solution-dyed Ostuni by Mokum® / Source by Sunbrella® cover',
    ],
    pairsWithIds: ['kora-side-table', 'kora-side-table-low'],
  },
  {
    id: 'laze-daybed-low',
    name: 'Daybed - low',
    collection: 'LAZE COLLECTION',
    fabricMill: 'SOURCE BY SUNBRELLA®',
    category: 'Loungers & Daybeds',
    subType: 'DAYBED - LOW',
    usage: 'Outdoor',
    texture: 'Woven Linen',
    loungeStyle: 'Horizontal',
    priceUsd: 4595,
    isNew: true,
    image: IMAGES.heroTerrace,
    gallery: [IMAGES.heroTerrace, IMAGES.slideshowDaybed, IMAGES.categoryHammock],
    swatches: COMMON_SWATCHES,
    extraSwatchesCount: 5,
    timberOption: 'Kwila',
    variants: ['Low Profile', 'Standard'],
    dimensionsFront: { width: '875 / 34', height: '380 / 15' },
    dimensionsSide: { length: '2105 / 83', height: '240 / 9.5' },
    bullets: [
      'Low architectural ground-level silhouette',
      'Removable zip-off performance linen covers',
      'Marine-oiled Kwila hardwood frame',
      'Quick-drainage ventilated base',
      '5 Year Warranty & 30-Day Home Trial',
    ],
    headlineDescription:
      'Ground-level proportions designed to anchor poolside decks and minimalist coastal courtyards.',
    extendedDescription:
      'Engineered with quick-dry marine cores so afternoon rain passes straight through without compromising plush interior comfort.',
    description:
      'Laze outdoor daybeds offer uncompromised resilience and generous proportions for resort-style lounging at home. Available in standard and low.',
    materials: [
      '100% solution-dyed Sunbrella® performance linen',
      'Dual-density reticulated fast-drainage foam',
      'Recessed marine-sealed hardwood base',
    ],
    pairsWithIds: ['kora-side-table-low', 'kora-side-table'],
  },
  {
    id: 'taj-hammock-single',
    name: 'Free-standing hammock - single',
    collection: 'TAJ COLLECTION',
    fabricMill: 'OSTUNI BY MOKUM®',
    category: 'Hammocks',
    subType: 'SINGLE HAMMOCK',
    usage: 'Outdoor',
    texture: 'Woven Linen',
    loungeStyle: 'Reclined',
    priceUsd: 4990,
    image: IMAGES.productTajHammock,
    gallery: [IMAGES.productTajHammock, IMAGES.categoryHammock, IMAGES.heroTerrace],
    swatches: COMMON_SWATCHES,
    extraSwatchesCount: 6,
    timberOption: 'Kwila',
    variants: ['Standard Stand', 'With Quilted Bolster'],
    dimensionsFront: { width: '1250 / 49', height: '1350 / 53' },
    dimensionsSide: { length: '3850 / 151', height: '1350 / 53' },
    bullets: [
      'Laminated solid Kwila hardwood beam arc',
      '316 marine-grade stainless rigging shackles',
      'Tailored breathable sling with quilted headrest',
      'No trees or structural posts required',
      '5 Year Warranty & Lifetime Guarantee',
    ],
    headlineDescription:
      'Sculptural curvature suspended in solid hardwood—inviting weightless pause on any terrace or lawn.',
    extendedDescription:
      'Precision CNC-bent timber laminations join stainless marine hardware to deliver effortless sway and architectural presence.',
    description:
      'Sculptural curves crafted from sustainably harvested Kwila timber meet marine-grade sling tailoring for weightless outdoor pause.',
    materials: [
      'FSC-certified solid Kwila hardwood beam arc',
      'Marine-grade 316 stainless steel rigging hardware',
      'Solution-dyed Mokum weather-resistant sling',
    ],
    pairsWithIds: ['kora-side-table-low', 'kora-side-table'],
  },
  {
    id: 'kyoto-beanbag-xl',
    name: 'Bean bag - XL',
    collection: 'KYOTO COLLECTION',
    fabricMill: 'GROUNDED BY JAMES DUNLOP®',
    category: 'Bean bags',
    subType: 'XL LOUNGER',
    usage: 'Indoor & Outdoor',
    texture: 'Canvas Weave',
    loungeStyle: 'Structured',
    priceUsd: 885,
    image: IMAGES.productKyotoBeanbag,
    gallery: [IMAGES.productKyotoBeanbag, IMAGES.categoryBeanbag, IMAGES.editorialSanctuary],
    swatches: COMMON_SWATCHES,
    extraSwatchesCount: 4,
    variants: ['Standard Fill', 'Chair + Matching Ottoman'],
    dimensionsFront: { width: '950 / 37', height: '820 / 32' },
    dimensionsSide: { length: '1150 / 45', height: '820 / 32' },
    bullets: [
      'Internal architectural baffling preserves upright back support',
      'High-UV, mildew-resistant James Dunlop weave',
      'Breathable inner mesh liner with safety-locking YKK zips',
      'Double-stitched piped tailoring',
      '5 Year Warranty',
    ],
    headlineDescription:
      'Structured architectural tailoring elevates the classic bean bag into an ergonomic low-slung lounger.',
    extendedDescription:
      'Designed to move effortlessly between fireside living spaces and sunlit poolside travertine.',
    description:
      'Structured architectural tailoring elevates the classic bean bag into a supportive, low-slung lounger engineered for coastal terraces.',
    materials: [
      'High-UV, mildew-resistant James Dunlop architectural weave',
      'Breathable inner mesh liner with safety-locking YKK zips',
      'Double-stitched piped seams for enduring form retention',
    ],
    pairsWithIds: ['kyoto-ottoman', 'kora-side-table-low'],
  },
  {
    id: 'solace-lounge-chair',
    name: 'Outdoor lounge chair',
    collection: 'SOLACE COLLECTION',
    fabricMill: 'OSTUNI BY MOKUM®',
    category: 'Outdoor lounge chairs',
    subType: 'LOUNGE CHAIR',
    usage: 'Indoor & Outdoor',
    texture: 'Bouclé',
    loungeStyle: 'Structured',
    priceUsd: 3695,
    isNew: true,
    image: IMAGES.productSolaceChair,
    gallery: [IMAGES.productSolaceChair, IMAGES.editorialSanctuary, IMAGES.categoryBeanbag],
    swatches: COMMON_SWATCHES,
    extraSwatchesCount: 6,
    timberOption: 'Kwila',
    variants: ['Single Lounge Chair', 'Lounge Chair + Ottoman'],
    dimensionsFront: { width: '920 / 36', height: '740 / 29' },
    dimensionsSide: { length: '960 / 38', height: '740 / 29' },
    bullets: [
      'Hand-turned solid Kwila cylindrical armrests',
      'Deep plush marine-grade reticulated foam cushions',
      'Powder-coated architectural aluminum underframe',
      'Removable weatherproof bouclé covers',
      '5 Year Warranty',
    ],
    headlineDescription:
      'Turned timber cylinders cradle deep Italian outdoor bouclé for effortless architectural warmth.',
    extendedDescription:
      'Proportionally generous yet visually light, the Solace lounge chair anchors covered verandas and contemporary interiors alike.',
    description:
      'Turned solid hardwood armrests embrace quick-dry reticulated foam cushions upholstered in tactile Italian outdoor bouclé.',
    materials: [
      'Hand-oiled solid Kwila architectural frame',
      'Quick-dry open-cell marine foam core',
      'Removable weatherproof Mokum® tailored covers',
    ],
    pairsWithIds: ['kora-side-table', 'kora-side-table-low'],
  },
  {
    id: 'tulum-beanbag-chair',
    name: 'Bean bag - chair',
    collection: 'TULUM COLLECTION',
    fabricMill: 'FONTAINE BY ZEPEL®',
    category: 'Bean bags',
    subType: 'CHAIR',
    usage: 'Indoor & Outdoor',
    texture: 'Woven Linen',
    loungeStyle: 'Structured',
    priceUsd: 645,
    image: IMAGES.categoryBeanbag,
    gallery: [IMAGES.categoryBeanbag, IMAGES.productKyotoBeanbag, IMAGES.editorialSanctuary],
    swatches: COMMON_SWATCHES,
    extraSwatchesCount: 6,
    variants: ['Chair Only', 'Chair + Footstool'],
    dimensionsFront: { width: '850 / 33', height: '780 / 31' },
    dimensionsSide: { length: '950 / 37', height: '780 / 31' },
    bullets: [
      'Tailored side handle for effortless portability',
      'Zepel® FibreGuard stain-resistant outdoor weave',
      'Reinforced base panel for stone & timber decks',
      'Includes matching lumbar throw cushion',
      '5 Year Warranty',
    ],
    headlineDescription:
      'Compact architectural proportions with a reclined lumbar cradle for terrace-to-garden lounging.',
    extendedDescription:
      'Tailored side grab handles let you follow the afternoon sun across patios, decks, and lawn spaces.',
    description:
      'Compact architectural proportions with a reclined lumbar cradle and wide tailored handle for effortless terrace-to-poolside movement.',
    materials: [
      'Zepel® FibreGuard stain-resistant outdoor textile',
      'Reinforced base panel for stone & timber decks',
      '5-year seam and fade guarantee',
    ],
    pairsWithIds: ['kyoto-ottoman', 'kora-side-table-low'],
  },
  {
    id: 'isla-hammock-double',
    name: 'Free-standing hammock - double',
    collection: 'ISLA COLLECTION',
    fabricMill: 'OSTUNI BY MOKUM®',
    category: 'Hammocks',
    subType: 'DOUBLE HAMMOCK',
    usage: 'Outdoor',
    texture: 'Woven Linen',
    loungeStyle: 'Reclined',
    priceUsd: 5490,
    image: IMAGES.categoryHammock,
    gallery: [IMAGES.categoryHammock, IMAGES.productTajHammock, IMAGES.heroTerrace],
    swatches: COMMON_SWATCHES,
    extraSwatchesCount: 5,
    timberOption: 'Kwila',
    variants: ['Double Stand', 'Double Stand + Pillow Pair'],
    dimensionsFront: { width: '1550 / 61', height: '1400 / 55' },
    dimensionsSide: { length: '4100 / 161', height: '1400 / 55' },
    bullets: [
      'Extra-wide double sling for shared lounging',
      'Laminated marine-oiled Kwila structural beam',
      '316 stainless shackles & marine rope cleats',
      'Includes matching quilted head bolster',
      '5 Year Warranty',
    ],
    headlineDescription:
      'Built for shared stillness—generous double-breadth woven sling suspended across laminated Kwila.',
    extendedDescription:
      'Engineered to hold up to 280 kg effortlessly with zero sway creak and enduring coastal hardware.',
    description:
      'Built for shared stillness. Wide double-breadth woven sling suspended effortlessly across a sweeping laminated hardwood arc.',
    materials: [
      'Laminated marine-oiled Kwila structural beam',
      '316 stainless shackles and woven marine rope cleats',
      'Includes matching quilted outdoor head bolster',
    ],
    pairsWithIds: ['kora-side-table', 'kora-side-table-low'],
  },
  {
    id: 'kyoto-ottoman',
    name: 'Bean bag ottoman',
    collection: 'KYOTO COLLECTION',
    fabricMill: 'GROUNDED BY JAMES DUNLOP®',
    category: 'Ottomans & footstools',
    subType: 'OTTOMAN',
    usage: 'Indoor & Outdoor',
    texture: 'Canvas Weave',
    loungeStyle: 'Companion',
    priceUsd: 645,
    image: IMAGES.categoryBeanbag,
    gallery: [IMAGES.categoryBeanbag, IMAGES.productKyotoBeanbag],
    swatches: COMMON_SWATCHES,
    extraSwatchesCount: 4,
    variants: ['Standard Ottoman', 'Low Footstool'],
    dimensionsFront: { width: '720 / 28', height: '380 / 15' },
    dimensionsSide: { length: '720 / 28', height: '380 / 15' },
    bullets: [
      'Structured cylindrical silhouette doubles as extra seating',
      'Weather-resistant piping and breathable liner',
      'Pairs seamlessly with Kyoto & Tulum loungers',
      '5 Year Warranty',
    ],
    headlineDescription:
      'Cylindrical companion pouf tailored to extend leg support or offer casual perimeter seating.',
    extendedDescription:
      'Constructed with dense supportive fill so it keeps its crisp drum geometry year after year.',
    description:
      'Cylindrical companion ottoman designed to pair with our Kyoto and Tulum loungers or serve as architectural occasional seating.',
    materials: [
      'James Dunlop® high-UV outdoor upholstery',
      'Double-piped perimeter seams',
      'Safety-locking child-safe zipper',
    ],
    pairsWithIds: ['kyoto-beanbag-xl', 'tulum-beanbag-chair'],
  },
  {
    id: 'kora-side-table',
    name: 'Side table',
    collection: 'LAZE COLLECTION',
    fabricMill: 'SOLID KWILA HARDWOOD',
    category: 'Side Tables',
    subType: 'STANDARD TABLE',
    usage: 'Indoor & Outdoor',
    texture: 'Hardwood',
    loungeStyle: 'Companion',
    priceUsd: 995,
    image: IMAGES.productSolaceChair,
    gallery: [IMAGES.productSolaceChair, IMAGES.slideshowDaybed],
    swatches: [
      { name: 'Kwila', hex: '#7C583B', mill: 'Source', textureNote: 'Hand-oiled solid Kwila' },
      { name: 'Weathered Teak', hex: '#9D8E7B', mill: 'Source', textureNote: 'Aged silvered patina' },
    ],
    extraSwatchesCount: 1,
    timberOption: 'Kwila',
    variants: ['Standard Height (45cm)', 'Low Height (32cm)'],
    dimensionsFront: { width: '520 / 20', height: '450 / 18' },
    dimensionsSide: { length: '520 / 20', height: '450 / 18' },
    bullets: [
      'Solid sustainably harvested Kwila joinery',
      'Penetrating UV-stabilized marine oil finish',
      'Concealed stainless leveling feet',
      '5 Year Structural Warranty',
    ],
    headlineDescription:
      'Solid hardwood companion table proportioned for morning coffee, books, and evening lanterns.',
    extendedDescription:
      'Crafted from the same Kwila timber batch as our Laze daybeds and Solace lounge chairs for seamless tonal harmony.',
    description:
      'Turned solid timber companion piece sculpted to rest beside low daybeds, bean bag chairs, and sun loungers.',
    materials: [
      'Single-origin sustainably harvested hardwood',
      'Natural penetrating marine oil finish',
      'Concealed stainless leveling glides',
    ],
    pairsWithIds: ['laze-daybed-standard', 'solace-lounge-chair'],
  },
  {
    id: 'kora-side-table-low',
    name: 'Side table - Low',
    collection: 'LAZE COLLECTION',
    fabricMill: 'SOLID KWILA HARDWOOD',
    category: 'Side Tables',
    subType: 'LOW TABLE',
    usage: 'Indoor & Outdoor',
    texture: 'Hardwood',
    loungeStyle: 'Companion',
    priceUsd: 945,
    image: IMAGES.slideshowDaybed,
    gallery: [IMAGES.slideshowDaybed, IMAGES.heroTerrace],
    swatches: [
      { name: 'Kwila', hex: '#7C583B', mill: 'Source', textureNote: 'Hand-oiled solid Kwila' },
      { name: 'Weathered Teak', hex: '#9D8E7B', mill: 'Source', textureNote: 'Aged silvered patina' },
    ],
    extraSwatchesCount: 1,
    timberOption: 'Kwila',
    variants: ['Low Height (32cm)'],
    dimensionsFront: { width: '520 / 20', height: '320 / 12.5' },
    dimensionsSide: { length: '520 / 20', height: '320 / 12.5' },
    bullets: [
      'Low architectural profile tailored for Daybed - low & bean bags',
      'Solid Kwila hardwood construction',
      '5 Year Warranty',
    ],
    headlineDescription:
      'Ground-hugging timber plinth sized specifically for low daybeds and structured bean bags.',
    extendedDescription:
      'Minimal joinery with softly radiused edges that feel warm under bare hands.',
    description:
      'Low-profile solid Kwila plinth designed to pair seamlessly with Laze low daybeds and Kyoto bean bags.',
    materials: [
      'FSC-certified solid Kwila timber',
      'Penetrating marine oil coating',
    ],
    pairsWithIds: ['laze-daybed-low', 'kyoto-beanbag-xl'],
  },
  {
    id: 'laze-outdoor-bolster',
    name: 'Architectural bolster cushion',
    collection: 'LAZE COLLECTION',
    fabricMill: 'OSTUNI BY MOKUM®',
    category: 'Accessories',
    subType: 'BOLSTER CUSHION',
    usage: 'Indoor & Outdoor',
    texture: 'Bouclé',
    loungeStyle: 'Companion',
    priceUsd: 295,
    image: IMAGES.slideshowDaybed,
    gallery: [IMAGES.slideshowDaybed, IMAGES.heroTerrace],
    swatches: COMMON_SWATCHES,
    extraSwatchesCount: 6,
    variants: ['Cylindrical Bolster (80cm)'],
    dimensionsFront: { width: '800 / 31.5', height: '220 / 8.7' },
    dimensionsSide: { length: '220 / 8.7', height: '220 / 8.7' },
    bullets: [
      'Weighted non-slip cylinder for daybeds & loungers',
      'Removable machine-washable Ostuni bouclé cover',
      'Quick-dry reticulated marine foam core',
      '5 Year Warranty',
    ],
    headlineDescription:
      'Cylindrical lumbar and head support tailored to match every fabric mill in our material library.',
    extendedDescription:
      'Zip-off weatherproof outer tailoring hides an open-cell marine core that sheds summer showers effortlessly.',
    description:
      'Weighted cylindrical bolster cushion tailored in Ostuni by Mokum® and Source by Sunbrella® marine textiles.',
    materials: [
      'Solution-dyed outdoor bouclé weave',
      'Concealed marine YKK zipper',
    ],
    pairsWithIds: ['laze-daybed-standard', 'solace-lounge-chair'],
  },
];

export interface CategoryShowcase {
  id: string;
  tabLabel: string;
  collectionSlug: string;
  description: string;
  ctaLabel: string;
  image: string;
}

export const CATEGORY_SHOWCASES: CategoryShowcase[] = [
  {
    id: 'hot-sauces',
    tabLabel: 'Hot Sauces',
    collectionSlug: 'Loungers & Daybeds',
    description:
      'Small-batch Bahraini hot sauces led by authentic flavor—from tangy Lumi and Isbar Bahrini to bright Mango Tango, Red Habanero, and smoky Piri Piri.',
    ctaLabel: 'Shop Hot Sauces',
    image: IMAGES.slideshowDaybed,
  },
  {
    id: 'mild-collection',
    tabLabel: 'Mild Collection',
    collectionSlug: 'Hammocks',
    description:
      'Warm, approachable everyday favorites crafted for the whole table. Citrus, mulberry, tamarind, and tropical mango balanced with a smooth chili finish.',
    ctaLabel: 'Shop Mild Tier',
    image: IMAGES.categoryBeanbag,
  },
  {
    id: 'chili-olives',
    tabLabel: 'Chili Olives',
    collectionSlug: 'Outdoor lounge chairs',
    description:
      'Briny, bold, and addictive. Wanaseh hand-packed olives infused with sliced fresh red chillies, aromatic herbs, and slow-cured Bahraini spice.',
    ctaLabel: 'Shop Chili Olives',
    image: IMAGES.productSolaceChair,
  },
  {
    id: 'chilli-pastes',
    tabLabel: 'Chilli Pastes',
    collectionSlug: 'Ottomans & footstools',
    description:
      'Sealed under our signature red lid—Ala Kyfik crushed pepper relish and fiery Maabooch Shagra crafted to transform machboos, grills, and breakfast eggs.',
    ctaLabel: 'Shop Chilli Pastes',
    image: IMAGES.realJarsLineup,
  },
  {
    id: 'extreme-collection',
    tabLabel: 'Extreme Heat',
    collectionSlug: 'Bean bags',
    description:
      'Reserved for fearless spice seekers. High-voltage Ghost, Cobra, and Volcano bottles blended for serious scoville intensity without sacrificing rich depth.',
    ctaLabel: 'Shop Extreme Heat',
    image: IMAGES.productKyotoBeanbag,
  },
];

export interface StoryTab {
  id: 'story' | 'process' | 'materials';
  label: string;
  headline: string;
  paragraphs: string[];
  details: string[];
}

export const STORY_TABS: StoryTab[] = [
  {
    id: 'story',
    label: 'Our Story',
    headline: 'Born in Bahrain with a single prescription: Spice Up Your Life.',
    paragraphs: [
      'Dr. Chilli began in Bahrain with a simple philosophy: heat should elevate every bite, never overpower it. Every woozy glass bottle and red-lid jar starts with sun-ripened chillies, local citrus, mulberries, and tamarind blended in small batches.',
      'From everyday Mild drips like Lumi and Toot Baharain to our daring Extreme editions, each label carries our signature heartbeat line—our promise of vibrant, authentic flavor.',
    ],
    details: ['Small-Batch Crafted in Bahrain', '100% Real Chillies & Botanicals', 'Same-Day Local Delivery'],
  },
  {
    id: 'process',
    label: 'Small-Batch Craft',
    headline: 'Slow infusion, cold-packed freshness, and zero artificial fillers.',
    paragraphs: [
      'Every bottle of Lumi, Mango Tango, and Red Habanero is simmered and balanced by hand to preserve bright fruit acidity and crisp chilli aromatics.',
      'Our Wanaseh Chili Olives, Ala Kyfik, and Maabooch Shagra are packed fresh into signature red-lid glass jars so herbs, garlic, and pepper oils mature naturally.',
    ],
    details: ['Hand-Bottled & Sealed', 'Gold, Red & Black Heat Tiers', 'Zero Artificial Preservatives'],
  },
  {
    id: 'materials',
    label: 'Ingredients & Heat',
    headline: 'Three calibrated heat levels designed for every Bahraini table.',
    paragraphs: [
      'Choose Gold-band Mild bottles for everyday drizzling over machboos and shawarma, Chilli Red Hot blends for serious kick, or Fire-accented Extreme bottles for pure scoville thrill.',
      'Need custom catering supply or wholesale cases across Manama, Riffa, or Muharraq? Reach our kitchen directly on +973 37727227 or +973 77989999.',
    ],
    details: ['Mild · Gold Tier', 'Hot · Chilli Red Tier', 'Extreme · Fire Tier'],
  },
];

export interface Testimonial {
  publication: string;
  quote: string;
  context: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    publication: 'BAHRAIN FOODIES',
    quote: 'Lumi and Wanaseh Chili Olives have become permanent fixtures on our family dining table.',
    context: 'Bahrain Culinary & Local Craft Feature',
  },
  {
    publication: 'MANAMA TABLE',
    quote: 'Small-batch precision where vibrant local botanicals lead every single drop of heat.',
    context: 'Gulf Artisanal Pantry Spotlight',
  },
  {
    publication: 'ADLIYA DINING',
    quote: 'From Toot Baharain over grilled meats to Maabooch Shagra at breakfast, Dr. Chilli nails the balance.',
    context: 'Chef Pantry & Condiment Review',
  },
  {
    publication: 'RIFFA REVIEWS',
    quote: 'Hands-down the sharpest packaging, cleanest ingredients, and boldest flavor lineup in Bahrain.',
    context: 'Reader Choice Food Award',
  },
];

export const CUSTOMER_REVIEWS = [
  {
    author: 'FATIMA AL KHALIFA',
    quote:
      'Lumi and Mango Tango go on everything in our house. You get bright, real fruit flavor first and a super clean, addictive heat finish.',
  },
  {
    author: 'YOUSIF AL DOSERI',
    quote:
      'Wanaseh Chili Olives and Maabooch Shagra are unbeatable. Once you try Dr. Chilli red-lid jars, store-bought sauces just feel flat.',
  },
];

export interface JournalArticle {
  id: string;
  title: string;
  subtitle: string;
  readTime: string;
  date: string;
  image: string;
  body: string[];
}

export const JOURNALS: JournalArticle[] = [
  {
    id: 'bahrain-heat-prescription',
    title: 'The Bahraini Heat Prescription — Mild to Extreme',
    subtitle:
      'How Lumi, Isbar Bahrini, and Toot Baharain bring unmistakable Gulf ingredients into everyday hot sauce.',
    readTime: '3 min read',
    date: 'Kitchen Notes',
    image: IMAGES.editorialSanctuary,
    body: [
      'Most hot sauces chase pure shock value at the expense of real taste. At Dr. Chilli in Bahrain, every formula begins with ingredient harmony—pairing bright local lime (Lumi), tangy Isbar Bahrini, and dark mulberry (Toot Baharain) with carefully calibrated chilli varieties.',
      'For daily drizzling on rice dishes, seafood, and wraps, our gold-banded Mild tier delivers lively warmth everyone at the table can enjoy.',
      'When it is time to turn up the pulse, step into our Chilli Red Hot tier with Red Habanero and Piri Piri, or test your limits with Extreme Ghost and Volcano.',
    ],
  },
  {
    id: 'red-lid-pantry',
    title: 'Inside the Red-Lid Jars — Wanaseh, Ala Kyfik & Maabooch',
    subtitle:
      'Exploring our artisanal Bahraini pickled chili olives and crushed pepper relishes crafted for sharing.',
    readTime: '4 min read',
    date: 'Craft Story',
    image: IMAGES.productSolaceChair,
    body: [
      'Alongside our woozy hot sauce bottles, our signature red-lid jars celebrate Bahrain’s rich tradition of spiced table relishes and brined olives.',
      'Wanaseh Chili Olives pair plump cured olives with fresh red chillies, thyme, and garlic—ideal beside mezze spreads, grilled halloumi, or crisp bread.',
      'For deeper warmth, Ala Kyfik and Maabooch Shagra bring slow-infused pepper heat you can spoon straight onto eggs, kebabs, or warm flatbread.',
    ],
  },
];
