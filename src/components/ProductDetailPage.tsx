import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ChevronDown,
  ChevronRight,
  Plus,
  Minus,
  Info,
  Bookmark,
  X,
  Check,
} from 'lucide-react';
import {
  Product,
  CurrencyConfig,
  PRODUCTS,
  CUSTOMER_REVIEWS,
  formatPrice,
} from '../data/catalog';
import type { BrandTheme } from '../data/absoluteCollagenCatalog';
import { getVanceProductImageProps, VANCE_PRODUCT_META } from '../data/vanceCatalog';
import { OurStorySection } from './OurStorySection';

interface ProductDetailPageProps {
  brandTheme?: BrandTheme;
  product: Product;
  products?: Product[];
  initialSwatchName?: string;
  currency: CurrencyConfig;
  savedIds: string[];
  recentlyViewedIds: string[];
  onToggleSave: (productId: string) => void;
  onAddToCart: (
    product: Product,
    swatchName: string,
    variantName: string,
    quantity: number
  ) => void;
  onSelectProduct: (product: Product, swatchName?: string) => void;
  onOpenMaterials: () => void;
}

const FEATURE_TABS = [
  {
    title: 'Small-Batch in Bahrain',
    body: 'Hand-crafted weekly in small batches across the Kingdom using vine-ripened chillies, cold-pressed olive oil, and whole Bahraini spices.',
  },
  {
    title: 'Flavor-First Recipes',
    body: 'We balance real dried black lime (Lumi), Bahraini mulberry (Toot), mango, tamarind, and sun-dried shagra so heat lifts the dish instead of masking it.',
  },
  {
    title: 'Prescriptive Heat Tiers',
    body: 'Clearly calibrated across Mild (Gold Band), Hot (Red Band), and Extreme (Black & Fire) so every table from family meals to spice dares is covered.',
  },
  {
    title: 'Red-Lid Craft Jars',
    body: 'Our signature glass jars lock in briny Wanaseh olives, coarse Ala Kyfik chilli crunch, and fiery Maabooch Shagra under crimson metallic seals.',
  },
  {
    title: 'Same-Day Island Dispatch',
    body: 'Ordered fresh and delivered across Manama, Riffa, Muharraq, and Saar with direct hotline support at +973 37727227 and +973 77989999.',
  },
];

const AC_FEATURE_TABS = [
  {
    title: 'Clinically Proven 8000mg',
    body: 'Each daily sachet delivers 8,000mg of Type 1 hydrolysed marine collagen peptides—the exact active dose proven in our 12-week trial.',
  },
  {
    title: '130-Woman Clinical Trial',
    body: 'Tested in the world’s largest independent double-blind, placebo-controlled collagen clinical study with over 30,000 skin measurements.',
  },
  {
    title: 'Fast Bioavailability',
    body: 'Enzymatically hydrolysed below 2,000 Daltons and paired with Vitamin C so peptides absorb rapidly into your morning routine.',
  },
  {
    title: 'Fruity & Zero-Taste',
    body: 'Choose ready-to-drink Mango & Mandarin, Raspberry liquids, or neutral dissolvable powder for hot coffee and smoothies.',
  },
  {
    title: 'Visible Results in 12 Weeks',
    body: '100% of clinical trial participants experienced fewer fine lines and wrinkles alongside a 60% average boost in skin elasticity.',
  },
];

