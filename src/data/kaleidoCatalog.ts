import {
  CollectionCategory,
  CollectionMeta,
  Product,
  SwatchOption,
} from './catalog';
import { KALEIDO_VISUALS } from './kaleidoVisuals';

export const KALEIDO_CATEGORY_LABELS: Record<CollectionCategory, string> = {
  All: 'Shop All Jewellery',
  'Bean bags': 'Earrings & Huggies',
  Hammocks: 'Necklaces & Chains',
  'Loungers & Daybeds': 'Rings & Solitaires',
  'Outdoor lounge chairs': 'Bracelets & Tennis',
  'Ottomans & footstools': 'Waterproof PVD',
  'Side Tables': 'Gift Sets & Stacks',
  Accessories: 'Jewellery Boxes & Care',
};

export const KALEIDO_COLLECTION_META: Record<CollectionCategory, CollectionMeta> = {
  All: {
    slug: 'All',
    title: 'Shop All Jewellery',
    description:
      'Hypoallergenic, sensitive-skin friendly everyday pieces triple-plated in 18K gold and waterproof 316L stainless steel.',
  },
  'Bean bags': {
    slug: 'Bean bags',
    title: 'Earrings & Huggies',
    description:
      'Featherlight everyday studs, baguette crystal huggies, labret flatbacks, and sculptural dome hoops designed for curated ear stacks.',
  },
  Hammocks: {
    slug: 'Hammocks',
    title: 'Necklaces & Chains',
    description:
      'Dainty herringbone chains, layered coin medallions, solitaire drops, and waterproof everyday necklines.',
  },
  'Loungers & Daybeds': {
    slug: 'Loungers & Daybeds',
    title: 'Rings & Solitaires',
    description:
      'Signature high-grade cubic zirconia solitaires across 35+ gemstone hues, knotted bands, and dainty stacking rings.',
  },
  'Outdoor lounge chairs': {
    slug: 'Outdoor lounge chairs',
    title: 'Bracelets & Tennis',
    description:
      'Bezel-set crystal tennis bracelets, fine curb chains, and sweat-proof cuffs engineered for effortless wrist layering.',
  },
  'Ottomans & footstools': {
    slug: 'Ottomans & footstools',
    title: 'Waterproof Collection',
    description:
      'Crafted from medical-grade 316L stainless steel with PVD 18K gold coating—rain, sweat, and shower friendly with zero tarnish.',
  },
  'Side Tables': {
    slug: 'Side Tables',
    title: 'Gift Sets & Stacks',
    description:
      'Curated ear stacks, necklace duos, and matching bracelet sets with built-in savings up to 20% off.',
  },
  Accessories: {
    slug: 'Accessories',
    title: 'Jewellery Boxes & Care',
    description:
      'Signature cream linen travel jewellery cases, polishing cloths, and anti-tarnish storage pouches.',
  },
};

const METAL_SWATCHES: SwatchOption[] = [
  {
    name: '18K Yellow Gold',
    hex: '#D6B16A',
    mill: 'Ostuni',
    textureNote: 'Triple-plated genuine 18K gold over hypoallergenic core',
  },
  {
    name: 'Rhodium Silver',
    hex: '#D8D8D8',
    mill: 'Source',
    textureNote: 'Brilliant mirror-finish rhodium plating, nickel-safe',
  },
  {
    name: '18K Rose Gold',
    hex: '#DFA895',
    mill: 'Ostuni',
    textureNote: 'Warm blush champagne rose gold plating',
  },
];

