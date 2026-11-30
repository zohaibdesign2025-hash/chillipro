import {
  Product,
  SwatchOption,
  CollectionCategory,
  CollectionMeta,
  StoryTab,
} from './catalog';
import { AC_PACKSHOTS, AC_EDITORIAL_VISUALS } from './acVisuals';

export type BrandTheme = 'kora' | 'absolutecollagen' | 'kaleido' | 'vance';

export const AC_COLLECTION_META: Record<CollectionCategory, CollectionMeta> = {
  All: {
    slug: 'All',
    title: 'Shop all collagen',
    description:
      'Clinically proven 8000mg hydrolysed marine collagen supplements, targeted skincare, and thickening haircare backed by the world’s largest collagen study.',
  },
  'Bean bags': {
    slug: 'Bean bags',
    title: 'Liquid Collagen',
    description:
      'Our original award-winning ready-to-drink daily 10ml sachets packed with 8000mg hydrolysed marine collagen and Vitamin C.',
  },
  Hammocks: {
    slug: 'Hammocks',
    title: 'Powder Collagen',
    description:
      'Ultra-fine neutral and fruit-flavoured marine collagen powders that dissolve invisibly into hot coffee, smoothies, or chilled water.',
  },
  'Loungers & Daybeds': {
    slug: 'Loungers & Daybeds',
    title: 'Electrolytes & Collagen',
    description:
      'Hydrate 2 Glow™ daily hydration sachets combining 8000mg marine collagen, essential electrolytes, and hyaluronic acid.',
  },
  'Outdoor lounge chairs': {
    slug: 'Outdoor lounge chairs',
    title: 'Skincare',
    description:
      'Deep Lift® clinical topical skincare formulated with patented Matrixyl peptides to visibly firm, hydrate, and smooth fine lines.',
  },
  'Ottomans & footstools': {
    slug: 'Ottomans & footstools',
    title: 'Haircare',
    description:
      'Trichologist-developed Collagen Complex shampoo and conditioner clinically proven to boost hair fullness and reduce breakage.',
  },
  'Side Tables': {
    slug: 'Side Tables',
    title: 'Cyber Weekend Bundles',
    description:
      'Curated daily rituals with up to 50% off plus complimentary Deep Lift® beauty gifts worth up to £85.',
  },
  Accessories: {
    slug: 'Accessories',
    title: 'Accessories & Top-Ups',
    description:
      '7-day starter packs, travel cases, and frosted glass collagen shakers built for your morning routine.',
  },
};

export const AC_CATEGORY_LABELS: Record<CollectionCategory, string> = {
  All: 'All Collagen',
  'Bean bags': 'Liquid Collagen',
  Hammocks: 'Powder Collagen',
  'Loungers & Daybeds': 'Electrolytes & Collagen',
  'Outdoor lounge chairs': 'Skincare',
  'Ottomans & footstools': 'Haircare',
  'Side Tables': 'Bundles',
  Accessories: 'Top-Ups',
};

const AC_FLAVOR_SWATCHES: SwatchOption[] = [
  { name: 'Mango & Mandarin', hex: '#F7E500', mill: 'Source', textureNote: 'Zesty tropical citrus drink' },
  { name: 'Raspberry', hex: '#E14D6A', mill: 'Source', textureNote: 'Crisp summer berry sachet' },
  { name: 'Peach & Hibiscus', hex: '#F79A6D', mill: 'Source', textureNote: 'Delicate orchard infusion' },
  { name: 'Unflavoured', hex: '#EFEFEF', mill: 'Source', textureNote: 'Zero-taste dissolvable powder' },
  { name: 'Mango & Passionfruit', hex: '#FFB703', mill: 'Ostuni', textureNote: 'Hydrate 2 Glow™ electrolyte blend' },
  { name: 'Skin Pro Tropical', hex: '#F5D000', mill: 'Ostuni', textureNote: 'Collagen + Vitamin C + Hyaluronic Acid' },
  { name: 'Lemon & Ginger', hex: '#E9DF58', mill: 'Ostuni', textureNote: 'Warming morning immunity shot' },
  { name: 'Mixed Berry Glow', hex: '#A43B64', mill: 'Ostuni', textureNote: 'Rich antioxidant superfruit blend' },
];

