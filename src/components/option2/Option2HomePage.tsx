import React, { useState, useRef, useEffect, useCallback, useId } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Heart,
  Instagram,
  MessageCircle,
  Plus,
  ShoppingBag,
} from 'lucide-react';
import {
  Product,
  CurrencyConfig,
  CollectionCategory,
  formatPrice,
} from '../../data/catalog';
import { VANCE_EDITORIAL_VISUALS } from '../../data/vanceVisuals';
import {
  VANCE_PRODUCT_META,
  VanceFilterCategory,
  getVanceProductImageProps,
} from '../../data/vanceCatalog';
import {
  renderVanceCategoryIcon,
  FullColorCategoryIcon,
} from '../vance/VanceCategoryIcons';
import { DrChilliMonogram } from '../vance/DrChilliLogo';
import { VanceFooter } from '../vance/VanceFooter';

interface Option2HomePageProps {
  products: Product[];
  currency: CurrencyConfig;
  lang?: 'en' | 'ar';
  savedIds: string[];
  onToggleSave: (productId: string) => void;
  onSelectProduct: (product: Product, swatchName?: string) => void;
  onSelectCollection: (cat: CollectionCategory) => void;
  onAddToCart: (
    product: Product,
    intensityName: string,
    sizeName: string,
    quantity?: number
  ) => void;
  onExpressCheckout?: (
    product: Product,
    intensityName: string,
    sizeName: string
  ) => void;
  onOpenModal: (modal: 'trade' | 'account' | 'materials') => void;
}

const HERO_EASE = [0.22, 1, 0.36, 1] as const;

const SECTION_CATEGORY_TABS: Array<{
  key: VanceFilterCategory;
  labelEn: string;
  labelAr: string;
  collectionCat: CollectionCategory;
}> = [
  { key: 'Hot Sauces', labelEn: 'Hot Sauces', labelAr: 'الصلصات الحارة', collectionCat: 'Loungers & Daybeds' },
  { key: 'Mabooch', labelEn: 'Mabooch', labelAr: 'المعبوج', collectionCat: 'Ottomans & footstools' },
  { key: 'Spices', labelEn: 'Spices', labelAr: 'التوابل', collectionCat: 'Side Tables' },
  { key: 'Achar', labelEn: 'Achar', labelAr: 'الأجار', collectionCat: 'Outdoor lounge chairs' },
];

const INSTAGRAM_POSTS = [
  {
    id: 'ig-lineup',
    image: VANCE_EDITORIAL_VISUALS.realSaucesLineup,
    productId: 'dc-lumi',
    captionEn: 'Our full Bahraini lineup — Lumi, Isbar Bahrini, Toot Baharain & Mango Tango.',
    captionAr: 'تشكيلتنا البحرينية الكاملة — لومي، إصبار، توت بحريني ومانجو تانجو.',
    likes: '1.4k',
    comments: '68',
  },
  {
    id: 'ig-lumi',
    image: VANCE_EDITORIAL_VISUALS.bottleLumi,
    productId: 'dc-lumi',
    captionEn: 'Sun-ripened Bahraini lime with a gentle golden kick. Everyday favorite.',
    captionAr: 'نكهة الليمون البحريني المنعش بحرارة معتدلة لكل يوم.',
    likes: '982',
    comments: '41',
  },
  {
    id: 'ig-olives',
    image: VANCE_EDITORIAL_VISUALS.edChiliOlives,
    productId: 'dc-wanaseh',
    captionEn: 'Hand-packed red-lid Wanaseh Chili Olives Achar with fresh red chillies & herbs.',
    captionAr: 'أجار زيتون وناسة الحار المعبأ يدوياً مع الفلفل الأحمر والأعشاب.',
    likes: '1.2k',
    comments: '53',
  },
  {
    id: 'ig-toot',
    image: VANCE_EDITORIAL_VISUALS.bottleTootBahrini,
    productId: 'dc-toot-bahrini',
    captionEn: 'Deep Bahraini mulberry sweetness balanced with slow-building chilli warmth.',
    captionAr: 'حلاوة التوت البحريني الأصيل مع لمسة فلفل دافئة.',
    likes: '864',
    comments: '39',
  },
  {
    id: 'ig-jars',
    image: VANCE_EDITORIAL_VISUALS.realJarsLineup,
    productId: 'dc-ala-kyfik',
    captionEn: 'Crushed chilli Mabooch & Maabooch Shagra sealed fresh under our red lid.',
    captionAr: 'معبوج على كيفك ومعبوج شقراء البحريني بالغطاء الأحمر.',
    likes: '1.1k',
    comments: '47',
  },
  {
    id: 'ig-mango',
    image: VANCE_EDITORIAL_VISUALS.bottleMangoTango,
    productId: 'dc-mango-tango',
    captionEn: 'Tropical ripe mango meets habanero fire. Sweet upfront, bold heat finish.',
    captionAr: 'مانجو استوائي حلو مع حرارة الهبانيرو المتوازنة.',
    likes: '1.3k',
    comments: '62',
  },
];