const KALEIDO_FEATURE_TABS = [
  {
    title: 'Sensitive Skin Safe',
    body: 'Strictly nickel-free surgical posts and hypoallergenic eco-brass cores allow delicate ears to shine from morning to night with zero irritation.',
  },
  {
    title: 'Waterproof PVD 316L',
    body: 'Physical Vapor Deposition seals 18K gold molecularly onto surgical steel—engineered for Singapore humidity, workouts, and daily showers.',
  },
  {
    title: '35+ Solitaire Shades',
    body: 'Inspired by our ION Orchard and Wisma Atria stone bar, each optical 5A cubic zirconia is precision-cut to refract natural daylight.',
  },
  {
    title: 'Featherlight Clasps',
    body: 'Low-profile click-hinge hoops, flatback studs, and adjustable extension chains prevent snagging on hair, knitwear, or pillows.',
  },
  {
    title: 'Anti-Tarnish Storage',
    body: 'Every piece ships in a protective Keepsake pouch, with a complimentary cream Linen Travel Box on orders over S$80.',
  },
];

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({
  brandTheme = 'kora',
  product,
  products = PRODUCTS,
  initialSwatchName,
  currency,
  savedIds,
  recentlyViewedIds,
  onToggleSave,
  onAddToCart,
  onSelectProduct,
  onOpenMaterials,
}) => {
  const isAc = brandTheme === 'absolutecollagen';
  const isKaleido = brandTheme === 'kaleido';
  const showDecimals = true;
  const activeFeatureTabs = isAc
    ? AC_FEATURE_TABS
    : isKaleido
    ? KALEIDO_FEATURE_TABS
    : FEATURE_TABS;
  const defaultSwatch =
    product.swatches.find((s) => s.name === initialSwatchName) ||
    product.swatches[0];

  const [selectedMill, setSelectedMill] = useState<'Source' | 'Ostuni'>(
    defaultSwatch.mill
  );
  const [selectedSwatch, setSelectedSwatch] = useState(defaultSwatch);
  const [selectedVariant, setSelectedVariant] = useState(product.variants[0]);
  const [stageMode, setStageMode] = useState<'PRODUCT' | 'FABRIC'>('PRODUCT');
  const [readMoreExpanded, setReadMoreExpanded] = useState(false);
  const [openAccordion, setOpenAccordion] = useState<string | null>(null);
  const [activeFeatureIdx, setActiveFeatureIdx] = useState(0);
  const [relatedTab, setRelatedTab] = useState<'RECOMMENDED' | 'RECENT'>(
    'RECOMMENDED'
  );
  const [stickyDropdownOpen, setStickyDropdownOpen] = useState(false);

  // Sample Request modal state
  const [sampleModalOpen, setSampleModalOpen] = useState(false);
  const [sampleSubmitted, setSampleSubmitted] = useState(false);
  const [sampleAddress, setSampleAddress] = useState('');

  useEffect(() => {
    const sw =
      product.swatches.find((s) => s.name === initialSwatchName) ||
      product.swatches[0];
    setSelectedSwatch(sw);
    setSelectedMill(sw.mill);
    setSelectedVariant(product.variants[0]);
    setStageMode('PRODUCT');
    setReadMoreExpanded(false);
    setOpenAccordion(null);
    setStickyDropdownOpen(false);
  }, [product.id, initialSwatchName]);

  const isSaved = savedIds.includes(product.id);
  const millFullLabel = isAc
    ? selectedSwatch.mill === 'Ostuni'
      ? 'Supercharged Blend'
      : 'Classic Citrus & Berry'
    : isKaleido
    ? selectedSwatch.mill === 'Ostuni'
      ? '18K Gold Plated'
      : 'Rhodium & 316L PVD'
    : selectedSwatch.mill === 'Ostuni'
    ? 'Reserve Batch'
    : 'House Prescription';
  const vanceMeta = VANCE_PRODUCT_META[product.id];
  const stageImgProps = getVanceProductImageProps(product.id, product.image);

  const pairsWithProducts = product.pairsWithIds
    .map((id) => products.find((p) => p.id === id))
    .filter((p): p is Product => Boolean(p));

  const companionProduct =
    pairsWithProducts[0] || products.find((p) => p.id !== product.id) || products[0];

  const orderedSwatches = [
    ...product.swatches.filter((s) => s.mill === selectedMill),
    ...product.swatches.filter((s) => s.mill !== selectedMill),
  ];

  const recommendedProducts = products.filter((p) => p.id !== product.id).slice(0, 3);
  const recentProducts = recentlyViewedIds
    .filter((id) => id !== product.id)
    .map((id) => products.find((p) => p.id === id))
    .filter((p): p is Product => Boolean(p))
    .slice(0, 3);

  const displayedRelated =
    relatedTab === 'RECENT' && recentProducts.length > 0
      ? recentProducts
      : recommendedProducts;

  const featureImages =
    product.gallery.length >= 3
      ? [
          product.gallery[0],
          product.gallery[1],
          product.gallery[2],
          product.gallery[0],
          product.gallery[1],
        ]
      : Array(5).fill(product.image);

  const galleryImages = [
    product.gallery[0] || product.image,
    product.gallery[1] || product.image,
    product.gallery[2] || product.gallery[0] || product.image,
  ];

  return (
    <div
      className={`text-[#000000] ${
        isAc
          ? 'bg-[#FFFFFF] pt-3 md:pt-4'
          : isKaleido
          ? 'bg-[#FFFFFF] pt-4 md:pt-6'
          : 'bg-[#FBF7EF] pt-4 md:pt-6'
      }`}
    >
      {/* Top 3-Panel Editorial Gallery Strip — Horizontal Snap Scroller on Mobile */}
      <section
        className={`flex md:grid md:grid-cols-3 gap-1.5 px-5 md:px-1.5 overflow-x-auto md:overflow-visible no-scrollbar snap-x snap-mandatory ${
          isAc || isKaleido ? 'bg-[#FFFFFF]' : 'bg-[#FBF7EF]'
        }`}
      >
        {galleryImages.map((imgSrc, idx) => (
          <div
            key={`${product.id}-gal-${idx}`}
            className={`relative aspect-[4/3.6] overflow-hidden w-[86vw] shrink-0 snap-start md:w-auto ${
              isAc
                ? 'bg-[#F4F4F4] p-4 flex items-center justify-center'
                : isKaleido
                ? 'bg-[#F5F3EE]'
                : 'bg-[#F3F0EA]'
            }`}
          >
            {idx === 0 && (isAc || isKaleido ? product.giftBadge || product.discountBadge || product.isNew : product.isNew) && (
              <span
                className={`absolute top-3 left-3 z-10 text-[10px] uppercase tracking-[0.07em] font-semibold px-2.5 py-0.5 ${
                  isAc
                    ? 'bg-[#F7E500] text-[#000000]'
                    : isKaleido
                    ? 'bg-[#FAF8F5]/95 text-[#1C1B19] border border-[#E6E2D8]'
                    : 'text-[#FBF7EF] bg-black/30 backdrop-blur-xs'
                }`}
              >
                {isAc
                  ? product.giftBadge || `${product.discountBadge} OFF`
                  : isKaleido
                  ? product.giftBadge || 'NEW IN'
                  : 'NEW'}
              </span>
            )}
            {idx === 2 && (
              <button
                type="button"
                onClick={() => onToggleSave(product.id)}
                aria-label={isSaved ? 'Remove bookmark' : 'Save piece'}
                className={`absolute top-3 right-3 z-10 p-2 rounded-full text-[#262525] cursor-pointer ${
                  isAc
                    ? 'bg-white/95 hover:bg-[#F7E500]'
                    : isKaleido
                    ? 'bg-white/90 hover:bg-[#F5F3EE]'
                    : 'bg-[#FBF7EF]/90 hover:bg-[#FBF7EF]'
                }`}
              >
                <Bookmark
                  className={`w-4 h-4 stroke-[1.5] ${isSaved ? 'fill-[#000000]' : ''}`}
                />
              </button>
            )}
            <img
              src={imgSrc}
              alt={`${product.name} gallery ${idx + 1}`}
              referrerPolicy="no-referrer"
              className={`w-full h-full ${isAc ? 'object-contain' : 'object-cover'}`}
            />
          </div>
        ))}
      </section>

      {/* Sticky Sub-Header Bar */}
      <div
        className={`z-30 backdrop-blur-md border-b ${
            isAc
            ? 'sticky top-0 bg-[#FFFFFF]/95 border-[#E5E5E5]'
            : isKaleido
            ? 'sticky top-0 bg-[#FAF8F5]/95 border-[#E6E2D8]'
            : 'sticky top-[92px] bg-[#FBF7EF]/95 border-[#D7D4CF]'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-5 md:px-8 h-[56px] md:h-[64px] flex items-center justify-between gap-3 md:gap-4">
          <p
            className={`text-[15px] sm:text-[18px] md:text-[22px] tracking-[-0.02em] truncate ${
              isAc
                ? 'font-serif-editorial text-[#111111]'
                : isKaleido
                ? 'font-serif-editorial text-[#1C1B19]'
                : 'font-normal text-[#262525]'
            }`}
          >
            {product.name} - {selectedVariant}
          </p>

          <div className="relative hidden md:block">
            <button
              type="button"
              onClick={() => setStickyDropdownOpen((prev) => !prev)}
              className={`inline-flex items-center gap-2.5 text-[12px] text-[#262525] py-1.5 px-3 transition-colors cursor-pointer ${
                isAc ? 'hover:bg-[#F4F4F4]' : 'hover:bg-[#F3F0EA]'
              }`}
            >
              <span
                className="w-4 h-4 border border-[#D7D4CF] shrink-0"
                style={{ backgroundColor: selectedSwatch.hex }}
              />
              <span>
                {millFullLabel} - {selectedSwatch.name}
              </span>
              <ChevronDown className="w-3.5 h-3.5 text-[#5C5951]" />
            </button>

            {stickyDropdownOpen && (
              <div
                className={`absolute left-0 top-full mt-1 w-64 border border-[#D7D4CF] shadow-lg py-1 z-40 ${
                  isAc || isKaleido ? 'bg-[#FFFFFF]' : 'bg-[#FBF7EF]'
                }`}
              >
                {product.swatches.map((sw) => (
                  <button
                    key={sw.name}
                    type="button"
                    onClick={() => {
                      setSelectedSwatch(sw);
                      setSelectedMill(sw.mill);
                      setStickyDropdownOpen(false);
                    }}
                    className={`w-full px-3.5 py-2 flex items-center gap-2.5 text-left text-[12px] cursor-pointer ${
                      isAc || isKaleido ? 'hover:bg-[#F5F3EE]' : 'hover:bg-[#F3F0EA]'
                    }`}
                  >
                    <span
                      className="w-3.5 h-3.5 border border-[#D7D4CF] shrink-0"
                      style={{ backgroundColor: sw.hex }}
                    />
                    <span className="truncate">
                      {sw.name}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() =>
              onAddToCart(product, selectedSwatch.name, selectedVariant, 1)
            }
            className={`px-5 sm:px-8 md:px-12 py-2.5 md:py-3 rounded-full text-[10px] uppercase tracking-[0.08em] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              isAc
                ? 'bg-[#F7E500] text-[#000000] border border-[#000000] font-bold hover:bg-[#000000] hover:text-[#F7E500]'
                : isKaleido
                ? 'bg-[#1C1B19] text-[#FFFFFF] font-medium hover:bg-[#B69156]'
                : 'bg-[#000000] text-[#FBF7EF] font-medium hover:bg-[#262525]'
            }`}
          >
            {isAc || isKaleido ? 'ADD TO BAG' : 'ADD TO CART'} - {formatPrice(product.priceUsd, currency, showDecimals)}
          </button>
        </div>
      </div>

      {/* 3-Column Configurator Grid */}
      <section className="max-w-[1440px] mx-auto px-5 md:px-8 pt-10 pb-20 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Column 1: Collection Description, Bullets & Pairs Well With */}
        <div className="lg:col-span-3 space-y-6">
          <div className="space-y-3">
            <p className="text-[10px] uppercase tracking-[0.07em] font-medium text-[#5C5951]">
              {product.collection}
            </p>
            <p className="text-[12px] leading-[1.6] text-[#262525]">
              {product.description}
            </p>
            <div className="flex items-baseline gap-2.5">
              <p className="text-[18px] font-bold text-[#111111] tabular-nums">
                {formatPrice(product.priceUsd, currency, showDecimals)}
              </p>
              {showDecimals && product.compareAtUsd && (
                <p className="text-[13px] line-through text-[#888888] tabular-nums">
                  {formatPrice(product.compareAtUsd, currency, true)}
                </p>
              )}
              {isAc && product.discountBadge && (
                <span className="px-2 py-0.5 bg-[#F7E500] text-[#000000] text-[9px] font-bold uppercase">
                  SAVE {product.discountBadge}
                </span>
              )}
              {isKaleido && product.giftBadge && (
                <span className="px-2 py-0.5 bg-[#F5F3EE] border border-[#E6E2D8] text-[#1C1B19] text-[9px] font-medium uppercase">
                  {product.giftBadge}
                </span>
              )}
            </div>
          </div>

          <ul className="space-y-1.5 text-[11px] text-[#5C5951] pl-3.5 list-disc m-0">
            {product.bullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>

          {/* Pairs well with compact card */}
          {companionProduct && (
            <div className="pt-8 space-y-2.5">
              <p className="text-[12px] text-[#262525]">Pairs well with</p>
              <div className={`${isAc ? 'bg-[#F4F4F4]' : isKaleido ? 'bg-[#F5F3EE]' : 'bg-[#F3F0EA]'} p-3 flex items-center gap-3.5`}>
                <button
                  type="button"
                  onClick={() => onSelectProduct(companionProduct)}
                  className="w-16 h-14 bg-white/80 shrink-0 p-1 flex items-center justify-center overflow-hidden cursor-pointer"
                >
                  {(() => {
                    const compProps = getVanceProductImageProps(companionProduct.id, companionProduct.image);
                    return (
                      <img
                        src={companionProduct.image}
                        alt={companionProduct.name}
                        referrerPolicy="no-referrer"
                        style={compProps.style}
                        className={`w-full h-full ${isAc ? 'object-contain' : compProps.className}`}
                      />
                    );
                  })()}
                </button>
                <div className="flex-1 min-w-0">
                  <button
                    type="button"
                    onClick={() => onSelectProduct(companionProduct)}
                    className="text-[11px] font-medium text-[#262525] truncate block hover:underline cursor-pointer"
                  >
                    {companionProduct.name}
                  </button>
                  <p className="text-[11px] text-[#5C5951] tabular-nums">
                    {formatPrice(companionProduct.priceUsd, currency, showDecimals)}
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      onAddToCart(
                        companionProduct,
                        companionProduct.swatches[0].name,
                        companionProduct.variants[0],
                        1
                      )
                    }
                    className={`mt-1.5 px-4 py-1 rounded-full border text-[9px] uppercase tracking-[0.07em] transition-colors cursor-pointer ${
                      isAc
                        ? 'border-[#000000] bg-[#F7E500] text-[#000000] font-bold hover:bg-[#000000] hover:text-[#F7E500]'
                        : isKaleido
                        ? 'border-[#1C1B19] text-[#1C1B19] hover:bg-[#1C1B19] hover:text-[#FFFFFF]'
                        : 'border-[#5C5951]/70 text-[#262525] hover:bg-[#000000] hover:text-[#FBF7EF]'
                    }`}
                  >
                    ADD
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Column 2: Center Studio Stage */}
        <div className="lg:col-span-6">
          <div
            className={`relative aspect-[4/4.3] p-6 md:p-8 flex flex-col justify-between overflow-hidden ${
              isAc ? 'bg-[#F4F4F4]' : isKaleido ? 'bg-[#F5F3EE]' : 'bg-[#F3F0EA]'
            }`}
          >
            {/* Top-left Mode Tabs */}
            <div className="relative z-10 flex items-center gap-5 text-[10px] uppercase tracking-[0.07em]">
              <button
                type="button"
                onClick={() => setStageMode('PRODUCT')}
                className={`cursor-pointer transition-colors ${
                  stageMode === 'PRODUCT'
                    ? 'text-[#000000] font-medium'
                    : 'text-[#848484] hover:text-[#262525]'
                }`}
              >
                PRODUCT
              </button>
              <button
                type="button"
                onClick={() => setStageMode('FABRIC')}
                className={`cursor-pointer transition-colors ${
                  stageMode === 'FABRIC'
                    ? 'text-[#000000] font-medium'
                    : 'text-[#848484] hover:text-[#262525]'
                }`}
              >
                {isAc ? 'FORMULA' : isKaleido ? 'PLATING' : 'HEAT & CRAFT'}
              </button>
            </div>

            <AnimatePresence mode="wait">
              {stageMode === 'PRODUCT' ? (
                <motion.div
                  key="stage-product"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="flex-1 flex items-center justify-center my-4 overflow-hidden"
                >
                  <img
                    src={product.image}
                    alt={`${product.name} in ${selectedSwatch.name}`}
                    referrerPolicy="no-referrer"
                    style={stageImgProps.style}
                    className={`w-full h-full max-h-[380px] ${
                      isAc ? 'object-contain' : stageImgProps.className
                    }`}
                  />
                </motion.div>
              ) : (
                <motion.div
                  key={`stage-fabric-${selectedSwatch.name}`}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="flex-1 flex flex-col items-center justify-center my-4 space-y-4"
                >
                  <div
                    className="w-64 h-64 sm:w-72 sm:h-72 border border-[#D7D4CF] shadow-inner relative overflow-hidden"
                    style={{
                      backgroundColor: selectedSwatch.hex,
                      backgroundImage:
                        'radial-gradient(circle at 35% 30%, rgba(255,255,255,0.4), transparent 65%)',
                    }}
                  >
                    <div className="absolute bottom-3 left-3 bg-white/95 px-2.5 py-1 text-[10px] uppercase tracking-[0.06em] text-[#262525] font-medium">
                      {isAc
                        ? '8000mg Hydrolysed Peptides'
                        : isKaleido
                        ? 'Triple-Plated Hypoallergenic'
                        : selectedSwatch.mill === 'Ostuni'
                        ? 'Dr. Chilli Reserve Batch'
                        : 'Dr. Chilli House Blend'}
                    </div>
                  </div>
                  <div className="text-center space-y-0.5">
                    <p className="text-[14px] text-[#262525]">{selectedSwatch.name}</p>
                    <p className="text-[11px] text-[#5C5951]">
                      {selectedSwatch.textureNote} · {isAc ? '<2000 Dalton Marine' : isKaleido ? 'Nickel-Free Spec' : 'Bahrain Small-Batch · 100% Real Chillies'}
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="flex items-center justify-between text-[11px] text-[#5C5951]">
              <span>
                {selectedSwatch.name} · {selectedVariant}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span
                  className="w-2.5 h-2.5 rounded-full border border-[#D7D4CF]"
                  style={{ backgroundColor: selectedSwatch.hex }}
                />
                {millFullLabel}
              </span>
            </div>
          </div>
        </div>

        {/* Column 3: Mill / Metal Tabs + Swatches */}
        <div className="lg:col-span-3 space-y-6">
          <div>
            <div className="flex items-center justify-between pb-3">
              <div className="flex items-center gap-4 text-[12px]">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedMill('Source');
                    const firstSource = product.swatches.find(
                      (s) => s.mill === 'Source'
                    );
                    if (firstSource) setSelectedSwatch(firstSource);
                  }}
                  className={`cursor-pointer ${
                    selectedMill === 'Source'
                      ? 'text-[#000000] font-medium underline underline-offset-4'
                      : 'text-[#848484] hover:text-[#262525]'
                  }`}
                >
                  {isAc ? 'Classic Blends' : isKaleido ? 'Rhodium & Shades' : 'House Band'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedMill('Ostuni');
                    const firstOstuni = product.swatches.find(
                      (s) => s.mill === 'Ostuni'
                    );
                    if (firstOstuni) setSelectedSwatch(firstOstuni);
                  }}
                  className={`cursor-pointer ${
                    selectedMill === 'Ostuni'
                      ? 'text-[#000000] font-medium underline underline-offset-4'
                      : 'text-[#848484] hover:text-[#262525]'
                  }`}
                >
                  {isAc ? 'Supercharged' : isKaleido ? '18K Gold' : 'Reserve'}
                </button>
              </div>
              <button
                type="button"
                onClick={onOpenMaterials}
                aria-label="Material information"
                className="text-[#5C5951] hover:text-[#000000] cursor-pointer"
              >
                <Info className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-4 gap-1.5">
              {orderedSwatches.slice(0, 8).map((swatch) => {
                const active = swatch.name === selectedSwatch.name;
                return (
                  <button
                    key={swatch.name}
                    type="button"
                    title={`${swatch.name}`}
                    onClick={() => {
                      setSelectedSwatch(swatch);
                      setSelectedMill(swatch.mill);
                    }}
                    className={`relative aspect-square overflow-hidden border transition-all cursor-pointer ${
                      active
                        ? 'border-[#262525]'
                        : 'border-[#D7D4CF] hover:border-[#5C5951]'
                    }`}
                    style={{
                      backgroundColor: swatch.hex,
                    }}
                  >
                    {active && (
                      <span className="absolute inset-0 flex items-center justify-center">
                        <span className="w-2.5 h-2.5 rounded-full bg-white shadow-xs" />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            <p className="mt-2.5 text-[12px] text-[#262525]">{selectedSwatch.name}</p>

            <button
              type="button"
              onClick={() => {
                setSampleSubmitted(false);
                setSampleModalOpen(true);
              }}
              className="mt-4 inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.07em] font-medium text-[#262525] hover:text-[#D7191F] cursor-pointer"
            >
              <span>
                {isAc
                  ? 'CLAIM 7-DAY TRIAL'
                  : isKaleido
                  ? 'RING SIZING & CARE GUIDE'
                  : 'WHOLESALE & TASTING INQUIRY'}
              </span>
              <ChevronRight className="w-3 h-3" />
            </button>
          </div>

          {product.timberOption && (
            <div className="pt-4 border-t border-[#D7D4CF] space-y-2.5">
              <div className="flex items-center justify-between text-[12px] text-[#262525]">
                <span>{isAc ? 'Routine Plan' : isKaleido ? 'Skin Comfort' : 'Heat Level'}</span>
                <Info className="w-3.5 h-3.5 text-[#5C5951]" />
              </div>
              <div
                className={`w-12 aspect-square relative border border-[#262525] flex items-center justify-center ${
                  isAc ? 'bg-[#F7E500]' : isKaleido ? 'bg-[#B69156]' : 'bg-[#D7191F]'
                }`}
              >
                <span className={`w-2.5 h-2.5 rounded-full ${isAc ? 'bg-[#000000]' : 'bg-white'}`} />
              </div>
              <p className="text-[11px] text-[#262525]">{product.timberOption}</p>
            </div>
          )}

          {/* Bottle Size / Variant Selector + View Specs Anchor */}
          <div className="pt-2 border-t border-[#D7D4CF] divide-y divide-[#D7D4CF]">
            <div className="py-2.5 flex items-center justify-between">
              <select
                aria-label="Select configuration"
                value={selectedVariant}
                onChange={(e) => setSelectedVariant(e.target.value)}
                className="w-full bg-transparent text-[12px] text-[#262525] focus:outline-none cursor-pointer"
              >
                {product.variants.map((v) => (
                  <option key={v} value={v}>
                    {v}
                  </option>
                ))}
              </select>
            </div>

            <div className="py-2.5">
              <button
                type="button"
                onClick={() =>
                  document
                    .getElementById('pdp-dimensions')
                    ?.scrollIntoView({ behavior: 'smooth' })
                }
                className="text-[12px] text-[#262525] hover:underline cursor-pointer"
              >
                {isAc
                  ? 'View Dosage & Pack Specs'
                  : isKaleido
                  ? 'View Jewellery Measurements'
                  : 'View Bottle & Heat Specs'}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* DETAILS + Editorial Headline + 4 Accordions */}
      <section className="max-w-[1440px] mx-auto px-5 md:px-8 py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-4 flex items-center gap-12 text-[10px] uppercase tracking-[0.07em] text-[#5C5951]">
          <span>{isAc ? 'CLINICAL FORMULA' : isKaleido ? 'CRAFT & METALS' : 'DETAILS'}</span>
          <span>{product.subType}</span>
        </div>

        <div className="lg:col-span-8 space-y-6">
          <div className="space-y-4">
            <h2
              className={`text-[24px] sm:text-[30px] md:text-[34px] leading-[1.2] text-[#262525] ${
                isAc || isKaleido
                  ? 'font-serif-editorial italic text-[#111111]'
                  : 'font-normal tracking-[-0.02em]'
              }`}
            >
              {product.headlineDescription}
            </h2>
            {readMoreExpanded ? (
              <p className="text-[20px] sm:text-[24px] font-normal leading-[1.3] text-[#262525]">
                {product.extendedDescription}
              </p>
            ) : (
              <p className="text-[20px] sm:text-[24px] font-normal leading-[1.3] text-[#262525] line-clamp-2">
                {product.extendedDescription}
              </p>
            )}
            <button
              type="button"
              onClick={() => setReadMoreExpanded((prev) => !prev)}
              className="text-[10px] uppercase tracking-[0.07em] font-medium text-[#262525] border-b border-[#000000] pb-0.5 cursor-pointer"
            >
              {readMoreExpanded ? 'READ LESS' : 'READ MORE'}
            </button>
          </div>

          <div className="pt-8 divide-y divide-[#D7D4CF] border-t border-b border-[#D7D4CF]">
            {(isAc
              ? [
                  {
                    key: 'specs',
                    label: 'Nutritional & Active Spec',
                    content: (
                      <ul className="space-y-1.5 text-[13px] text-[#5C5951] pl-4 list-disc">
                        {product.materials.map((m) => (
                          <li key={m}>{m}</li>
                        ))}
                        <li>
                          Serving Spec: {product.dimensionsFront.width} · {product.dimensionsFront.height}
                        </li>
                      </ul>
                    ),
                  },
                  {
                    key: 'shipping',
                    label: 'Letterbox Delivery & Returns',
                    content: (
                      <p className="text-[13px] text-[#5C5951] leading-[1.6]">
                        Dispatched same day in letterbox-friendly recyclable packaging with complimentary Royal Mail Tracked delivery across the UK. Pause, skip, or cancel anytime.
                      </p>
                    ),
                  },
                  {
                    key: 'warranty',
                    label: 'Clinical Guarantee',
                    content: (
                      <p className="text-[13px] text-[#5C5951] leading-[1.6]">
                        Backed by our 12-week 130-woman double-blind placebo study and 30-day unopened return guarantee.
                      </p>
                    ),
                  },
                  {
                    key: 'care',
                    label: 'How to Take & Store',
                    content: (
                      <p className="text-[13px] text-[#5C5951] leading-[1.6]">
                        Take one sachet straight from the packet or stir one scoop into warm coffee, juice, or water daily. Store below 25°C away from direct sunlight.
                      </p>
                    ),
                  },
                ]
              : isKaleido
              ? [
                  {
                    key: 'specs',
                    label: 'Metals, Plating & Dimensions',
                    content: (
                      <ul className="space-y-1.5 text-[13px] text-[#5C5951] pl-4 list-disc">
                        {product.materials.map((m) => (
                          <li key={m}>{m}</li>
                        ))}
                        <li>
                          Sizing: {product.dimensionsFront.width} × {product.dimensionsFront.height} · {product.dimensionsSide.length}
                        </li>
                      </ul>
                    ),
                  },
                  {
                    key: 'shipping',
                    label: 'Singapore Local Delivery & Pickup',
                    content: (
                      <p className="text-[13px] text-[#5C5951] leading-[1.6]">
                        Enjoy complimentary local delivery in Singapore on orders over S$30, or collect same-day from our boutiques at ION Orchard, Wisma Atria, Bugis Junction, VivoCity, or Tampines Mall.
                      </p>
                    ),
                  },
                  {
                    key: 'warranty',
                    label: 'Hypoallergenic & Tarnish Policy',
                    content: (
                      <p className="text-[13px] text-[#5C5951] leading-[1.6]">
                        All Kaleido Jewellery pieces are strictly nickel-safe for sensitive skin. Waterproof 316L PVD steel styles carry a 1-year anti-tarnish finish guarantee.
                      </p>
                    ),
                  },
                  {
                    key: 'care',
                    label: 'Jewellery Care Guide',
                    content: (
                      <p className="text-[13px] text-[#5C5951] leading-[1.6]">
                        Wipe gently after wear with the included Kaleido microfibre cloth and store dry inside a sealed linen compartment away from direct perfume spray.
                      </p>
                    ),
                  },
                ]
              : [
                  {
                    key: 'specs',
                    label: 'Ingredients & Heat Specs',
                    content: (
                      <ul className="space-y-1.5 text-[13px] text-[#5C5951] pl-4 list-disc">
                        {product.materials.map((m) => (
                          <li key={m}>{m}</li>
                        ))}
                        <li>Pack &amp; Serving Spec: {product.variants.join(' / ')} · {vanceMeta?.heelHeight || 'Small-Batch'} Heat</li>
                      </ul>
                    ),
                  },
                  {
                    key: 'shipping',
                    label: 'Bahrain Delivery & Hotline',
                    content: (
                      <p className="text-[13px] text-[#5C5951] leading-[1.6]">
                        Same-day islandwide dispatch across Manama, Riffa, Muharraq, and Saar. For bulk orders or urgent dispatch, call +973 37727227 or +973 77989999.
                      </p>
                    ),
                  },
                  {
                    key: 'warranty',
                    label: 'Small-Batch Freshness Guarantee',
                    content: (
                      <p className="text-[13px] text-[#5C5951] leading-[1.6]">
                        Hand-filled weekly in Bahrain with 100% real whole chillies, herbs, and spices — zero artificial extract heat or synthetic fillers.
                      </p>
                    ),
                  },
                  {
                    key: 'care',
                    label: 'Storage & Pairing Guide',
                    content: (
                      <p className="text-[13px] text-[#5C5951] leading-[1.6]">
                        Shake well before drizzling and refrigerate after opening. Spoon Wanaseh olives or Maabooch Shagra with a clean dry utensil for lasting crispness.
                      </p>
                    ),
                  },
                ]
            ).map((item) => {
              const open = openAccordion === item.key;
              return (
                <div key={item.key} className="py-4">
                  <button
                    type="button"
                    onClick={() =>
                      setOpenAccordion(open ? null : item.key)
                    }
                    className="w-full flex items-center justify-between text-left text-[12px] text-[#262525] cursor-pointer"
                  >
                    <span>{item.label}</span>
                    {open ? (
                      <Minus className="w-4 h-4 text-[#5C5951]" />
                    ) : (
                      <Plus className="w-4 h-4 text-[#5C5951]" />
                    )}
                  </button>
                  {open && <div className="mt-3 pr-8">{item.content}</div>}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Full-Width Lifestyle Interlude */}
      <section className="w-full h-[460px] md:h-[600px] overflow-hidden bg-[#262525]">
        <img
          src={product.gallery[1] || product.image}
          alt={`${product.name} architectural setting`}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover"
        />
      </section>

      {/* 5-Feature Showcase — Horizontal Scroller on Mobile, 2-Column Split on Desktop */}
      <section className={`${isAc || isKaleido ? 'bg-[#FFFFFF]' : 'bg-[#FBF7EF]'} py-14 md:py-28`}>
        {/* Mobile Horizontal Feature Scroller */}
        <div className="lg:hidden px-5">
          <p className="text-[10px] uppercase tracking-[0.08em] text-[#5C5951] mb-4">
            {isAc ? 'CLINICAL HIGHLIGHTS' : isKaleido ? 'ATELIER CRAFT HIGHLIGHTS' : 'DESIGN HIGHLIGHTS'}
          </p>
          <div className="flex gap-3.5 overflow-x-auto no-scrollbar snap-x snap-mandatory -mx-5 px-5 pb-2">
            {activeFeatureTabs.map((feat, idx) => (
              <div
                key={feat.title}
                className={`w-[82vw] max-w-[340px] shrink-0 snap-start flex flex-col ${
                  isAc ? 'bg-[#F4F4F4]' : isKaleido ? 'bg-[#F5F3EE]' : 'bg-[#F3F0EA]'
                }`}
              >
                <div className="aspect-[4/4.2] w-full overflow-hidden bg-[#EFEBE5] flex items-center justify-center p-3">
                  <img
                    src={featureImages[idx]}
                    alt={feat.title}
                    referrerPolicy="no-referrer"
                    className={`w-full h-full ${isAc ? 'object-contain' : 'object-cover'}`}
                  />
                </div>
                <div className="p-5 space-y-2">
                  <h3 className="text-[22px] font-normal tracking-[-0.02em] text-[#262525]">
                    {feat.title}
                  </h3>
                  <p className="text-[13px] leading-[1.6] text-[#5C5951]">
                    {feat.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Desktop 2-Column Showcase */}
        <div className="hidden lg:grid max-w-[1440px] mx-auto px-8 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 flex items-end gap-3">
            <div
              className={`flex-1 aspect-[3/4] overflow-hidden relative flex items-center justify-center p-4 ${
                isAc ? 'bg-[#F4F4F4]' : isKaleido ? 'bg-[#F5F3EE]' : 'bg-[#F3F0EA]'
              }`}
            >
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeFeatureIdx}
                  src={featureImages[activeFeatureIdx]}
                  alt={activeFeatureTabs[activeFeatureIdx].title}
                  referrerPolicy="no-referrer"
                  initial={{ opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className={`w-full h-full ${isAc ? 'object-contain' : 'object-cover'}`}
                />
              </AnimatePresence>
            </div>

            <div className="flex flex-col gap-2 w-12 shrink-0">
              {activeFeatureTabs.map((feat, idx) => {
                const active = idx === activeFeatureIdx;
                return (
                  <button
                    key={feat.title}
                    type="button"
                    onClick={() => setActiveFeatureIdx(idx)}
                    aria-label={feat.title}
                    className={`aspect-square overflow-hidden border transition-opacity cursor-pointer ${
                      active
                        ? 'border-[#000000] opacity-100'
                        : 'border-transparent opacity-45 hover:opacity-85'
                    }`}
                  >
                    <img
                      src={featureImages[idx]}
                      alt={feat.title}
                      referrerPolicy="no-referrer"
                      className={`w-full h-full ${isAc ? 'object-contain bg-[#F4F4F4]' : 'object-cover'}`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-7 lg:pl-8 flex flex-col justify-start">
            <div className="space-y-1">
              {activeFeatureTabs.map((feat, idx) => {
                const active = idx === activeFeatureIdx;
                return (
                  <button
                    key={feat.title}
                    type="button"
                    onClick={() => setActiveFeatureIdx(idx)}
                    className={`flex items-center gap-4 text-left text-[38px] font-normal tracking-[-0.02em] leading-[1.15] transition-colors cursor-pointer ${
                      active
                        ? 'text-[#262525]'
                        : 'text-[#9B978F] hover:text-[#5C5951]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="pdp-feature-dash"
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className={`inline-block w-6 h-[2px] shrink-0 ${
                          isAc
                            ? 'bg-[#F7E500] border border-[#000000]'
                            : isKaleido
                            ? 'bg-[#B69156]'
                            : 'bg-[#262525]'
                        }`}
                        aria-hidden="true"
                      />
                    )}
                    <span>{feat.title}</span>
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.p
                key={activeFeatureIdx}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="mt-8 text-[14px] leading-[1.6] text-[#5C5951] max-w-sm"
              >
                {activeFeatureTabs[activeFeatureIdx].body}
              </motion.p>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Architectural Technical Dimensions / Dosage / Jewellery Sizing Cards */}
      <section
        id="pdp-dimensions"
        className="max-w-[1440px] mx-auto px-5 md:px-8 pb-16 md:pb-24"
      >
        <h2
          className={`text-[30px] md:text-[38px] mb-6 ${
            isAc || isKaleido
              ? 'font-serif-editorial italic text-[#111111]'
              : 'font-normal tracking-[-0.02em] text-[#262525]'
          }`}
        >
          {isAc ? 'Dosage & Pack Specs' : isKaleido ? 'Jewellery Fit & Plating Specs' : 'Bottle & Heat Prescription Specs'}
        </h2>

        {isAc ? (
          <div className="flex md:grid md:grid-cols-2 gap-3.5 md:gap-4 overflow-x-auto md:overflow-visible no-scrollbar snap-x snap-mandatory -mx-5 px-5 md:mx-0 md:px-0">
            <div className="bg-[#F4F4F4] p-6 md:p-8 aspect-[16/10] flex flex-col justify-between w-[86vw] md:w-auto shrink-0 snap-start border border-[#E5E5E5]">
              <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.08em] text-[#555555]">
                <span>DAILY ACTIVE SERVING</span>
                <span className="bg-[#F7E500] text-[#000000] px-2 py-0.5 font-bold">8000MG</span>
              </div>
              <div className="space-y-1.5 my-auto">
                <p className="font-serif-editorial italic text-[28px] md:text-[34px] leading-tight text-[#111111]">
                  {product.dimensionsFront.width}
                </p>
                <p className="text-[13px] text-[#333333]">
                  Pack Supply: {product.dimensionsFront.height}
                </p>
              </div>
              <p className="text-[11px] font-medium text-[#262525]">
                {product.dosageMain || 'Hydrolysed Type 1 Marine Collagen Peptides + Vitamin C'}
              </p>
            </div>

            <div className="bg-[#F4F4F4] p-6 md:p-8 aspect-[16/10] flex flex-col justify-between w-[86vw] md:w-auto shrink-0 snap-start border border-[#E5E5E5]">
              <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.08em] text-[#555555]">
                <span>130-WOMAN STUDY</span>
                <span className="bg-[#000000] text-[#F7E500] px-2 py-0.5 font-bold">WEEK 12</span>
              </div>
              <div className="space-y-1.5 my-auto">
                <p className="font-serif-editorial italic text-[28px] md:text-[34px] leading-tight text-[#111111]">
                  {product.dimensionsSide.length}
                </p>
                <p className="text-[13px] text-[#333333]">
                  Ritual Duration: {product.dimensionsSide.height}
                </p>
              </div>
              <p className="text-[11px] font-medium text-[#262525]">
                Free from sugar, fat, lactose &amp; gluten · Letterbox-friendly UK pack
              </p>
            </div>
          </div>
        ) : isKaleido ? (
          <div className="flex md:grid md:grid-cols-2 gap-3.5 md:gap-4 overflow-x-auto md:overflow-visible no-scrollbar snap-x snap-mandatory -mx-5 px-5 md:mx-0 md:px-0">
            <div className="bg-[#F5F3EE] p-6 md:p-8 aspect-[16/10] flex flex-col justify-between w-[86vw] md:w-auto shrink-0 snap-start border border-[#E6E2D8]">
              <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.08em] text-[#6B665E]">
                <span>PROPORTIONS &amp; SIZING</span>
                <span className="bg-[#1C1B19] text-[#FFFFFF] px-2 py-0.5 font-medium">METRIC</span>
              </div>
              <div className="space-y-1.5 my-auto">
                <p className="font-serif-editorial italic text-[28px] md:text-[34px] leading-tight text-[#1C1B19]">
                  {product.dimensionsFront.width}
                </p>
                <p className="text-[13px] text-[#4E4A44]">
                  Detail Profile: {product.dimensionsFront.height}
                </p>
              </div>
              <p className="text-[11px] font-medium text-[#1C1B19]">
                {product.dosageMain || 'Hypoallergenic · Triple-Plated 18K Gold / 316L Steel'}
              </p>
            </div>

            <div className="bg-[#FAF8F5] p-6 md:p-8 aspect-[16/10] flex flex-col justify-between w-[86vw] md:w-auto shrink-0 snap-start border border-[#E6E2D8]">
              <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.08em] text-[#6B665E]">
                <span>SENSITIVE-SKIN SPEC</span>
                <span className="bg-[#B69156] text-[#FFFFFF] px-2 py-0.5 font-medium">NICKEL FREE</span>
              </div>
              <div className="space-y-1.5 my-auto">
                <p className="font-serif-editorial italic text-[28px] md:text-[34px] leading-tight text-[#1C1B19]">
                  {product.dimensionsSide.length}
                </p>
                <p className="text-[13px] text-[#4E4A44]">
                  Clasp &amp; Comfort: {product.dimensionsSide.height}
                </p>
              </div>
              <p className="text-[11px] font-medium text-[#1C1B19]">
                Complimentary Singapore delivery over S$30 · Free Jewellery Box over S$80
              </p>
            </div>
          </div>
        ) : (
          <div className="flex md:grid md:grid-cols-2 gap-3.5 md:gap-4 overflow-x-auto md:overflow-visible no-scrollbar snap-x snap-mandatory -mx-5 px-5 md:mx-0 md:px-0">
            <div className="bg-[#F3F0EA] p-6 md:p-8 aspect-[16/10] flex flex-col justify-between w-[86vw] md:w-auto shrink-0 snap-start border border-[#D7D4CF]">
              <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.08em] text-[#5C5951]">
                <span>PRESCRIPTION GRADE</span>
                <span className="bg-[#D7191F] text-[#FFF8F2] px-2.5 py-0.5 font-bold">
                  {vanceMeta?.heelHeight || 'HOT'}
                </span>
              </div>
              <div className="space-y-1.5 my-auto">
                <p className="text-[24px] md:text-[32px] font-normal tracking-[-0.02em] leading-tight text-[#141010]">
                  {product.variants[0]} · {product.dimensionsFront.width} × {product.dimensionsFront.height}
                </p>
                <p className="text-[13px] text-[#5C5951]">
                  {vanceMeta?.subtitleAr || product.collection}
                </p>
              </div>
              <p className="text-[11px] font-medium text-[#262525]">
                Key Ingredients: {product.materials.join(' · ')}
              </p>
            </div>

            <div className="bg-[#F3F0EA] p-6 md:p-8 aspect-[16/10] flex flex-col justify-between w-[86vw] md:w-auto shrink-0 snap-start border border-[#D7D4CF]">
              <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.08em] text-[#5C5951]">
                <span>BAHRAIN SMALL-BATCH CRAFT</span>
                <span className="bg-[#141010] text-[#FFF8F2] px-2.5 py-0.5 font-bold">HALAL</span>
              </div>
              <div className="space-y-1.5 my-auto">
                <p className="text-[24px] md:text-[32px] font-normal tracking-[-0.02em] leading-tight text-[#141010]">
                  {selectedVariant} · {vanceMeta?.arabicName || product.name}
                </p>
                <p className="text-[13px] text-[#5C5951]">
                  Same-day island delivery across Manama, Riffa, Muharraq &amp; Saar
                </p>
              </div>
              <p className="text-[11px] font-medium text-[#262525]">
                Order Hotline: +973 37727227 · +973 77989999 · hello@drchilli.bh
              </p>
            </div>
          </div>
        )}
      </section>

      {/* Our Story / Process / Materials */}
      <OurStorySection brandTheme={brandTheme} onOpenMaterials={onOpenMaterials} />

      {/* Customer Testimonials Row — Horizontal Scroller on Mobile */}
      <section className={`${isAc || isKaleido ? 'bg-[#FFFFFF]' : 'bg-[#FBF7EF]'} py-14 md:py-20 border-b border-[#D7D4CF]`}>
        <div className="max-w-[1440px] mx-auto px-5 md:px-8 space-y-8 md:space-y-10">
          <h2
            className={`text-[30px] md:text-[38px] ${
              isAc || isKaleido
                ? 'font-serif-editorial italic text-[#111111]'
                : 'font-normal tracking-[-0.02em] text-[#262525]'
            }`}
          >
            {isAc
              ? '100,000+ Happy Absoluters'
              : isKaleido
              ? 'Loved by @wearkaleido'
              : 'Testimonials'}
          </h2>

          <div className="flex md:grid md:grid-cols-2 gap-4 md:gap-12 overflow-x-auto md:overflow-visible no-scrollbar snap-x snap-mandatory -mx-5 px-5 md:mx-0 md:px-0">
            {CUSTOMER_REVIEWS.map((review) => (
              <div
                key={review.author}
                className={`w-[82vw] md:w-auto shrink-0 snap-start p-5 md:p-0 grid grid-cols-1 sm:grid-cols-12 gap-3 md:gap-4 items-start ${
                  isAc
                    ? 'bg-[#F4F4F4]/80 md:bg-transparent'
                    : isKaleido
                    ? 'bg-[#F5F3EE]/80 md:bg-transparent'
                    : 'bg-[#F3F0EA]/60 md:bg-transparent'
                }`}
              >
                <p className="sm:col-span-4 text-[10px] uppercase tracking-[0.07em] font-medium text-[#262525]">
                  {review.author}
                </p>
                <p className="sm:col-span-8 text-[12px] leading-[1.6] text-[#5C5951]">
                  {review.quote}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* You may also like — Horizontal Scroller on Mobile */}
      <section className={`${isAc || isKaleido ? 'bg-[#FFFFFF]' : 'bg-[#FBF7EF]'} py-14 md:py-20`}>
        <div className="max-w-[1440px] mx-auto px-5 md:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 md:pb-8">
            <h2
              className={`text-[30px] md:text-[38px] ${
                isAc || isKaleido
                  ? 'font-serif-editorial italic text-[#111111]'
                  : 'font-normal tracking-[-0.02em] text-[#262525]'
              }`}
            >
              You may also like
            </h2>

            <div className="flex items-center gap-6 text-[10px] uppercase tracking-[0.07em]">
              <button
                type="button"
                onClick={() => setRelatedTab('RECOMMENDED')}
                className={`inline-flex items-center gap-2 cursor-pointer ${
                  relatedTab === 'RECOMMENDED'
                    ? 'text-[#000000] font-medium'
                    : 'text-[#848484] hover:text-[#262525]'
                }`}
              >
                {relatedTab === 'RECOMMENDED' && (
                  <span className="inline-block w-3 h-[1px] bg-[#000000]" />
                )}
                <span>
                  {isAc
                    ? 'RECOMMENDED FORMULAS'
                    : isKaleido
                    ? 'PAIR WITH YOUR STACK'
                    : 'RECOMMENDED PRODUCTS'}
                </span>
              </button>
              <button
                type="button"
                onClick={() => setRelatedTab('RECENT')}
                className={`inline-flex items-center gap-2 cursor-pointer ${
                  relatedTab === 'RECENT'
                    ? 'text-[#000000] font-medium'
                    : 'text-[#848484] hover:text-[#262525]'
                }`}
              >
                {relatedTab === 'RECENT' && (
                  <span className="inline-block w-3 h-[1px] bg-[#000000]" />
                )}
                <span>RECENTLY VIEWED</span>
              </button>
            </div>
          </div>

          <div className="flex md:grid md:grid-cols-3 gap-3.5 md:gap-4 overflow-x-auto md:overflow-visible no-scrollbar snap-x snap-mandatory -mx-5 px-5 md:mx-0 md:px-0 pb-2 md:pb-0">
            {displayedRelated.map((item) => {
              const relImgProps = getVanceProductImageProps(item.id, item.image);
              return (
              <article
                key={item.id}
                onClick={() => {
                  onSelectProduct(item, item.swatches[0].name);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`group p-4 md:p-5 aspect-[4/4.4] flex flex-col justify-between cursor-pointer overflow-hidden w-[78vw] sm:w-[58vw] md:w-auto shrink-0 snap-start ${
                  isAc ? 'bg-[#F4F4F4]' : isKaleido ? 'bg-[#F5F3EE]' : 'bg-[#F3F0EA]'
                }`}
              >
                <div className="h-4">
                  {(isAc || isKaleido ? item.giftBadge || item.discountBadge || item.isNew : item.isNew) && (
                    <span
                      className={`text-[10px] uppercase tracking-[0.07em] font-semibold ${
                        isAc
                          ? 'bg-[#F7E500] text-[#000000] px-1.5 py-0.5'
                          : isKaleido
                          ? 'bg-[#FFFFFF] text-[#1C1B19] border border-[#E6E2D8] px-1.5 py-0.5'
                          : 'text-[#D7191F]'
                      }`}
                    >
                      {isAc
                        ? item.giftBadge || `${item.discountBadge} OFF`
                        : isKaleido
                        ? item.giftBadge || 'NEW'
                        : 'SIGNATURE'}
                    </span>
                  )}
                </div>

                <div className="flex-1 w-full my-3 overflow-hidden bg-[#EFEBE5]">
                  <img
                    src={item.image}
                    alt={item.name}
                    referrerPolicy="no-referrer"
                    style={relImgProps.style}
                    className={`w-full h-full group-hover:scale-[1.03] transition-transform duration-300 ${relImgProps.className}`}
                  />
                </div>

                <div className="flex items-end justify-between gap-4 pt-2">
                  <div className="min-w-0">
                    <h3 className="text-[14px] font-normal text-[#262525] truncate">
                      {item.name}
                    </h3>
                    <p className="mt-1 text-[10px] uppercase tracking-[0.05em] text-[#5C5951] truncate">
                      {item.collection}
                    </p>
                    <p className="text-[10px] uppercase tracking-[0.05em] text-[#848484] truncate">
                      {item.fabricMill}
                    </p>
                  </div>
                  <span className="text-[13px] text-[#5C5951] tabular-nums shrink-0 font-semibold">
                    {formatPrice(item.priceUsd, currency, showDecimals)}
                  </span>
                </div>
              </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Request a Sample / Claim Trial / Sizing Guide Modal */}
      {sampleModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
          onClick={() => setSampleModalOpen(false)}
        >
          <div
            className={`${
              isAc || isKaleido ? 'bg-[#FFFFFF]' : 'bg-[#FBF7EF]'
            } text-[#000000] max-w-md w-full p-7 relative space-y-5 shadow-2xl`}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSampleModalOpen(false)}
              aria-label="Close sample dialog"
              className="absolute top-4 right-4 p-1.5 text-[#5C5951] hover:text-[#000000] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="space-y-1">
              <p className="text-[10px] uppercase tracking-[0.07em] text-[#5C5951]">
                {isAc
                  ? '7-DAY TASTE DISCOVERY KIT'
                  : isKaleido
                  ? 'RING SIZING & CARE CONCIERGE'
                  : 'TASTING & WHOLESALE INQUIRY'}
              </p>
              <h3 className="text-[22px] font-normal text-[#262525]">
                {isAc
                  ? `Try ${selectedSwatch.name} Formula`
                  : isKaleido
                  ? `${selectedSwatch.name} Care & Sizing`
                  : `Order Tasting Pack — ${product.name}`}
              </h3>
            </div>

            {sampleSubmitted ? (
              <div className={`p-4 flex items-start gap-3 text-[13px] text-[#262525] ${isAc ? 'bg-[#F4F4F4]' : isKaleido ? 'bg-[#F5F3EE]' : 'bg-[#F3F0EA]'}`}>
                <Check className="w-4 h-4 mt-0.5 shrink-0" />
                <span>
                  {isAc
                    ? `Your ${selectedSwatch.name} discovery trial invite has been dispatched to your inbox.`
                    : isKaleido
                    ? `Our ION Orchard & Wisma Atria ring sizer PDF and ${selectedSwatch.name} care guide has been sent to your email.`
                    : `Shukran! Our Manama dispatch desk (+973 37727227 | +973 77989999) will reach out shortly with ${product.name} tasting pack details.`}
                </span>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSampleSubmitted(true);
                }}
                className="space-y-3"
              >
                <div className={`flex items-center gap-3 p-3 ${isAc ? 'bg-[#F4F4F4]' : isKaleido ? 'bg-[#F5F3EE]' : 'bg-[#F3F0EA]'}`}>
                  <span
                    className="w-10 h-10 border border-[#D7D4CF] shrink-0"
                    style={{ backgroundColor: selectedSwatch.hex }}
                  />
                  <div className="text-[12px]">
                    <p className="font-medium text-[#262525]">{selectedSwatch.name}</p>
                    <p className="text-[#5C5951]">{millFullLabel}</p>
                  </div>
                </div>
                <input
                  type="email"
                  required
                  placeholder="Email address*"
                  className={`w-full px-3.5 py-2.5 border border-[#D7D4CF] text-[13px] focus:outline-none focus:border-[#000000] ${
                    isAc ? 'bg-[#F4F4F4]' : isKaleido ? 'bg-[#FAF8F5]' : 'bg-[#F3F0EA]'
                  }`}
                />
                <input
                  type="text"
                  required
                  value={sampleAddress}
                  onChange={(e) => setSampleAddress(e.target.value)}
                  placeholder={isKaleido ? 'Preferred Boutique (e.g. ION Orchard) or Postal*' : 'Bahrain delivery area or restaurant name*'}
                  className={`w-full px-3.5 py-2.5 border border-[#D7D4CF] text-[13px] focus:outline-none focus:border-[#000000] ${
                    isAc ? 'bg-[#F4F4F4]' : isKaleido ? 'bg-[#FAF8F5]' : 'bg-[#F3F0EA]'
                  }`}
                />
                <button
                  type="submit"
                  className={`w-full py-3 rounded-full text-[10px] uppercase tracking-[0.07em] cursor-pointer ${
                    isAc
                      ? 'bg-[#F7E500] text-[#000000] border border-[#000000] font-bold hover:bg-[#000000] hover:text-[#F7E500]'
                      : isKaleido
                      ? 'bg-[#1C1B19] text-[#FFFFFF] font-medium hover:bg-[#B69156]'
                      : 'bg-[#D7191F] text-[#FFF8F2] font-medium hover:bg-[#9E0F14]'
                  }`}
                >
                  {isAc ? 'SEND TRIAL INVITE' : isKaleido ? 'EMAIL SIZING GUIDE' : 'REQUEST TASTING PACK'}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