export const AC_PRODUCTS: Product[] = [
  {
    id: 'ac-marine-liquid-drink',
    name: 'Marine Liquid Collagen Drink',
    collection: 'LIQUID COLLAGEN',
    fabricMill: 'CLINICALLY PROVEN 8000MG',
    category: 'Bean bags',
    subType: '14 SACHETS',
    usage: 'Indoor & Outdoor',
    texture: 'Bouclé',
    loungeStyle: 'Structured',
    priceUsd: 30.5, // displays £24 with GBP 0.79 rate (~£24.10)
    compareAtUsd: 43, // ~£33.99
    giftBadge: 'Free Gifts Worth £85',
    dosageTop: 'Clinically proven dose',
    dosageMain: '8000mg Collagen + Vitamin C',
    discountBadge: '50%',
    rating: 5,
    reviewCount: 2496,
    isNew: false,
    image: AC_PACKSHOTS.liquidDrink,
    gallery: [AC_PACKSHOTS.liquidDrink, AC_PACKSHOTS.skinProDrink, AC_PACKSHOTS.serumDuo],
    swatches: AC_FLAVOR_SWATCHES,
    extraSwatchesCount: 3,
    timberOption: '14 Days (Subscribe & Save 25%)',
    variants: ['Subscribe & Save — 14 Sachets (Save 25%)', '28 Sachets Monthly Box', 'One-Time Purchase — 14 Sachets'],
    dimensionsFront: { width: '8000 mg / dose', height: '14 × 10 ml' },
    dimensionsSide: { length: '100% / trial', height: '12 weeks' },
    bullets: [
      'From 14 servings',
      'Ready to drink, fruity sachets',
      'Visibly reduces fine lines and wrinkles',
    ],
    headlineDescription:
      'The UK’s #1 award-winning daily liquid collagen shot — pre-measured 8000mg hydrolysed marine collagen peptides.',
    extendedDescription:
      'Tested in the world’s largest independent, double-blind, placebo-controlled collagen clinical study with 130 women over 12 weeks. Each handbag-friendly 10ml sachet delivers 7.7g of high-grade protein plus Vitamin C.',
    description:
      'Ready-to-drink daily sachets formulated with 8000mg of hydrolysed Type 1 marine collagen peptides and Vitamin C for firmer skin, thicker hair, and stronger nails.',
    materials: [
      '8,000mg Hydrolysed Type 1 Marine Collagen Peptides (<2000 Dalton molecular weight)',
      'Vitamin C (L-Ascorbic Acid) for natural collagen synthesis',
      'Zero fat, zero added sugar, gluten & dairy free',
    ],
    pairsWithIds: ['ac-hydrate-2-glow', 'ac-deep-lift-serum'],
  },
  {
    id: 'ac-hydrate-2-glow',
    name: 'Hydrate 2 Glow™ Collagen Powder',
    collection: 'ELECTROLYTES & COLLAGEN',
    fabricMill: 'HYDROLYSED PEPTIDES + HA',
    category: 'Loungers & Daybeds',
    subType: '7 SACHETS',
    usage: 'Indoor & Outdoor',
    texture: 'Woven Linen',
    loungeStyle: 'Horizontal',
    priceUsd: 24, // ~£19.00
    compareAtUsd: 30,
    giftBadge: 'Free Gifts Worth £66',
    dosageTop: 'Clinically proven dose',
    dosageMain: '8000mg Collagen + Vitamin C, Essential Electrolytes & Hyaluronic Acid',
    discountBadge: '45%',
    rating: 4.8,
    reviewCount: 44,
    isNew: true,
    image: AC_PACKSHOTS.hydratePowder,
    gallery: [AC_PACKSHOTS.hydratePowder, AC_PACKSHOTS.powderPouch, AC_PACKSHOTS.liquidDrink],
    swatches: AC_FLAVOR_SWATCHES.slice(4).concat(AC_FLAVOR_SWATCHES.slice(0, 4)),
    extraSwatchesCount: 2,
    timberOption: '7 Daily Powder Sachets',
    variants: ['7 Sachets Starter Box', '28 Sachets Subscribe & Save', 'One-Time Bundle (28 Days)'],
    dimensionsFront: { width: '8000 mg / dose', height: '7 × 11 g' },
    dimensionsSide: { length: 'Electrolytes + HA', height: '300 ml water' },
    bullets: [
      'From 7 servings',
      'Mixable, fruity flavoured powder',
      'Essential electrolytes to support daily hydration',
    ],
    headlineDescription:
      'Skin luminosity meets cellular hydration — 8000mg collagen infused with sodium, magnesium, potassium, and hyaluronic acid.',
    extendedDescription:
      'Designed to dissolve effortlessly in chilled water, Hydrate 2 Glow™ plumps thirsty skin from within while restoring optimal post-workout and morning electrolyte balance.',
    description:
      'Mixable fruit-flavoured collagen powder enriched with Hyaluronic Acid and essential electrolytes to hydrate skin and replenish energy every morning.',
    materials: [
      '8,000mg Hydrolysed Marine Collagen Peptides',
      'Hyaluronic Acid + Potassium, Magnesium & Sodium Electrolytes',
      'Natural Mango & Passionfruit extracts',
    ],
    pairsWithIds: ['ac-marine-liquid-drink', 'ac-powder-pouch'],
  },
  {
    id: 'ac-powder-pouch',
    name: 'Marine Collagen Powder Supplement Pouch',
    collection: 'POWDER COLLAGEN',
    fabricMill: 'NEUTRAL DISSOLVABLE PEPTIDES',
    category: 'Hammocks',
    subType: '28 SERVINGS',
    usage: 'Indoor & Outdoor',
    texture: 'Canvas Weave',
    loungeStyle: 'Reclined',
    priceUsd: 28.7, // ~£22.66
    compareAtUsd: 43,
    giftBadge: 'Free Gifts Worth £66',
    dosageTop: 'Clinically proven dose',
    dosageMain: '8000mg Collagen + Vitamin C',
    discountBadge: '45%',
    rating: 4.9,
    reviewCount: 515,
    isNew: false,
    image: AC_PACKSHOTS.powderPouch,
    gallery: [AC_PACKSHOTS.powderPouch, AC_PACKSHOTS.hydratePowder, AC_PACKSHOTS.liquidDrink],
    swatches: [AC_FLAVOR_SWATCHES[3], ...AC_FLAVOR_SWATCHES.slice(0, 3)],
    extraSwatchesCount: 1,
    timberOption: '28-Day Resealable Pouch + Scoop',
    variants: ['28 Servings Pouch (Subscribe 25% Off)', '56 Servings Twin Pack', 'One-Time 28 Servings Pouch'],
    dimensionsFront: { width: '8000 mg / scoop', height: '280 g' },
    dimensionsSide: { length: 'Heat-stable 100°C', height: 'Unflavoured' },
    bullets: [
      '28 servings',
      'Mixable, neutral flavoured powder',
      'Visibly reduces fine lines and wrinkles',
    ],
    headlineDescription:
      'Heat-stable, virtually tasteless 8000mg hydrolysed collagen powder crafted for morning coffee, matcha, or porridge.',
    extendedDescription:
      'Stirs clear in seconds with zero clumping and zero fishy aftertaste. Delivers the exact same 8000mg clinical dose tested in our landmark 130-woman trial.',
    description:
      'Ultra-soluble neutral marine collagen powder pouch delivering 28 daily scoops of 8000mg collagen and Vitamin C for hot or cold drinks.',
    materials: [
      '100% Sustainably Sourced Hydrolysed Fish Collagen Peptides',
      'Vitamin C Antioxidant Complex',
      'Includes precision bamboo-finish measuring scoop',
    ],
    pairsWithIds: ['ac-deep-lift-serum', 'ac-hair-duo'],
  },
  {
    id: 'ac-skin-pro-liquid',
    name: 'Skin Pro: Liquid Collagen Supplement',
    collection: 'LIQUID COLLAGEN',
    fabricMill: 'SUPERCHARGED SKIN ACTIVES',
    category: 'Bean bags',
    subType: '14 SACHETS',
    usage: 'Indoor',
    texture: 'Bouclé',
    loungeStyle: 'Structured',
    priceUsd: 40.5, // ~£32.00
    compareAtUsd: 47.6,
    giftBadge: 'Free Gifts Worth £66',
    dosageTop: 'Clinically proven dose',
    dosageMain: '8000mg Collagen + Vitamin C & 100mg Hyaluronic Acid',
    discountBadge: '50%',
    rating: 4.9,
    reviewCount: 256,
    isNew: true,
    image: AC_PACKSHOTS.skinProDrink,
    gallery: [AC_PACKSHOTS.skinProDrink, AC_PACKSHOTS.liquidDrink, AC_PACKSHOTS.serumDuo],
    swatches: [AC_FLAVOR_SWATCHES[5], AC_FLAVOR_SWATCHES[0], AC_FLAVOR_SWATCHES[2]],
    extraSwatchesCount: 2,
    timberOption: '14 Supercharged Sachets',
    variants: ['Subscribe & Save — 14 Sachets', '28 Sachets Intensive Ritual', 'One-Time 14 Sachets'],
    dimensionsFront: { width: '8000 mg + 100 mg HA', height: '14 × 10 ml' },
    dimensionsSide: { length: 'Copper + Zinc + Biotin', height: 'Tropical' },
    bullets: [
      'From 14 servings',
      'Ready to drink, tropical sachets',
      'Supercharged actives for targeted skin concerns',
    ],
    headlineDescription:
      'Our highest-potency skin formula pairing 8000mg marine collagen with 100mg moisture-locking Hyaluronic Acid and Biotin.',
    extendedDescription:
      'Formulated for mature, dry, or photo-aged skin seeking maximum bounce, barrier resilience, and deep cellular plumping.',
    description:
      'Supercharged liquid collagen supplement fortified with 100mg Hyaluronic Acid, Vitamin C, Zinc, and Copper to target deep lines and skin elasticity.',
    materials: [
      '8,000mg Hydrolysed Type 1 Marine Collagen',
      '100mg Sodium Hyaluronate + Vitamin C + Copper',
      'Natural Tropical Pineapple & Mango Flavour',
    ],
    pairsWithIds: ['ac-deep-lift-serum', 'ac-marine-liquid-drink'],
  },
  {
    id: 'ac-deep-lift-serum',
    name: 'Deep Lift® Day Serum & Eye Cream Duo',
    collection: 'SKINCARE',
    fabricMill: 'MATRIXYL® 3000 + COLLAGEN',
    category: 'Outdoor lounge chairs',
    subType: 'TOPICAL DUO',
    usage: 'Indoor',
    texture: 'Woven Linen',
    loungeStyle: 'Companion',
    priceUsd: 48,
    compareAtUsd: 96,
    giftBadge: 'Up to 50% Off',
    dosageTop: 'Dermatologically approved',
    dosageMain: 'Matrixyl® Peptides + Plant-Derived Collagen',
    discountBadge: '50%',
    rating: 4.9,
    reviewCount: 412,
    isNew: false,
    image: AC_PACKSHOTS.serumDuo,
    gallery: [AC_PACKSHOTS.serumDuo, AC_PACKSHOTS.liquidDrink],
    swatches: [AC_FLAVOR_SWATCHES[3], AC_FLAVOR_SWATCHES[5]],
    extraSwatchesCount: 0,
    timberOption: '30ml Serum + 15ml Eye Cream',
    variants: ['Full-Size Duo (Save 50%)', 'Day Serum Only (30ml)', 'Eye Cream Only (15ml)'],
    dimensionsFront: { width: '30 ml + 15 ml', height: 'Airless Pump' },
    dimensionsSide: { length: 'AM / PM Use', height: 'Vegan Formula' },
    bullets: [
      'Complimentary gift in Cyber Weekend bundles',
      'Targets dark circles and crow’s feet',
      'Synergistic Matrixyl peptides boost dermal firmness',
    ],
    headlineDescription:
      'Works from the outside in to complement your daily 8000mg collagen sachet with visible lifting hydration.',
    extendedDescription:
      'Clinically formulated to smooth orbital fine lines, brighten under-eyes, and lock moisture against environmental stressors.',
    description:
      'Our targeted Peptide Day Serum and Eye Cream pairing—formulated to work synergistically alongside daily ingestible Absolute Collagen.',
    materials: [
      'Matrixyl® 3000 Peptide Complex',
      'Niacinamide + Squalane + Plant Collagen',
      'Fragrance-free & gentle on sensitive skin',
    ],
    pairsWithIds: ['ac-marine-liquid-drink', 'ac-skin-pro-liquid'],
  },
  {
    id: 'ac-hair-duo',
    name: 'Thickening Collagen Shampoo & Conditioner',
    collection: 'HAIRCARE',
    fabricMill: 'TRICHOLOGIST FORMULATED',
    category: 'Ottomans & footstools',
    subType: 'HAIR RITUAL',
    usage: 'Indoor',
    texture: 'Hardwood',
    loungeStyle: 'Companion',
    priceUsd: 35.4,
    compareAtUsd: 44.3,
    giftBadge: 'Save 20%',
    dosageTop: 'Trichologist developed',
    dosageMain: 'Collagen Complex™ + Biotin',
    discountBadge: '20%',
    rating: 4.8,
    reviewCount: 689,
    isNew: false,
    image: AC_PACKSHOTS.hairCareDuo,
    gallery: [AC_PACKSHOTS.hairCareDuo, AC_PACKSHOTS.powderPouch],
    swatches: [AC_FLAVOR_SWATCHES[3], AC_FLAVOR_SWATCHES[6]],
    extraSwatchesCount: 0,
    timberOption: '2 × 250ml Full Size Bottles',
    variants: ['Shampoo & Conditioner Duo', 'Thickening Shampoo (250ml)', 'Thickening Conditioner (250ml)'],
    dimensionsFront: { width: '2 × 250 ml', height: 'Sulphate Free' },
    dimensionsSide: { length: 'Recycled PET', height: 'Fine Hair Safe' },
    bullets: [
      'Proven to increase hair diameter from first wash',
      'Zero silicones, sulphates, or parabens',
      'Leaves scalp refreshed and lengths bouncy',
    ],
    headlineDescription:
      'Developed with leading Harley Street trichologists to support thicker, fuller-feeling strands.',
    extendedDescription:
      'Gentle daily cleansing complex infused with amino acids and Collagen Complex™ that plumps fine strands without weighing roots down.',
    description:
      'Trichologist-co-created Thickening Shampoo and Conditioner duo infused with Collagen Complex™ for visibly fuller hair.',
    materials: [
      'Proprietary Soluble Collagen Complex™',
      'Biotin, Peppermint & Panthenol B5',
      'Colour-safe & sulphate-free surfactant base',
    ],
    pairsWithIds: ['ac-marine-liquid-drink', 'ac-powder-pouch'],
  },
  {
    id: 'ac-cyber-ultimate-bundle',
    name: 'Cyber Weekend Ultimate Transformation Bundle',
    collection: 'CYBER WEEKEND',
    fabricMill: '28 DAYS COLLAGEN + £85 GIFTS',
    category: 'Side Tables',
    subType: 'BUNDLE',
    usage: 'Indoor & Outdoor',
    texture: 'Bouclé',
    loungeStyle: 'Companion',
    priceUsd: 54.4,
    compareAtUsd: 108.8,
    giftBadge: 'Free Gifts Worth £85',
    dosageTop: 'Best Value Cyber Deal',
    dosageMain: '28 × 8000mg Sachets + Full-Size Deep Lift® Duo',
    discountBadge: '50%',
    rating: 5,
    reviewCount: 1120,
    isNew: true,
    image: AC_PACKSHOTS.liquidDrink,
    gallery: [AC_PACKSHOTS.liquidDrink, AC_PACKSHOTS.serumDuo, AC_PACKSHOTS.hydratePowder],
    swatches: AC_FLAVOR_SWATCHES.slice(0, 4),
    extraSwatchesCount: 2,
    timberOption: '28-Day Box + Free Skincare Worth £85',
    variants: ['28 Sachets Liquid + Free Serum Duo', '28 Servings Powder + Free Serum Duo'],
    dimensionsFront: { width: '28 Days Supply', height: '+2 Full Skincare Gifts' },
    dimensionsSide: { length: '50% Cyber Savings', height: 'Free UK Shipping' },
    bullets: [
      'Includes 28 × 8000mg daily marine collagen sachets',
      'FREE Deep Lift® Day Serum & Eye Cream (Worth £85)',
      'Pause, skip, or cancel subscription anytime',
    ],
    headlineDescription:
      'Everything you need to start our 12-week inside-out transformation ritual at our biggest saving of the year.',
    extendedDescription:
      'Combines a full month of clinically proven 8000mg marine collagen with two complimentary topical skincare essentials.',
    description:
      'Our flagship Cyber Weekend bundle pairing 28 days of 8000mg marine collagen with complimentary Deep Lift® Skincare worth £85.',
    materials: [
      '28 × 10ml Hydrolysed Marine Collagen Drink Sachets',
      '1 × Full-Size Deep Lift® Day Serum',
      '1 × Full-Size Deep Lift® Eye Cream',
    ],
    pairsWithIds: ['ac-hydrate-2-glow', 'ac-hair-duo'],
  },
  {
    id: 'ac-starter-7-day',
    name: '7-Day Discovery Sachet Pack',
    collection: 'LIQUID COLLAGEN',
    fabricMill: 'TRIAL EDITION',
    category: 'Accessories',
    subType: '7 SACHETS',
    usage: 'Indoor & Outdoor',
    texture: 'Canvas Weave',
    loungeStyle: 'Companion',
    priceUsd: 16.5,
    compareAtUsd: 24,
    giftBadge: 'Trial Pack',
    dosageTop: '1-Week Kickstart',
    dosageMain: '7 × 8000mg Sachets + Shaker',
    discountBadge: '30%',
    rating: 4.9,
    reviewCount: 388,
    isNew: false,
    image: AC_PACKSHOTS.hydratePowder,
    gallery: [AC_PACKSHOTS.hydratePowder, AC_PACKSHOTS.liquidDrink],
    swatches: AC_FLAVOR_SWATCHES.slice(0, 4),
    extraSwatchesCount: 0,
    variants: ['7-Day Mixed Fruit Selection', '7-Day Original Mango'],
    dimensionsFront: { width: '7 × 10 ml', height: '8000 mg / day' },
    dimensionsSide: { length: 'Travel Ready', height: 'No Prep' },
    bullets: [
      '7 handy travel sachets',
      'Zero commitment taste discovery',
      'Pairs with any morning drink',
    ],
    headlineDescription:
      'Test taste and convenience with a curated 7-day assortment of our fruity daily liquid collagen sachets.',
    extendedDescription:
      'Tuck into your luggage or gym tote for effortless consistency while travelling.',
    description:
      'One-week discovery pack of our clinically dosed 8000mg marine collagen sachets.',
    materials: [
      '7 × 10ml Hydrolysed Marine Collagen Sachets',
      '100% Recyclable outer sleeve',
    ],
    pairsWithIds: ['ac-marine-liquid-drink', 'ac-powder-pouch'],
  },
];