export const Option2HomePage: React.FC<Option2HomePageProps> = ({
  products,
  currency,
  lang = 'en',
  savedIds,
  onToggleSave,
  onSelectProduct,
  onSelectCollection,
  onAddToCart,
  onOpenModal,
}) => {
  const isAr = lang === 'ar';
  const patternId = useId();
  const [aboutPhotoIdx, setAboutPhotoIdx] = useState(0);
  const [aboutShowcaseHovered, setAboutShowcaseHovered] = useState(false);
  const [featuredTab, setFeaturedTab] = useState<VanceFilterCategory | null>(null);
  const [seasonalIdx, setSeasonalIdx] = useState(0);
  const [bestTab, setBestTab] = useState<VanceFilterCategory | null>(null);
  const [bestIdx, setBestIdx] = useState(0);

  const featuredScrollRef = useRef<HTMLDivElement | null>(null);
  const [sliderThumbPct, setSliderThumbPct] = useState(40);
  const [sliderOffsetPct, setSliderOffsetPct] = useState(0);

  const aboutShowcasePhotos = [
    {
      src: VANCE_EDITORIAL_VISUALS.edShopHotSauces,
      alt: 'Dr. Chilli Bahrain — Courtyard Hot Sauces Display',
      posClass: 'object-center',
    },
    {
      src: VANCE_EDITORIAL_VISUALS.headerBanner,
      alt: 'Dr. Chilli Bahrain — The Hottest Sauce Signature Lineup',
      posClass: 'object-[68%_center] sm:object-center',
    },
    {
      src: VANCE_EDITORIAL_VISUALS.edShopMabooch,
      alt: 'Dr. Chilli Bahrain — Handcrafted Mabooch Jars Trio',
      posClass: 'object-center',
    },
    {
      src: VANCE_EDITORIAL_VISUALS.heroCollectionBanner,
      alt: 'Dr. Chilli Bahrain — Hot Sauces, Mabooch, Spices & Achar Collection',
      posClass: 'object-center',
    },
    {
      src: VANCE_EDITORIAL_VISUALS.edShopAchar,
      alt: 'Dr. Chilli Bahrain — Spicy Olive Achar Jar Duo',
      posClass: 'object-center',
    },
    {
      src: VANCE_EDITORIAL_VISUALS.edShopSpices,
      alt: 'Dr. Chilli Bahrain — Kitchen Hot Sauces & Authentic Spices',
      posClass: 'object-center',
    },
  ];

  useEffect(() => {
    if (aboutShowcaseHovered) return;
    const timer = window.setInterval(() => {
      setAboutPhotoIdx((prev) => (prev + 1) % aboutShowcasePhotos.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [aboutShowcaseHovered, aboutShowcasePhotos.length]);

  const featuredProducts = featuredTab
    ? products.filter((p) => VANCE_PRODUCT_META[p.id]?.filterCategory === featuredTab)
    : products.filter((p) => VANCE_PRODUCT_META[p.id]?.isFeatured);

  const syncSliderBar = useCallback(() => {
    const el = featuredScrollRef.current;
    if (!el) return;
    const { scrollLeft, scrollWidth, clientWidth } = el;
    if (scrollWidth <= clientWidth + 2) {
      setSliderThumbPct(100);
      setSliderOffsetPct(0);
      return;
    }
    const thumb = Math.max(18, Math.min(100, (clientWidth / scrollWidth) * 100));
    const maxScroll = scrollWidth - clientWidth;
    const rawProgress = Math.abs(scrollLeft) / maxScroll;
    const clamped = Math.max(0, Math.min(1, rawProgress));
    setSliderThumbPct(thumb);
    setSliderOffsetPct(clamped * (100 - thumb));
  }, []);

  useEffect(() => {
    const el = featuredScrollRef.current;
    if (el) el.scrollTo({ left: 0, behavior: 'auto' });
    const timer = window.setTimeout(syncSliderBar, 60);
    window.addEventListener('resize', syncSliderBar);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('resize', syncSliderBar);
    };
  }, [featuredTab, featuredProducts.length, syncSliderBar]);

  const slideFeaturedBy = (direction: -1 | 1) => {
    const el = featuredScrollRef.current;
    if (!el) return;
    const step = Math.max(260, el.clientWidth * 0.72);
    el.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  const handleTrackClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = featuredScrollRef.current;
    if (!el) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const targetLeft = ratio * (el.scrollWidth - el.clientWidth);
    el.scrollTo({ left: isAr ? -targetLeft : targetLeft, behavior: 'smooth' });
  };

  const seasonalIds = ['dc-lumi', 'dc-toot-bahrini', 'dc-mango-tango', 'dc-tamr-hindi'];
  const seasonalProducts = seasonalIds
    .map((id) => products.find((p) => p.id === id))
    .filter((p): p is Product => Boolean(p));
  const activeSeasonalProduct =
    seasonalProducts[seasonalIdx % Math.max(1, seasonalProducts.length)] || products[0];

  const bestSellerProducts = (
    bestTab
      ? products.filter((p) => VANCE_PRODUCT_META[p.id]?.filterCategory === bestTab)
      : products.filter((p) => VANCE_PRODUCT_META[p.id]?.isBestSeller)
  ).slice(0, 8);

  const bestSellerSlides: Product[][] = [];
  for (let i = 0; i < bestSellerProducts.length; i += 4) {
    bestSellerSlides.push(bestSellerProducts.slice(i, i + 4));
  }
  const activeBestSlide = bestSellerSlides[bestIdx % Math.max(1, bestSellerSlides.length)] || [];

  const getProductDisplayMeta = (product: Product) => {
    const meta = VANCE_PRODUCT_META[product.id];
    const defaultIntensity = meta?.intensity || 'Hot';
    const defaultSize = product.variants.includes('150 ml')
      ? '150 ml'
      : product.variants[0] || '150 ml';
    const compareAtUsd = meta?.compareAtPriceUsd;
    const hasOffer = Boolean(compareAtUsd && compareAtUsd > product.priceUsd);
    const discountPct =
      hasOffer && compareAtUsd
        ? Math.round(((compareAtUsd - product.priceUsd) / compareAtUsd) * 100)
        : 0;
    const ribbonLabel = hasOffer
      ? isAr
        ? `عرض خاص -${discountPct}%`
        : `SPECIAL OFFER · -${discountPct}%`
      : meta?.ribbonTag || meta?.statusTag;
    const intensityBadgeCls =
      defaultIntensity === 'Mild'
        ? 'bg-[#C9A24B] text-[#141010]'
        : defaultIntensity === 'Extreme'
        ? 'bg-[#FF5A1F] text-white'
        : defaultIntensity === 'Madness'
        ? 'bg-[#141010] text-[#FF5A1F]'
        : 'bg-[#D7191F] text-white';

    return {
      meta,
      defaultIntensity,
      defaultSize,
      compareAtUsd,
      hasOffer,
      ribbonLabel,
      intensityBadgeCls,
    };
  };

  const handleQuickAdd = (product: Product) => {
    const { defaultIntensity, defaultSize } = getProductDisplayMeta(product);
    onAddToCart(product, defaultIntensity, defaultSize, 1);
  };

  const handleOpenProductById = (id: string) => {
    const matched = products.find((p) => p.id === id) || products[0];
    if (matched) onSelectProduct(matched);
  };

  const aboutCopy = isAr
    ? 'تسوّق مباشرة أفضل الصلصات الحارة المصنوعة يدوياً في البحرين من فلفل طبيعي ١٠٠٪ — اللومي، الإصبار، التوت، ومانجو تانجو، إلى جانب المعبوج والتوابل والأجار بأحجام 90 و150 و250 مل مع توصيل سريع.'
    : 'Authentic Bahraini hot sauces handcrafted in small batches with 100% real chillies—from signature Hot Sauces, Mabooch, Spices, and Achar in 90 ml, 150 ml, and 250 ml across Mild, Hot, Extreme, and Madness heat levels.';

  const tickerText = isAr
    ? 'معتدل · حار · حار جداً · جنوني · 90 مل · 150 مل · 250 مل'
    : 'MILD · HOT · EXTREME · MADNESS · 90 ML · 150 ML · 250 ML';

  return (
    <div className="bg-[#FFFFFF] text-[#141010]">
      {/* 1. Overlapping Photo + Tilted Crimson Card Directly Below Header (100% Option 1 About Content, Typography & Animated Chilli Pattern) */}
      <section
        id="about-dr-chilli"
        className="relative bg-[#FFFFFF] py-10 md:py-16 px-5 md:px-10 border-b border-[#EFEFEF] overflow-hidden"
      >
        {/* Continuously Drifting Animated Chilli + ECG Pattern */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden opacity-[0.075]"
        >
          <motion.div
            animate={{ x: [0, -140], y: [0, -120] }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            className="w-[calc(100%+140px)] h-[calc(100%+120px)] will-change-transform"
          >
            <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern
                  id={patternId}
                  width="140"
                  height="120"
                  patternUnits="userSpaceOnUse"
                >
                  {/* Tilted Red Chilli 1 */}
                  <g transform="translate(22 24) rotate(-22)">
                    <path
                      d="M2 10C5.2 6.8 10.6 5.8 15.8 7.8C19.6 9.3 21.8 12.2 23.2 14.2C18.4 15.2 12.4 14.6 7.8 12.8C5.2 11.9 3.4 11 2 10Z"
                      fill="#D7191F"
                    />
                    <path
                      d="M2.5 9.5C1.4 6.8 2.4 3.8 4.8 2.2"
                      stroke="#1B5E20"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      fill="none"
                    />
                  </g>
                  {/* Mini ECG Spark */}
                  <path
                    d="M78 36H88L91 27L95 43L98 32L101 36H112"
                    stroke="#141010"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                  />
                  {/* Tilted Chilli 2 */}
                  <g transform="translate(92 80) rotate(18)">
                    <path
                      d="M2 10C5.2 6.8 10.6 5.8 15.8 7.8C19.6 9.3 21.8 12.2 23.2 14.2C18.4 15.2 12.4 14.6 7.8 12.8C5.2 11.9 3.4 11 2 10Z"
                      fill="#D7191F"
                    />
                    <path
                      d="M2.5 9.5C1.4 6.8 2.4 3.8 4.8 2.2"
                      stroke="#1B5E20"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      fill="none"
                    />
                  </g>
                  {/* Gold & Crimson Spice Dots */}
                  <circle cx="48" cy="88" r="2.1" fill="#C9A24B" />
                  <circle cx="56" cy="93" r="1.5" fill="#D7191F" />
                  <circle cx="42" cy="95" r="1.3" fill="#141010" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill={`url(#${patternId})`} />
            </svg>
          </motion.div>
        </div>

        {/* Playful Floating Corner Chilli Accents (Desktop/Tablet) */}
        <motion.div
          aria-hidden="true"
          animate={{ y: [-6, 6, -6], rotate: [-14, 4, -14] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          className="hidden md:block pointer-events-none absolute top-6 start-8 lg:start-14 opacity-75"
        >
          <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none">
            <path
              d="M5 13.5C7.6 10.4 12 9.4 16.4 11.2C19.6 12.5 21.5 15.2 22.6 17C18.6 17.8 13.6 17.3 9.7 15.8C7.7 15 6.2 14.3 5 13.5Z"
              fill="#D7191F"
            />
            <path
              d="M5.4 13C4.4 10.6 5.2 8 7.4 6.6"
              stroke="#1B5E20"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
        </motion.div>
        <motion.div
          aria-hidden="true"
          animate={{ y: [6, -6, 6], rotate: [16, -4, 16] }}
          transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
          className="hidden md:block pointer-events-none absolute bottom-8 end-8 lg:end-14 opacity-75"
        >
          <svg viewBox="0 0 24 24" className="w-7 h-7 -scale-x-100" fill="none">
            <path
              d="M5 13.5C7.6 10.4 12 9.4 16.4 11.2C19.6 12.5 21.5 15.2 22.6 17C18.6 17.8 13.6 17.3 9.7 15.8C7.7 15 6.2 14.3 5 13.5Z"
              fill="#D7191F"
            />
            <path
              d="M5.4 13C4.4 10.6 5.2 8 7.4 6.6"
              stroke="#1B5E20"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
        </motion.div>

        <div className="relative z-10 max-w-[1160px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-0 items-center">
          {/* Left Auto-Rotating Rounded Photo Showcase with Smooth Crossfade & Ken Burns Motion */}
          <div
            onMouseEnter={() => setAboutShowcaseHovered(true)}
            onMouseLeave={() => setAboutShowcaseHovered(false)}
            className="md:col-span-6 relative rounded-xl overflow-hidden shadow-lg aspect-[4/4.2] bg-[#141010]"
          >
            <AnimatePresence mode="sync" initial={false}>
              <motion.img
                key={aboutShowcasePhotos[aboutPhotoIdx].src}
                src={aboutShowcasePhotos[aboutPhotoIdx].src}
                alt={aboutShowcasePhotos[aboutPhotoIdx].alt}
                initial={{ opacity: 0, scale: 1.07 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.02 }}
                transition={{ duration: 0.95, ease: HERO_EASE }}
                className={`absolute inset-0 w-full h-full object-cover ${aboutShowcasePhotos[aboutPhotoIdx].posClass}`}
              />
            </AnimatePresence>

            {/* Subtle Bottom Slide Indicator Pills */}
            <div className="absolute bottom-3.5 inset-x-0 z-10 flex items-center justify-center gap-1.5 px-4">
              {aboutShowcasePhotos.map((slide, idx) => (
                <button
                  key={slide.src}
                  type="button"
                  aria-label={`Show photo ${idx + 1}`}
                  onClick={() => setAboutPhotoIdx(idx)}
                  className={`h-1.5 rounded-full transition-all duration-500 cursor-pointer ${
                    idx === aboutPhotoIdx
                      ? 'w-7 bg-white shadow-sm'
                      : 'w-2 bg-white/45 hover:bg-white/75'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Right Overlapping Tilted Crimson Card + Dark Arrow Controls */}
          <div className="md:col-span-6 md:-ms-12 relative z-10 mt-[-24px] md:mt-0 px-2 sm:px-0">
            <div className="bg-[#D7191F] text-white rounded-md p-7 sm:p-9 md:p-10 shadow-2xl md:rotate-[1.5deg] text-center space-y-4">
              <div className="inline-flex items-center justify-center gap-2.5">
                <DrChilliMonogram className="hidden sm:inline-block w-7 h-4 text-[#FFE08A]" />
                <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.16em] text-[#FFE08A]">
                  {isAr ? 'عن د. تشيلي · البحرين' : 'ABOUT US · DR. CHILLI BAHRAIN'}
                </span>
                <DrChilliMonogram className="hidden sm:inline-block w-7 h-4 text-[#FFE08A] -scale-x-100" />
              </div>

              <h1 className="text-[21px] sm:text-[26px] md:text-[32px] font-semibold tracking-[-0.015em] leading-snug text-white">
                {isAr ? (
                  'صلصات فلفل حار بحرينية أصلية، معبوج، توابل وأجار'
                ) : (
                  <>
                    Small-Batch Bahraini{' '}
                    <span className="font-script-chilli text-[28px] sm:text-[34px] md:text-[40px] font-bold text-[#FFE08A] leading-none">
                      Hot Sauces,
                    </span>{' '}
                    Mabooch, Spices &amp; Achar
                  </>
                )}
              </h1>

              <p className="text-[14px] sm:text-[15px] md:text-[16px] leading-[1.7] text-white/95 max-w-[510px] mx-auto">
                {aboutCopy}
              </p>

              <p className="pt-2 border-t border-white/25 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.18em] text-[#FFE08A]">
                {tickerText} · {isAr ? 'صناعة بحرينية ١٠٠٪' : '100% BAHRAINI SMALL BATCH'}
              </p>
            </div>

            <div className="flex items-center justify-center gap-2.5 mt-6">
              <button
                type="button"
                aria-label="Previous story showcase photo"
                onClick={() =>
                  setAboutPhotoIdx(
                    (prev) => (prev - 1 + aboutShowcasePhotos.length) % aboutShowcasePhotos.length
                  )
                }
                className="w-10 h-10 rounded-[4px] bg-[#141010] hover:bg-[#D7191F] text-white flex items-center justify-center transition-colors shadow-sm cursor-pointer"
              >
                <ArrowLeft className={`w-4 h-4 ${isAr ? 'rotate-180' : ''}`} />
              </button>
              <button
                type="button"
                aria-label="Next story showcase photo"
                onClick={() =>
                  setAboutPhotoIdx((prev) => (prev + 1) % aboutShowcasePhotos.length)
                }
                className="w-10 h-10 rounded-[4px] bg-[#141010] hover:bg-[#D7191F] text-white flex items-center justify-center transition-colors shadow-sm cursor-pointer"
              >
                <ArrowRight className={`w-4 h-4 ${isAr ? 'rotate-180' : ''}`} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. 4-Column Portrait Categories Cards (Second Section, Non-Capslock Typography & Full-Color Category Icons) */}
      <section className="bg-[#141010] py-12 md:py-16 px-5 md:px-10">
        <div className="max-w-[1380px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {[
            {
              key: 'Hot Sauces' as VanceFilterCategory,
              titleEn: 'Hot Sauces · 15 Items',
              titleAr: 'الصلصات الحارة · ١٥ منتج',
              ctaEn: 'SHOP HOT SAUCES (15)',
              ctaAr: 'تسوّق الصلصات الحارة (15)',
              image: VANCE_EDITORIAL_VISUALS.edShopHotSauces,
              cat: 'Loungers & Daybeds' as CollectionCategory,
            },
            {
              key: 'Achar' as VanceFilterCategory,
              titleEn: 'Achar',
              titleAr: 'الأجار',
              ctaEn: 'SHOP ACHAR',
              ctaAr: 'تسوّق الأجار والمخللات',
              image: VANCE_EDITORIAL_VISUALS.edShopAchar,
              cat: 'Outdoor lounge chairs' as CollectionCategory,
            },
            {
              key: 'Mabooch' as VanceFilterCategory,
              titleEn: 'Mabooch',
              titleAr: 'المعبوج',
              ctaEn: 'SHOP MABOOCH',
              ctaAr: 'تسوّق المعبوج',
              image: VANCE_EDITORIAL_VISUALS.edShopMabooch,
              cat: 'Ottomans & footstools' as CollectionCategory,
            },
            {
              key: 'Spices' as VanceFilterCategory,
              titleEn: 'Spices',
              titleAr: 'التوابل',
              ctaEn: 'SHOP SPICES',
              ctaAr: 'تسوّق التوابل والبهارات',
              image: VANCE_EDITORIAL_VISUALS.edShopSpices,
              cat: 'Side Tables' as CollectionCategory,
            },
          ].map((tile) => (
            <button
              key={tile.ctaEn}
              type="button"
              onClick={() => onSelectCollection(tile.cat)}
              className="group relative aspect-[3/3.7] rounded-lg overflow-hidden bg-[#1D1717] cursor-pointer text-center shadow-lg"
            >
              <img
                src={tile.image}
                alt={tile.titleEn}
                className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-black/48 to-black/35 group-hover:via-black/58 transition-colors" />
              <div className="absolute inset-0 flex flex-col items-center justify-center p-5 gap-3">
                <FullColorCategoryIcon
                  category={tile.key}
                  className="w-10 h-10 sm:w-11 sm:h-11 text-white drop-shadow-[0_4px_12px_rgba(0,0,0,0.75)] group-hover:scale-110 transition-transform duration-300"
                />
                <span className="text-[21px] sm:text-[24px] font-semibold tracking-[-0.015em] text-white leading-snug drop-shadow-[0_2px_10px_rgba(0,0,0,0.72)]">
                  {isAr ? tile.titleAr : tile.titleEn}
                </span>
                <span className="inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-white text-[#141010] group-hover:bg-[#D7191F] group-hover:text-white text-[11px] font-semibold uppercase tracking-[0.06em] shadow-md transition-colors duration-300">
                  {isAr ? tile.ctaAr : tile.ctaEn}
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 3. Very Light Red-Family Tint Band — Featured Products Horizontal Slider with Bottom Progress Bar */}
      <section className="bg-[#FDF4F4] text-[#141010] py-12 md:py-14 px-5 md:px-10 border-b border-[#F5DFDF]">
        <div className="max-w-[1380px] mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-4">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#D7191F]">
                {isAr ? 'التشكيلة البحرينية المميزة' : 'SIGNATURE BAHRAINI LINEUP'}
              </p>
              <h2 className="text-[18px] sm:text-[20px] md:text-[24px] font-semibold tracking-[0.01em] text-[#141010]">
                {isAr ? 'المنتجات المميزة' : 'Featured Products'}
              </h2>
            </div>

            <div className="flex items-center gap-3 self-start sm:self-auto">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  aria-label="Previous featured products"
                  onClick={() => slideFeaturedBy(isAr ? 1 : -1)}
                  className="w-8 h-8 rounded-full bg-white border border-[#EBD6D6] text-[#141010] hover:bg-[#D7191F] hover:border-[#D7191F] hover:text-white flex items-center justify-center transition-colors cursor-pointer shadow-xs"
                >
                  <ArrowLeft className={`w-3.5 h-3.5 ${isAr ? 'rotate-180' : ''}`} />
                </button>
                <button
                  type="button"
                  aria-label="Next featured products"
                  onClick={() => slideFeaturedBy(isAr ? -1 : 1)}
                  className="w-8 h-8 rounded-full bg-white border border-[#EBD6D6] text-[#141010] hover:bg-[#D7191F] hover:border-[#D7191F] hover:text-white flex items-center justify-center transition-colors cursor-pointer shadow-xs"
                >
                  <ArrowRight className={`w-3.5 h-3.5 ${isAr ? 'rotate-180' : ''}`} />
                </button>
              </div>
              <button
                type="button"
                onClick={() => {
                  const matched = SECTION_CATEGORY_TABS.find((t) => t.key === featuredTab);
                  onSelectCollection(matched ? matched.collectionCat : 'All');
                }}
                className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#141010] underline decoration-[#D7191F] decoration-2 underline-offset-4 hover:text-[#D7191F] transition-colors cursor-pointer"
              >
                {isAr ? 'عرض الكل' : 'VIEW ALL'}
              </button>
            </div>
          </div>

          {/* 4 Category Tabs Directly Below Featured Products Heading */}
          <div
            role="tablist"
            aria-label="Featured product categories"
            className="pb-4 mb-5 border-b border-[#F2DEDE] flex flex-wrap items-center gap-2 sm:gap-2.5"
          >
            {SECTION_CATEGORY_TABS.map((tab) => {
              const isActive = featuredTab === tab.key;
              return (
                <motion.button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  whileHover={{ y: -1.5 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setFeaturedTab(isActive ? null : tab.key)}
                  className={`group inline-flex items-center gap-2 sm:gap-2.5 pl-1.5 pr-3.5 sm:pl-2 sm:pr-4 py-1.5 rounded-lg border text-[12px] sm:text-[13px] tracking-[0.01em] transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'bg-[#141010] text-white border-[#141010] font-semibold shadow-sm'
                      : 'bg-white text-[#141010] border-[#EFE0E0] hover:border-[#D7191F]/40 font-medium'
                  }`}
                >
                  <span
                    className={`w-6 h-6 sm:w-7 sm:h-7 rounded-md flex items-center justify-center transition-colors duration-200 shrink-0 ${
                      isActive
                        ? 'bg-[#D7191F] text-white'
                        : 'bg-[#FDECEC] text-[#D7191F] group-hover:bg-[#D7191F] group-hover:text-white'
                    }`}
                  >
                    {renderVanceCategoryIcon(tab.key)}
                  </span>
                  <span>{isAr ? tab.labelAr : tab.labelEn}</span>
                </motion.button>
              );
            })}
          </div>

          {/* Horizontal Product Slider Strip */}
          <div
            ref={featuredScrollRef}
            onScroll={syncSliderBar}
            className="flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {featuredProducts.map((product) => {
              const imgProps = getVanceProductImageProps(product.id, product.image);
              const {
                meta,
                defaultIntensity,
                defaultSize,
                compareAtUsd,
                hasOffer,
                ribbonLabel,
                intensityBadgeCls,
              } = getProductDisplayMeta(product);
              const isSaved = savedIds.includes(product.id);
              return (
                <div
                  key={product.id}
                  className="snap-start shrink-0 w-[76%] sm:w-[46%] md:w-[31%] lg:w-[23.5%] bg-[#FFFFFF] text-[#141010] rounded-lg overflow-hidden flex flex-col justify-between shadow-sm border border-[#F2E2E2] group relative"
                >
                  <div className="relative aspect-[4/3.8] bg-[#FAF8F8] overflow-hidden">
                    {ribbonLabel && (
                      <span
                        className={`absolute top-2.5 start-2.5 z-10 px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.06em] shadow-xs ${
                          hasOffer || meta?.isBestSeller
                            ? 'bg-[#D7191F] text-white'
                            : defaultIntensity === 'Madness'
                            ? 'bg-[#141010] text-[#FF5A1F]'
                            : 'bg-[#141010] text-white'
                        }`}
                      >
                        {ribbonLabel}
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product, defaultIntensity)}
                      className="w-full h-full block cursor-pointer"
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        style={imgProps.style}
                        className={`w-full h-full transition-transform duration-500 group-hover:scale-105 ${imgProps.className}`}
                      />
                    </button>
                    <button
                      type="button"
                      aria-label={isSaved ? 'Remove from wishlist' : 'Save to wishlist'}
                      onClick={() => onToggleSave(product.id)}
                      className="absolute top-2.5 end-2.5 w-8 h-8 rounded-full bg-white/90 text-[#141010] hover:text-[#D7191F] flex items-center justify-center shadow-xs cursor-pointer"
                    >
                      <Heart
                        className={`w-4 h-4 ${isSaved ? 'fill-[#D7191F] text-[#D7191F]' : ''}`}
                      />
                    </button>
                    <div className="absolute bottom-2.5 start-2.5 flex flex-wrap items-center gap-1 pointer-events-none">
                      <span
                        className={`px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.06em] shadow-xs ${intensityBadgeCls}`}
                      >
                        {defaultIntensity}
                      </span>
                      <span className="px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.05em] bg-white/95 text-[#141010] shadow-xs">
                        {defaultSize}
                      </span>
                    </div>
                  </div>

                  <div className="p-3.5 sm:p-4 flex items-center justify-between gap-2 border-t border-[#F4EBEB]">
                    <div className="min-w-0">
                      <button
                        type="button"
                        onClick={() => onSelectProduct(product, defaultIntensity)}
                        className="text-start font-semibold text-[13px] sm:text-[13.5px] text-[#141010] hover:text-[#D7191F] truncate block w-full cursor-pointer"
                      >
                        {isAr && meta ? meta.arabicName : product.name}
                        {!isAr && meta && (
                          <span className="hidden sm:inline">{` · ${meta.arabicName}`}</span>
                        )}
                      </button>
                      <div className="flex items-baseline gap-1.5 mt-1">
                        {hasOffer && compareAtUsd && (
                          <span className="text-[11px] text-[#888888] line-through tabular-nums">
                            {formatPrice(compareAtUsd, currency, false)}
                          </span>
                        )}
                        <span
                          className={`text-[13.5px] sm:text-[14px] font-bold tabular-nums ${
                            hasOffer ? 'text-[#D7191F]' : 'text-[#141010]'
                          }`}
                        >
                          {formatPrice(product.priceUsd, currency, false)}
                        </span>
                      </div>
                    </div>
                    <button
                      type="button"
                      aria-label={`Add ${product.name} to bag`}
                      onClick={() => handleQuickAdd(product)}
                      className="w-8 h-8 rounded-[4px] bg-[#D7191F] hover:bg-[#141010] text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
                    >
                      <Plus className="w-4 h-4 stroke-[2.2]" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Horizontal Slider Progress Indicator Track (Matching Reference 3rd Image) */}
          <div
            onClick={handleTrackClick}
            role="presentation"
            className="mt-2 h-[3px] w-full bg-[#141010]/15 rounded-full relative overflow-hidden cursor-pointer"
          >
            <div
              style={{
                width: `${sliderThumbPct}%`,
                insetInlineStart: `${sliderOffsetPct}%`,
              }}
              className="absolute top-0 bottom-0 bg-[#D7191F] rounded-full transition-all duration-150"
            />
          </div>
        </div>
      </section>

      {/* 4. Seasonal Products Single-Product Slider + Extreme & Madness Collection */}
      <section className="bg-[#FFFFFF] py-12 md:py-14 px-5 md:px-10">
        <div className="max-w-[1160px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          {/* Left: Extreme & Madness Collection Full-Bleed Rounded Card */}
          <button
            type="button"
            onClick={() => onSelectCollection('Bean bags')}
            className="md:col-span-6 group relative rounded-xl overflow-hidden aspect-[4/4.2] bg-[#141010] text-left cursor-pointer shadow-lg"
          >
            <img
              src={VANCE_EDITORIAL_VISUALS.edExtremeLava}
              alt="Dr. Chilli Extreme & Madness Collection"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
            />
            <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#141010]/85 to-transparent" />
            <span className="absolute bottom-6 start-6 text-white text-[11px] font-semibold uppercase tracking-[0.08em] underline decoration-[#FF5A1F] decoration-2 underline-offset-4 inline-flex items-center gap-1.5 group-hover:translate-x-1 transition-transform duration-300">
              {isAr ? 'مجموعة الحرارة القصوى والجنون' : 'MEET THE EXTREME & MADNESS COLLECTION'}
              <ArrowUpRight className="w-3.5 h-3.5" />
            </span>
          </button>

          {/* Right: Seasonal Products Single-Product Slider */}
          <div className="md:col-span-6 bg-[#F7F7F7] rounded-xl p-6 sm:p-8 flex flex-col items-center text-center shadow-sm border border-[#EFEFEF]">
            <div className="space-y-1.5 mb-5 max-w-[400px]">
              <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#D7191F]">
                {isAr ? 'دفعات الحصاد البحريني' : 'LIMITED HARVEST RELEASES'}
              </p>
              <h2 className="text-[20px] sm:text-[22px] md:text-[26px] font-semibold tracking-[0.01em] text-[#141010]">
                {isAr ? 'المنتجات الموسمية' : 'Seasonal Products'}
              </h2>
              <p className="text-[12px] sm:text-[13px] md:text-[14px] text-[#555555]">
                {isAr
                  ? 'نكهات موسمية من اللومي، التوت البحريني، المانجو والتمر الهندي.'
                  : 'Small-batch seasonal infusions — Lumi, Toot Baharain, Mango Tango & Tamr Hindi.'}
              </p>
            </div>

            {activeSeasonalProduct && (() => {
              const imgProps = getVanceProductImageProps(
                activeSeasonalProduct.id,
                activeSeasonalProduct.image
              );
              const {
                meta,
                defaultIntensity,
                defaultSize,
                compareAtUsd,
                hasOffer,
                ribbonLabel,
                intensityBadgeCls,
              } = getProductDisplayMeta(activeSeasonalProduct);
              const isSaved = savedIds.includes(activeSeasonalProduct.id);
              return (
                <div className="w-full max-w-[300px] bg-white rounded-md overflow-hidden shadow-md border border-[#EAEAEA] text-start">
                  <div className="relative aspect-[4/3.6] bg-[#F7F6F5] overflow-hidden group">
                    {ribbonLabel && (
                      <span
                        className={`absolute top-2.5 start-2.5 z-10 px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.06em] shadow-xs ${
                          hasOffer || meta?.isBestSeller
                            ? 'bg-[#D7191F] text-white'
                            : defaultIntensity === 'Madness'
                            ? 'bg-[#141010] text-[#FF5A1F]'
                            : 'bg-[#141010] text-white'
                        }`}
                      >
                        {ribbonLabel}
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() => onSelectProduct(activeSeasonalProduct, defaultIntensity)}
                      className="block w-full h-full cursor-pointer"
                    >
                      <img
                        src={activeSeasonalProduct.image}
                        alt={activeSeasonalProduct.name}
                        style={imgProps.style}
                        className={`w-full h-full transition-transform duration-500 group-hover:scale-105 ${imgProps.className}`}
                      />
                    </button>
                    <button
                      type="button"
                      aria-label={isSaved ? 'Remove from wishlist' : 'Save to wishlist'}
                      onClick={() => onToggleSave(activeSeasonalProduct.id)}
                      className="absolute top-2.5 end-2.5 w-8 h-8 rounded-full bg-white/90 text-[#141010] hover:text-[#D7191F] flex items-center justify-center shadow-xs cursor-pointer"
                    >
                      <Heart
                        className={`w-4 h-4 ${isSaved ? 'fill-[#D7191F] text-[#D7191F]' : ''}`}
                      />
                    </button>
                    <div className="absolute bottom-2.5 start-2.5 flex flex-wrap items-center gap-1 pointer-events-none">
                      <span
                        className={`px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.06em] shadow-xs ${intensityBadgeCls}`}
                      >
                        {defaultIntensity}
                      </span>
                      <span className="px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.05em] bg-white/95 text-[#141010] shadow-xs">
                        {defaultSize}
                      </span>
                    </div>
                  </div>
                  <div className="p-3.5 flex items-center justify-between gap-2 border-t border-[#EFEFEF]">
                    <div className="min-w-0">
                      <button
                        type="button"
                        onClick={() => onSelectProduct(activeSeasonalProduct, defaultIntensity)}
                        className="font-semibold text-[13px] text-[#141010] hover:text-[#D7191F] truncate block w-full text-start cursor-pointer"
                      >
                        {isAr && meta ? meta.arabicName : activeSeasonalProduct.name}
                        {!isAr && meta && (
                          <span className="hidden sm:inline">{` · ${meta.arabicName}`}</span>
                        )}
                      </button>
                      <div className="flex items-baseline gap-1.5 mt-0.5">
                        {hasOffer && compareAtUsd && (
                          <span className="text-[11px] text-[#888888] line-through tabular-nums">
                            {formatPrice(compareAtUsd, currency, false)}
                          </span>
                        )}
                        <span
                          className={`text-[13px] font-bold tabular-nums ${
                            hasOffer ? 'text-[#D7191F]' : 'text-[#141010]'
                          }`}
                        >
                          {formatPrice(activeSeasonalProduct.priceUsd, currency, false)}
                        </span>
                      </div>
                    </div>
                    <button
                      type="button"
                      aria-label={`Add ${activeSeasonalProduct.name} to bag`}
                      onClick={() => handleQuickAdd(activeSeasonalProduct)}
                      className="w-8 h-8 rounded-[4px] bg-[#D7191F] hover:bg-[#141010] text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
                    >
                      <Plus className="w-4 h-4 stroke-[2.2]" />
                    </button>
                  </div>
                </div>
              );
            })()}

            <div className="flex items-center gap-3 mt-5">
              <button
                type="button"
                aria-label="Previous seasonal product"
                onClick={() =>
                  setSeasonalIdx(
                    (prev) => (prev - 1 + seasonalProducts.length) % seasonalProducts.length
                  )
                }
                className="w-8 h-8 rounded-full bg-white border border-[#DEDEDE] text-[#141010] hover:bg-[#141010] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ArrowLeft className={`w-3.5 h-3.5 ${isAr ? 'rotate-180' : ''}`} />
              </button>
              <span className="text-[11px] font-medium tabular-nums tracking-[0.12em] text-[#7A7171]">
                {String(seasonalIdx + 1).padStart(2, '0')}/
                {String(seasonalProducts.length).padStart(2, '0')}
              </span>
              <button
                type="button"
                aria-label="Next seasonal product"
                onClick={() =>
                  setSeasonalIdx((prev) => (prev + 1) % seasonalProducts.length)
                }
                className="w-8 h-8 rounded-full bg-white border border-[#DEDEDE] text-[#141010] hover:bg-[#141010] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ArrowRight className={`w-3.5 h-3.5 ${isAr ? 'rotate-180' : ''}`} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Best Sellers Carousel (Aligned & Styled Exactly Like Featured Products) */}
      <section className="bg-[#FFFFFF] pb-14 px-5 md:px-10 border-t border-[#EFEFEF] pt-12">
        <div className="max-w-[1380px] mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-4">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#D7191F]">
                {isAr ? 'الأكثر طلباً في البحرين' : 'MOST ORDERED IN BAHRAIN'}
              </p>
              <h2 className="text-[18px] sm:text-[20px] md:text-[24px] font-semibold tracking-[0.01em] text-[#141010]">
                {isAr ? 'الأكثر مبيعاً' : 'Best Sellers'}
              </h2>
            </div>

            <div className="flex items-center gap-3 self-start sm:self-auto">
              {bestSellerSlides.length > 1 && (
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    aria-label="Previous best sellers"
                    onClick={() =>
                      setBestIdx(
                        (prev) => (prev - 1 + bestSellerSlides.length) % bestSellerSlides.length
                      )
                    }
                    className="w-8 h-8 rounded-full bg-white border border-[#E5E5E5] text-[#141010] hover:bg-[#D7191F] hover:border-[#D7191F] hover:text-white flex items-center justify-center transition-colors cursor-pointer shadow-xs"
                  >
                    <ArrowLeft className={`w-3.5 h-3.5 ${isAr ? 'rotate-180' : ''}`} />
                  </button>
                  <button
                    type="button"
                    aria-label="Next best sellers"
                    onClick={() =>
                      setBestIdx((prev) => (prev + 1) % bestSellerSlides.length)
                    }
                    className="w-8 h-8 rounded-full bg-white border border-[#E5E5E5] text-[#141010] hover:bg-[#D7191F] hover:border-[#D7191F] hover:text-white flex items-center justify-center transition-colors cursor-pointer shadow-xs"
                  >
                    <ArrowRight className={`w-3.5 h-3.5 ${isAr ? 'rotate-180' : ''}`} />
                  </button>
                </div>
              )}

              <button
                type="button"
                onClick={() => {
                  const matched = SECTION_CATEGORY_TABS.find((t) => t.key === bestTab);
                  onSelectCollection(matched ? matched.collectionCat : 'All');
                }}
                className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#141010] underline decoration-[#D7191F] decoration-2 underline-offset-4 hover:text-[#D7191F] transition-colors cursor-pointer"
              >
                {isAr ? 'عرض الكل' : 'VIEW ALL'}
              </button>
            </div>
          </div>

          {/* 4 Category Tabs Directly Below Best Sellers Heading (Left-Aligned Like Featured Products) */}
          <div
            role="tablist"
            aria-label="Best seller categories"
            className="pb-4 mb-5 border-b border-[#F3F1F1] flex flex-wrap items-center gap-2 sm:gap-2.5"
          >
            {SECTION_CATEGORY_TABS.map((tab) => {
              const isActive = bestTab === tab.key;
              return (
                <motion.button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  whileHover={{ y: -1.5 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => {
                    setBestTab(isActive ? null : tab.key);
                    setBestIdx(0);
                  }}
                  className={`group inline-flex items-center gap-2 sm:gap-2.5 pl-1.5 pr-3.5 sm:pl-2 sm:pr-4 py-1.5 rounded-lg border text-[12px] sm:text-[13px] tracking-[0.01em] transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'bg-[#141010] text-white border-[#141010] font-semibold shadow-sm'
                      : 'bg-[#FAF9F9] text-[#141010] border-[#E7E3E3] hover:bg-white hover:border-[#141010]/30 font-medium'
                  }`}
                >
                  <span
                    className={`w-6 h-6 sm:w-7 sm:h-7 rounded-md flex items-center justify-center transition-colors duration-200 shrink-0 ${
                      isActive
                        ? 'bg-[#D7191F] text-white'
                        : 'bg-[#FDECEC] text-[#D7191F] group-hover:bg-[#D7191F] group-hover:text-white'
                    }`}
                  >
                    {renderVanceCategoryIcon(tab.key)}
                  </span>
                  <span>{isAr ? tab.labelAr : tab.labelEn}</span>
                </motion.button>
              );
            })}
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {activeBestSlide.map((product) => {
              const imgProps = getVanceProductImageProps(product.id, product.image);
              const {
                meta,
                defaultIntensity,
                defaultSize,
                compareAtUsd,
                hasOffer,
                ribbonLabel,
                intensityBadgeCls,
              } = getProductDisplayMeta(product);
              const isSaved = savedIds.includes(product.id);
              return (
                <div key={product.id} className="group flex flex-col">
                  <div className="relative aspect-[4/4.4] rounded-md bg-[#F6F6F6] overflow-hidden">
                    {ribbonLabel && (
                      <span
                        className={`absolute top-2.5 start-2.5 z-10 px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.06em] shadow-xs ${
                          hasOffer || meta?.isBestSeller
                            ? 'bg-[#D7191F] text-white'
                            : defaultIntensity === 'Madness'
                            ? 'bg-[#141010] text-[#FF5A1F]'
                            : 'bg-[#141010] text-white'
                        }`}
                      >
                        {ribbonLabel}
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product, defaultIntensity)}
                      className="w-full h-full block cursor-pointer"
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        style={imgProps.style}
                        className={`w-full h-full transition-transform duration-500 group-hover:scale-105 ${imgProps.className}`}
                      />
                    </button>
                    <button
                      type="button"
                      aria-label={isSaved ? 'Remove from wishlist' : 'Save to wishlist'}
                      onClick={() => onToggleSave(product.id)}
                      className="absolute top-2.5 end-2.5 w-8 h-8 rounded-full bg-white/90 text-[#141010] hover:text-[#D7191F] flex items-center justify-center shadow-xs cursor-pointer"
                    >
                      <Heart
                        className={`w-4 h-4 ${isSaved ? 'fill-[#D7191F] text-[#D7191F]' : ''}`}
                      />
                    </button>
                    <div className="absolute bottom-3 start-2.5 flex flex-wrap items-center gap-1 pointer-events-none">
                      <span
                        className={`px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.06em] shadow-xs ${intensityBadgeCls}`}
                      >
                        {defaultIntensity}
                      </span>
                      <span className="px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.05em] bg-white/95 text-[#141010] shadow-xs">
                        {defaultSize}
                      </span>
                    </div>
                    <button
                      type="button"
                      aria-label={`Add ${product.name} to bag`}
                      onClick={() => handleQuickAdd(product)}
                      className="absolute bottom-3 end-3 w-9 h-9 rounded-full bg-white border border-[#E5E5E5] text-[#141010] shadow-sm hover:bg-[#D7191F] hover:border-[#D7191F] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ShoppingBag className="w-4 h-4 stroke-[1.7]" />
                    </button>
                  </div>
                  <div className="pt-3 flex items-baseline justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product, defaultIntensity)}
                      className="text-start font-semibold text-[13px] text-[#141010] hover:text-[#D7191F] truncate block cursor-pointer"
                    >
                      {isAr && meta ? meta.arabicName : product.name}
                      {!isAr && meta && (
                        <span className="hidden sm:inline">{` · ${meta.arabicName}`}</span>
                      )}
                    </button>
                    <span className="flex items-baseline gap-1.5 shrink-0">
                      {hasOffer && compareAtUsd && (
                        <span className="text-[11px] text-[#888888] line-through tabular-nums">
                          {formatPrice(compareAtUsd, currency, false)}
                        </span>
                      )}
                      <span
                        className={`text-[13px] font-bold tabular-nums ${
                          hasOffer ? 'text-[#D7191F]' : 'text-[#141010]'
                        }`}
                      >
                        {formatPrice(product.priceUsd, currency, false)}
                      </span>
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Dark Obsidian Band — Uniformly Sized Instagram Strip (Consistent Card Sizes, Reference Header Style & Option 1 Content/Colors) */}
      <section
        id="dr-chilli-instagram"
        className="bg-[#141010] text-[#FFF8F2] py-14 md:py-20 px-5 md:px-10"
      >
        <div className="max-w-[1380px] mx-auto">
          <div className="max-w-[780px] mx-auto text-center mb-10 md:mb-12 space-y-2.5">
            <p className="font-script-chilli text-[20px] md:text-[22px] text-[#C9A24B] leading-none">
              {isAr ? 'شاركنا لحظاتك الحارة' : 'Spice Up Your Feed'}
            </p>

            <h2 className="flex flex-col items-center justify-center">
              <span className="text-[20px] md:text-[26px] font-semibold uppercase tracking-[0.02em] text-white leading-tight">
                {isAr ? 'على إنستغرام' : 'AS SEEN ON'}
              </span>
              <span className="inline-flex items-center gap-2 bg-[#C9A24B] text-[#141010] -rotate-[1.5deg] px-4 py-1 mt-1.5 shadow-lg text-[20px] md:text-[26px] font-bold uppercase tracking-[0.02em] leading-none">
                <Instagram className="w-4 h-4 md:w-5 md:h-5 text-[#D7191F] stroke-[2]" />
                <span>{isAr ? '@dr.chilli.bh' : '@DR.CHILLI.BH'}</span>
              </span>
            </h2>

            <p className="text-[12px] text-white/75 pt-1">
              {isAr
                ? 'اضغط على أي صورة لاكتشاف النكهة وتسوّق المنتج مباشرة.'
                : 'Tag @dr.chilli.bh in Bahrain — tap any post to shop the featured sauce or jar.'}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5 md:gap-4 items-stretch">
            {INSTAGRAM_POSTS.map((post) => (
              <button
                key={post.id}
                type="button"
                onClick={() => handleOpenProductById(post.productId)}
                className="group relative aspect-[4/5] w-full rounded-md overflow-hidden bg-[#1D1717] text-left cursor-pointer shadow-lg"
              >
                <img
                  src={post.image}
                  alt={post.captionEn}
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />

                <span className="absolute top-2.5 end-2.5 w-7 h-7 rounded-full bg-[#141010]/70 backdrop-blur-xs text-white flex items-center justify-center group-hover:bg-[#D7191F] transition-colors duration-300">
                  <Instagram className="w-3.5 h-3.5" />
                </span>

                <div className="absolute inset-0 bg-[#141010]/75 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-3.5 text-[#FFF8F2]">
                  <div className="flex items-center gap-3 text-[11px] font-medium">
                    <span className="inline-flex items-center gap-1">
                      <Heart className="w-3.5 h-3.5 text-[#D7191F] fill-[#D7191F]" />
                      {post.likes}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MessageCircle className="w-3.5 h-3.5" />
                      {post.comments}
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    <p className="text-[11px] leading-[1.4] line-clamp-3 text-[#FFF8F2]/95">
                      {isAr ? post.captionAr : post.captionEn}
                    </p>
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-[0.1em] text-[#C9A24B]">
                      {isAr ? 'تسوّق المنتج' : 'SHOP POST'}
                      <ArrowUpRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>

          <div className="mt-8 md:mt-10 text-center">
            <a
              href="https://www.instagram.com/dr.chilli.bh/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#D7191F] hover:bg-white hover:text-[#141010] text-white transition-colors duration-300 text-[11px] font-bold uppercase tracking-[0.1em]"
            >
              <Instagram className="w-3.5 h-3.5" />
              <span>{isAr ? 'تابع @dr.chilli.bh' : 'FOLLOW @DR.CHILLI.BH'}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </section>

      {/* 7. Exact Option 1 Footer */}
      <VanceFooter
        lang={lang}
        onSelectCategory={onSelectCollection}
        onOpenModal={onOpenModal}
      />
    </div>
  );
};