export const KALEIDO_PRODUCTS: Product[] = [
  {
    id: 'kld-baguette-huggies',
    name: 'Ribbed Baguette Crystal Huggies',
    collection: 'EAR STACK BEST SELLER',
    fabricMill: '18K GOLD · HYPOALLERGENIC',
    category: 'Bean bags',
    subType: 'HUGGIE HOOPS',
    usage: 'Indoor & Outdoor',
    texture: 'Bouclé',
    loungeStyle: 'Structured',
    priceUsd: 21.5, // ~S$28.80
    compareAtUsd: 26.0,
    giftBadge: 'Best Seller',
    dosageTop: 'Sensitive skin safe',
    dosageMain: '18K Gold + 5A Cubic Zirconia',
    rating: 4.9,
    reviewCount: 642,
    isNew: true,
    image: KALEIDO_VISUALS.prodHuggies,
    gallery: [
      KALEIDO_VISUALS.prodHuggies,
      KALEIDO_VISUALS.earStackEdit,
      KALEIDO_VISUALS.boutiqueFlatlay,
    ],
    swatches: METAL_SWATCHES,
    extraSwatchesCount: 0,
    timberOption: 'Sensitive Skin Safe',
    variants: ['8mm Inner (Lobe / Helix)', '10mm Inner (Classic Lobe)', '12mm Statement'],
    dimensionsFront: { width: '10mm Inner', height: '3.2mm Width' },
    dimensionsSide: { length: '1.8g Pair', height: 'Click-Clasp' },
    bullets: [
      'Reinforced triple-layer 18K gold plating over eco-brass',
      '100% nickel-free & hypoallergenic for sensitive ears',
      'Hand-set 5A baguette cubic zirconia stones',
      'Featherlight click-hinge closure for all-day sleeping comfort',
    ],
    headlineDescription:
      'Sculpted vertical ribbing inlaid with glistening baguette cubic zirconia—designed as the effortless anchor of your daily ear stack.',
    extendedDescription:
      'Engineered with a seamless click-hinge post that never snags hair or pillows, letting you wear your huggies from desk to dinner with zero ear fatigue.',
    description:
      'Triple-plated 18K gold ribbed huggie hoops with baguette cubic zirconia crystals. Nickel-safe and ultra-lightweight.',
    materials: [
      'Genuine 18K Gold / Rhodium triple-plating',
      'Hypoallergenic nickel-free surgical post',
      'Optical-grade 5A Cubic Zirconia',
    ],
    pairsWithIds: ['kld-layered-solitaire-necklace', 'kld-tennis-bracelet'],
  },
  {
    id: 'kld-layered-solitaire-necklace',
    name: 'Layered Solitaire Drop Necklace',
    collection: 'EVERYDAY NECKLINES',
    fabricMill: 'WATERPROOF 316L PVD STEEL',
    category: 'Hammocks',
    subType: 'WATERPROOF NECKLACE',
    usage: 'Outdoor',
    texture: 'Woven Linen',
    loungeStyle: 'Horizontal',
    priceUsd: 26.8, // ~S$35.90
    compareAtUsd: 32.0,
    giftBadge: 'Waterproof',
    dosageTop: 'Rain, sweat & shower proof',
    dosageMain: '316L Surgical Steel · PVD 18K Gold',
    rating: 4.9,
    reviewCount: 418,
    isNew: true,
    image: KALEIDO_VISUALS.prodNecklace,
    gallery: [
      KALEIDO_VISUALS.prodNecklace,
      KALEIDO_VISUALS.heroEditorial,
      KALEIDO_VISUALS.heroWaterproof,
    ],
    swatches: METAL_SWATCHES.slice(0, 2),
    extraSwatchesCount: 0,
    variants: ['Dual-Chain (38cm + 44cm)', 'Single Solitaire (42cm + 5cm Extender)'],
    dimensionsFront: { width: '38cm / 44cm', height: '5mm Bezel' },
    dimensionsSide: { length: 'PVD Gold', height: 'Tarnish-Free' },
    bullets: [
      'Tarnish-free PVD vacuum gold finish over 316L stainless steel',
      'Sweat-proof, shower-safe, and saltwater-friendly',
      'Two perfectly spaced pre-layered chains with single clasp',
      'Zero skin discoloration or green residue',
    ],
    headlineDescription:
      'Two fine chains effortlessly pre-layered with a single floating bezel solitaire so you never have to untangle necklaces again.',
    extendedDescription:
      'Part of the Kaleido Waterproof collection crafted with Physical Vapor Deposition (PVD) bonding—ten times thicker and longer lasting than conventional plating.',
    description:
      'Waterproof dual-layer solitaire cubic zirconia necklace in 316L surgical steel PVD.',
    materials: [
      'Medical-grade 316L stainless steel core',
      'Vacuum-bonded 18K PVD gold coating',
      'Bezel-set 5A cubic zirconia solitaire',
    ],
    pairsWithIds: ['kld-herringbone-waterproof-set', 'kld-baguette-huggies'],
  },
  {
    id: 'kld-solitaire-atelier-ring',
    name: 'Kaleido Birthstone Solitaire & Eternity Duo',
    collection: '35-SHADE RING ATELIER',
    fabricMill: '18K GOLD · CUSTOM GEMSTONE',
    category: 'Loungers & Daybeds',
    subType: 'SOLITAIRE RINGS',
    usage: 'Indoor & Outdoor',
    texture: 'Bouclé',
    loungeStyle: 'Structured',
    priceUsd: 24.5, // ~S$32.80
    compareAtUsd: 29.8,
    giftBadge: '35+ Shades',
    dosageTop: 'Mix & match stacking',
    dosageMain: 'Hand-Cut Crystal + 18K Gold Band',
    rating: 5.0,
    reviewCount: 895,
    isNew: true,
    image: KALEIDO_VISUALS.prodSolitaireRing,
    gallery: [
      KALEIDO_VISUALS.prodSolitaireRing,
      KALEIDO_VISUALS.heroEditorial,
      KALEIDO_VISUALS.boutiqueFlatlay,
    ],
    swatches: [
      { name: 'Clear Diamond CZ', hex: '#F3F2EE', mill: 'Ostuni', textureNote: 'Classic optical diamond brilliance' },
      { name: 'Olive Peridot', hex: '#7B8A4E', mill: 'Ostuni', textureNote: 'Botanical olive green birthstone hue' },
      { name: 'Champagne Citrine', hex: '#DFAC58', mill: 'Ostuni', textureNote: 'Warm amber golden citrine' },
      { name: 'Blush Morganite', hex: '#E8B8BA', mill: 'Source', textureNote: 'Soft pastel rose quartz tone' },
      { name: 'Sky Topaz', hex: '#88C1DF', mill: 'Source', textureNote: 'Translucent coastal aquamarine' },
      { name: 'Midnight Onyx', hex: '#262523', mill: 'Source', textureNote: 'Deep architectural onyx cut' },
    ],
    extraSwatchesCount: 29,
    variants: ['US Size 5', 'US Size 6', 'US Size 7', 'US Size 8'],
    dimensionsFront: { width: '1.8mm Band', height: '5.5mm Stone' },
    dimensionsSide: { length: 'Size 5–8', height: 'Comfort Fit' },
    bullets: [
      'Signature Kaleido solitaire & emerald-cut eternity stacking duo',
      'Available across our famous 35+ gemstone & birthstone shades',
      'Rounded inner comfort-fit band resists snagging',
      'Buy any 2 rings for 10% off automatically',
    ],
    headlineDescription:
      'Inspired by the 35-colour gemstone wall inside our ION Orchard and Wisma Atria boutiques—paired into an effortless stack.',
    extendedDescription:
      'Every crystal is multi-faceted to mirror fine diamond refraction while remaining light enough for multi-finger daily wear.',
    description:
      'Classic cubic zirconia solitaire paired with an emerald-cut colored gemstone eternity band.',
    materials: [
      'Triple-plated 18K gold over eco-brass',
      'Custom-dyed optical 5A cubic zirconia',
      'Hypoallergenic anti-tarnish lacquer seal',
    ],
    pairsWithIds: ['kld-baguette-huggies', 'kld-tennis-bracelet'],
  },
  {
    id: 'kld-tennis-bracelet',
    name: 'Micro Bezel Tennis & Curb Chain Set',
    collection: 'WRIST LAYERING',
    fabricMill: '18K GOLD · SENSITIVE SKIN',
    category: 'Outdoor lounge chairs',
    subType: 'TENNIS BRACELET',
    usage: 'Indoor & Outdoor',
    texture: 'Woven Linen',
    loungeStyle: 'Companion',
    priceUsd: 28.0, // ~S$37.50
    compareAtUsd: 35.0,
    giftBadge: 'Best Seller',
    dosageTop: 'Adjustable wrist fit',
    dosageMain: '18K Gold + Bezel Cubic Zirconia',
    rating: 4.9,
    reviewCount: 312,
    image: KALEIDO_VISUALS.prodBracelet,
    gallery: [
      KALEIDO_VISUALS.prodBracelet,
      KALEIDO_VISUALS.boutiqueFlatlay,
      KALEIDO_VISUALS.heroWaterproof,
    ],
    swatches: METAL_SWATCHES,
    extraSwatchesCount: 0,
    variants: ['Standard (15cm + 3cm Extender)', 'Petite (14cm + 3cm Extender)'],
    dimensionsFront: { width: '2.2mm Tennis', height: '15–18cm' },
    dimensionsSide: { length: 'Lobster Clasp', height: 'Anti-Flip' },
    bullets: [
      'Smooth full-bezel tennis setting never catches on knitwear',
      'Includes matching ultra-fine Italian curb chain',
      '3cm extension links adjust effortlessly to any wrist',
      '100% hypoallergenic & nickel-tested',
    ],
    headlineDescription:
      'Low-profile bezel-set stones sit flat against the wrist alongside a whisper-fine curb chain for luminous everyday shine.',
    extendedDescription:
      'Thoughtfully balanced weight keeps stones facing upward all day instead of twisting underneath the wrist.',
    description:
      '2-piece bezel crystal tennis bracelet and fine curb chain stack in 18K gold plating.',
    materials: [
      'Triple-plated 18K Gold / Rhodium Silver',
      '22 individual bezel-set 5A CZ crystals',
    ],
    pairsWithIds: ['kld-layered-solitaire-necklace', 'kld-solitaire-atelier-ring'],
  },
  {
    id: 'kld-herringbone-waterproof-set',
    name: 'Dome Hoops & Herringbone Waterproof Duo',
    collection: 'WATERPROOF PVD',
    fabricMill: '316L SURGICAL STEEL PVD',
    category: 'Ottomans & footstools',
    subType: 'WATERPROOF SET',
    usage: 'Outdoor',
    texture: 'Canvas Weave',
    loungeStyle: 'Horizontal',
    priceUsd: 39.0, // ~S$52.20
    compareAtUsd: 48.0,
    giftBadge: 'Save 18%',
    discountBadge: '18%',
    dosageTop: 'Swim, sweat & shower safe',
    dosageMain: '100% Waterproof PVD 18K Gold',
    rating: 5.0,
    reviewCount: 529,
    isNew: true,
    image: KALEIDO_VISUALS.heroWaterproof,
    gallery: [
      KALEIDO_VISUALS.heroWaterproof,
      KALEIDO_VISUALS.heroEditorial,
      KALEIDO_VISUALS.prodNecklace,
    ],
    swatches: METAL_SWATCHES.slice(0, 2),
    extraSwatchesCount: 0,
    variants: ['16" Herringbone + 16mm Dome Hoops', '18" Herringbone + 20mm Hoops'],
    dimensionsFront: { width: '3.5mm Snake', height: '16mm Dome' },
    dimensionsSide: { length: '40cm + 5cm', height: 'Hollow Light' },
    bullets: [
      'Waterproof, gym-sweatproof & humidity resistant for tropical weather',
      'Hollow-core bold dome hoops feel weightless on sensitive lobes',
      'Liquid-smooth Italian herringbone lays flat along the collarbone',
      'Save 18% vs purchasing hoops and chain separately',
    ],
    headlineDescription:
      'Engineered for Singapore humidity, beach getaways, and daily showers without ever taking your signature gold pieces off.',
    extendedDescription:
      'PVD vacuum gold bonding fuses 18K gold molecularly onto surgical steel, resisting perfume, sunscreen, and daily moisture.',
    description:
      'Tarnish-free waterproof 316L stainless steel herringbone necklace paired with puffy dome hoops.',
    materials: [
      '316L Surgical Stainless Steel',
      'High-durability PVD 18K gold finish',
    ],
    pairsWithIds: ['kld-baguette-huggies', 'kld-linen-travel-box'],
  },
  {
    id: 'kld-ear-stack-trio',
    name: 'Signature 3-Piece Ear Stack Edit',
    collection: 'EAR STACK BEST SELLER',
    fabricMill: '18K GOLD · FLATBACK + CUFF',
    category: 'Side Tables',
    subType: 'CURATED SET',
    usage: 'Indoor & Outdoor',
    texture: 'Bouclé',
    loungeStyle: 'Structured',
    priceUsd: 36.5, // ~S$48.90
    compareAtUsd: 45.0,
    giftBadge: 'Set Savings',
    discountBadge: '19%',
    dosageTop: '3-Piece Curated Ear Stack',
    dosageMain: 'Baguette Huggie + Flatback + Cuff',
    rating: 4.9,
    reviewCount: 384,
    isNew: true,
    image: KALEIDO_VISUALS.earStackEdit,
    gallery: [
      KALEIDO_VISUALS.earStackEdit,
      KALEIDO_VISUALS.prodHuggies,
      KALEIDO_VISUALS.boutiqueFlatlay,
    ],
    swatches: METAL_SWATCHES,
    extraSwatchesCount: 0,
    variants: ['Complete 3-Piece Stack', '2-Piece (Huggie + Studs)'],
    dimensionsFront: { width: 'Curated Trio', height: 'No Helix Piercing' },
    dimensionsSide: { length: 'Flatback Post', height: 'Sensitive Safe' },
    bullets: [
      'Includes Baguette Huggie, 3mm Solitaire Flatback & Double Ear Cuff',
      'Zero extra upper-ear piercing needed for the clip-on cuff',
      'Internally threaded flatback stud never pokes while sleeping',
      'Comes packaged in a signature Kaleido gift pouch',
    ],
    headlineDescription:
      'One box, instant styling—our three bestselling upper and lower ear silhouettes paired by our boutique stylists.',
    extendedDescription:
      'Wear all three asymmetrically on a single ear for maximum dimension, or split across both ears for minimalist balance.',
    description:
      'Complete 3-piece ear stack set featuring baguette crystal huggie, flatback stud, and double band ear cuff.',
    materials: [
      'Triple-plated 18K Gold over surgical steel & eco-brass',
      'Hypoallergenic flatback piercing post',
    ],
    pairsWithIds: ['kld-layered-solitaire-necklace', 'kld-linen-travel-box'],
  },
  {
    id: 'kld-linen-travel-box',
    name: 'Signature Cream Linen Jewellery Case',
    collection: 'CARE & STORAGE',
    fabricMill: 'ANTI-TARNISH SUEDE LINING',
    category: 'Accessories',
    subType: 'JEWELLERY BOX',
    usage: 'Indoor',
    texture: 'Woven Linen',
    loungeStyle: 'Companion',
    priceUsd: 29.5, // ~S$39.50
    compareAtUsd: 35.0,
    giftBadge: 'Free Over S$80',
    dosageTop: 'Anti-tarnish plush velvet',
    dosageMain: 'Ring Rolls + Necklace Hooks + Divider',
    rating: 5.0,
    reviewCount: 740,
    image: KALEIDO_VISUALS.boutiqueFlatlay,
    gallery: [
      KALEIDO_VISUALS.boutiqueFlatlay,
      KALEIDO_VISUALS.prodSolitaireRing,
    ],
    swatches: [
      { name: 'Cream Oatmeal Linen', hex: '#EAE4D8', mill: 'Source', textureNote: 'Woven natural linen exterior' },
      { name: 'Soft Sage Suede', hex: '#B9C0B2', mill: 'Source', textureNote: 'Tarnish-resistant brushed interior' },
    ],
    extraSwatchesCount: 0,
    variants: ['Travel Case (16cm × 11cm)', 'Mini Square Box (10cm × 10cm)'],
    dimensionsFront: { width: '16cm', height: '11cm' },
    dimensionsSide: { length: '5.5cm Deep', height: 'Brass Clasp' },
    bullets: [
      'Custom compartments for 7+ rings, earrings, chains & bangles',
      'Anti-tarnish brushed microsuede interior slows oxidation',
      'Complimentary gift with any order over S$80',
    ],
    headlineDescription:
      'Keep your 18K gold and crystal pieces neatly separated at home or in carry-on luggage with our signature travertine-toned case.',
    extendedDescription:
      'Finished with a champagne brass snap clasp and removable cross dividers.',
    description:
      'Compact woven linen travel jewellery organiser with anti-tarnish interior.',
    materials: [
      'Woven Belgian-style oatmeal linen',
      'Anti-tarnish brushed microsuede interior',
    ],
    pairsWithIds: ['kld-herringbone-waterproof-set', 'kld-solitaire-atelier-ring'],
  },
  {
    id: 'kld-everyday-capsule-pack',
    name: 'Minimalist Daily Layering Capsule',
    collection: 'GIFT SETS & STACKS',
    fabricMill: '18K GOLD · COMPLETE LOOK',
    category: 'Side Tables',
    subType: 'CAPSULE BUNDLE',
    usage: 'Indoor & Outdoor',
    texture: 'Hardwood',
    loungeStyle: 'Companion',
    priceUsd: 54.0, // ~S$72.40
    compareAtUsd: 68.0,
    giftBadge: 'Save 20%',
    discountBadge: '20%',
    dosageTop: '3 Best-Selling Staples',
    dosageMain: 'Necklace + Huggies + Solitaire Ring',
    rating: 4.9,
    reviewCount: 263,
    image: KALEIDO_VISUALS.heroEditorial,
    gallery: [
      KALEIDO_VISUALS.heroEditorial,
      KALEIDO_VISUALS.prodNecklace,
      KALEIDO_VISUALS.prodHuggies,
    ],
    swatches: METAL_SWATCHES,
    extraSwatchesCount: 0,
    variants: ['Ring Size 6 Capsule', 'Ring Size 7 Capsule', 'Ring Size 8 Capsule'],
    dimensionsFront: { width: '3-Piece Kit', height: 'Gift Ready' },
    dimensionsSide: { length: 'Save 20%', height: 'Free Pouch' },
    bullets: [
      'Layered Solitaire Necklace + Baguette Huggies + Solitaire Ring',
      'Arrives in a Kaleido keepsake drawer box',
      'Hypoallergenic & sensitive-skin approved',
    ],
    headlineDescription:
      'Everything worn in our signature campaign—curated at 20% bundle savings for effortless morning dressing.',
    extendedDescription:
      'Transition smoothly from office tailoring to weekend linen with light-catching everyday metals.',
    description:
      '3-piece complete daily jewelry capsule featuring our hero necklace, huggies, and solitaire ring.',
    materials: [
      '18K Gold triple plating + Waterproof 316L chain',
      '5A optical cubic zirconia',
    ],
    pairsWithIds: ['kld-linen-travel-box', 'kld-tennis-bracelet'],
  },
];