export const AC_STORY_TABS: StoryTab[] = [
  {
    id: 'story',
    label: 'Our Science',
    headline: 'Backed by the world’s largest independent collagen clinical study.',
    paragraphs: [
      'We put our daily 8000mg hydrolysed marine collagen sachet through a rigorous 12-week double-blind, placebo-controlled trial involving 130 women and over 30,000 dermal measurements.',
      'By Week 12, 100% of trial participants showed visible reductions in fine lines and wrinkles, alongside a 60% average boost in skin elasticity.',
    ],
    details: ['130-Woman Clinical Trial', '30,000+ Measurements', 'Harley Street Approved'],
  },
  {
    id: 'process',
    label: 'Peptide Quality',
    headline: 'Hydrolysed to under 2,000 Daltons for rapid bioavailability.',
    paragraphs: [
      'Raw collagen molecules are far too large to absorb efficiently. Our controlled enzymatic hydrolysis breaks marine collagen down into tiny bioavailable tri-peptides.',
      'Each ready-to-drink sachet pairs 8,000mg peptides with Vitamin C to stimulate natural dermal fibroblasts.',
    ],
    details: ['<2,000 Dalton Peptides', 'Zero Sugar or Fat', 'Ready in 10 Seconds'],
  },
  {
    id: 'materials',
    label: 'Purity & Sourcing',
    headline: 'Sustainably caught marine collagen blended in the UK.',
    paragraphs: [
      'Founded by Darcy & Maxine Laceby in Wolverhampton, Absolute Collagen is B-Corp certified and committed to clean, honest formulations with zero unnecessary fillers.',
      'Every pouch and carton is widely recyclable, and subscribers save 25% automatically on every box.',
    ],
    details: ['Certified B Corporation', 'Subscribe & Save 25%', '100,000+ Happy Absoluters'],
  },
];

export const AC_PRESS_LOGOS = [
  { name: 'VOGUE', style: 'font-serif tracking-[0.14em] text-[24px] md:text-[30px]' },
  { name: 'BAZAAR', style: 'font-serif tracking-[0.06em] text-[22px] md:text-[28px]' },
  { name: 'HELLO!', style: 'font-black tracking-tight text-[24px] md:text-[28px] bg-[#111] text-[#F7E500] px-2 py-0.5 leading-none' },
  { name: 'The Sun', style: 'font-black italic tracking-tight text-[22px] md:text-[26px] bg-[#111] text-white px-2.5 py-0.5 leading-none' },
  { name: 'MailOnline', style: 'font-serif font-bold tracking-tight text-[20px] md:text-[25px]' },
  { name: 'GRAZIA', style: 'font-sans font-extrabold tracking-[0.08em] text-[20px] md:text-[24px]' },
  { name: 'THE INDEPENDENT', style: 'font-serif tracking-[0.06em] text-[13px] md:text-[15px] font-semibold' },
];

export const AC_CLINICAL_STATS = [
  {
    kicker: 'Results. Guaranteed.',
    number: '100',
    unit: '%',
    caption: 'saw fewer lines and wrinkles**',
  },
  {
    kicker: 'Backed by Science.',
    number: '8000',
    unit: 'mg',
    caption: 'collagen - the clinically proven dose.',
  },
  {
    kicker: 'Worlds largest clinical study.',
    number: '130',
    unit: 'women.',
    caption: "12 weeks. The world's largest* collagen study.",
  },
  {
    kicker: 'Real women. Real results.',
    number: '100',
    unit: ',000+',
    caption: "Happy customers who've tried and loved it.",
  },
];