export const KALEIDO_QUICK_CATEGORIES: Array<{
  label: string;
  tag?: string;
  image: string;
  category: CollectionCategory;
}> = [
  { label: 'New In', tag: 'NEW', image: KALEIDO_VISUALS.heroEditorial, category: 'All' },
  { label: 'Waterproof', tag: 'PVD', image: KALEIDO_VISUALS.heroWaterproof, category: 'Ottomans & footstools' },
  { label: 'Earrings', image: KALEIDO_VISUALS.prodHuggies, category: 'Bean bags' },
  { label: 'Necklaces', image: KALEIDO_VISUALS.prodNecklace, category: 'Hammocks' },
  { label: 'Rings', image: KALEIDO_VISUALS.prodSolitaireRing, category: 'Loungers & Daybeds' },
  { label: 'Bracelets', image: KALEIDO_VISUALS.prodBracelet, category: 'Outdoor lounge chairs' },
  { label: 'Ear Stacks', image: KALEIDO_VISUALS.earStackEdit, category: 'Side Tables' },
  { label: 'Jewellery Boxes', image: KALEIDO_VISUALS.boutiqueFlatlay, category: 'Accessories' },
];

export const KALEIDO_STANDARDS = [
  {
    number: '01',
    title: 'Hypoallergenic & Sensitive-Skin Safe',
    body: 'Every post, clasp, and band is strictly nickel-safe and crafted for delicate ears and all-day wear without irritation.',
  },
  {
    number: '02',
    title: '18K Gold & PVD Waterproof Finishes',
    body: 'We pair reinforced triple-layer 18K gold plating with our 316L surgical steel PVD collection built for rain, sweat, and showers.',
  },
  {
    number: '03',
    title: '5A Optical Stones & 35+ Shades',
    body: 'Precision-cut cubic zirconia crystals engineered to capture light like fine gemstones—offered in over 35 collectible tones.',
  },
];