export const AC_TRIAL_WEEKS = [
  {
    week: 'WEEK 1',
    points: ['Daily consistency', 'Trying different ways to take'],
  },
  {
    week: 'WEEK 6',
    points: ['46% boost in skin elasticity*', '8% improvement in fine lines and wrinkles*'],
  },
  {
    week: 'WEEK 12',
    points: [
      '60% boost in skin elasticity*',
      '20% improvement in fine lines and wrinkles*',
      '32% reduction in facial pore appearance*',
    ],
  },
];

export const AC_CATEGORY_CARDS: Array<{
  title: string;
  subtitle: string;
  category: CollectionCategory;
  image: string;
  backdropImage?: string;
  tone: string;
}> = [
  {
    title: 'Powder Collagen',
    subtitle: 'Up to 50% off',
    category: 'Hammocks',
    image: AC_EDITORIAL_VISUALS.powderLifestyle,
    backdropImage: AC_EDITORIAL_VISUALS.heroCollage,
    tone: '#EAE2D7',
  },
  {
    title: 'Liquid Collagen',
    subtitle: 'Up to 50% off',
    category: 'Bean bags',
    image: AC_EDITORIAL_VISUALS.sachetLifestyle,
    tone: '#F4F0E6',
  },
  {
    title: 'Electrolytes & Collagen',
    subtitle: 'Up to 50% off',
    category: 'Loungers & Daybeds',
    image: AC_EDITORIAL_VISUALS.electrolyteLifestyle,
    tone: '#E7EDF0',
  },
];

export const AC_CUSTOMER_STORIES = [
  {
    id: 'aysha',
    type: 'video' as const,
    name: 'AYSHA · AGE 42',
    productTag: 'Powder Supplement',
    quote:
      '"I love how easy it is to mix and take. I\'ve seen results on my skin, but especially my hair."',
    photo: AC_EDITORIAL_VISUALS.customerAysha,
    bgTone: '#9C826B',
  },
  {
    id: 'lora',
    type: 'review' as const,
    name: 'Lora · Age 46',
    productTag: 'Marine Collagen Powder Sachets',
    quote:
      "I've noticed a huge difference in my hair and my skin. It's perfect in my smoothies — dissolves well and is completely tasteless.",
    productImage: AC_PACKSHOTS.powderPouch,
  },
  {
    id: 'karen',
    type: 'video' as const,
    name: 'KAREN · AGE 51',
    productTag: 'Liquid Supplement',
    quote:
      '"Another thing that I do to help feel my fabulous and keep my face plump. I absolutely love it — it tastes really nice!"',
    photo: AC_EDITORIAL_VISUALS.customerKaren,
    bgTone: '#7D6A5E',
  },
  {
    id: 'kelly',
    type: 'review' as const,
    name: 'Kelly · Age 41',
    productTag: 'Marine Collagen Powder Sachets',
    quote:
      "The taste is totally undetectable when you're putting it into a hot drink or a smoothie, I'm thrilled with the results.",
    productImage: AC_PACKSHOTS.liquidDrink,
  },
];