export const KALEIDO_BOUTIQUES = [
  {
    mall: 'ION Orchard',
    unit: '#B2-68 (ION Orchard Link)',
    hours: 'Daily · 10:30 AM – 9:30 PM',
    highlight: 'Full 35-Shade Solitaire Wall & Ear Styling Bar',
  },
  {
    mall: 'Wisma Atria',
    unit: '#B1-54',
    hours: 'Daily · 10:30 AM – 9:30 PM',
    highlight: 'Waterproof PVD Capsule & Bespoke Gifting',
  },
  {
    mall: 'Bugis Junction',
    unit: '#01-56',
    hours: 'Daily · 11:00 AM – 9:30 PM',
    highlight: 'New Arrivals & Express Pickup',
  },
  {
    mall: 'VivoCity',
    unit: '#01-K21',
    hours: 'Daily · 10:30 AM – 9:30 PM',
    highlight: 'Resorts & Travel Waterproof Edit',
  },
  {
    mall: 'Tampines Mall',
    unit: '#01-34',
    hours: 'Daily · 10:30 AM – 9:30 PM',
    highlight: 'Everyday Huggies, Rings & Care Cases',
  },
];

export const KALEIDO_REVIEWS = [
  {
    author: 'CHERYL TAN · @cherylt',
    product: 'Dome Hoops & Herringbone Waterproof Duo',
    quote:
      'Wore the herringbone chain and dome hoops straight through a Bali beach trip and daily showers—zero tarnish and super comfy on my sensitive ears.',
  },
  {
    author: 'NICOLE LIM · @nicolel',
    product: 'Ribbed Baguette Crystal Huggies',
    quote:
      'Picked these up at Wisma Atria and ordered another pair online. The click clasp never pokes when I sleep and catches light so beautifully.',
  },
  {
    author: 'PRIYA NAIR · @priyanair',
    product: 'Kaleido Birthstone Solitaire & Eternity Duo',
    quote:
      'Love that I can try all 35 shades and stack Olive Peridot with the clear solitaire. Looks like fine jewellery without the stress when travelling.',
  },
  {
    author: 'MEI LING · @meiling.s',
    product: 'Signature Cream Linen Jewellery Case',
    quote:
      'Unlocked the linen travel box with my bundle order—the soft dividers keep every delicate necklace tangle-free.',
  },
];