export const AC_AWARDS = [
  {
    title: 'GET THE GLOSS',
    subtitle: 'WELLNESS AWARDS',
    year: '2025 WINNER',
    dark: true,
  },
  {
    title: "Women's Health",
    subtitle: 'SKINCARE AWARDS',
    year: '2025 WINNER',
    dark: true,
  },
  {
    title: 'CEW BEAUTY',
    subtitle: 'FINALIST',
    year: '2025',
    dark: false,
  },
  {
    title: 'BEAUTY AWARDS',
    subtitle: 'HIGHLY COMMENDED',
    year: '2024',
    dark: false,
  },
];

export const AC_COMMUNITY_REELS = [
  {
    id: 'reel-1',
    caption: 'My 10-second morning glow',
    author: '@sarah_absoluter',
    photo: AC_EDITORIAL_VISUALS.heroCollage,
    tone: '#D5C3B3',
  },
  {
    id: 'reel-2',
    caption: 'The easiest beauty habit.',
    author: '@claire.wellness',
    photo: AC_EDITORIAL_VISUALS.reelRoutine,
    tone: '#BFA48F',
  },
  {
    id: 'reel-3',
    caption: '12 weeks skin & hair check-in',
    author: '@emily.glowup',
    photo: AC_EDITORIAL_VISUALS.customerAysha,
    tone: '#C6B3A8',
  },
  {
    id: 'reel-4',
    caption: 'Why I never skip a sachet',
    author: '@hannah.b',
    photo: AC_EDITORIAL_VISUALS.reelGlow,
    tone: '#A88E7B',
  },
  {
    id: 'reel-5',
    caption: 'Morning powder scoop',
    author: '@nina_rituals',
    photo: AC_EDITORIAL_VISUALS.customerKaren,
    tone: '#CEBEB0',
  },
];
