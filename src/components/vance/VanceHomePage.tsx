import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowRight,
  ArrowLeft,
  Pause,
  Play,
  Instagram,
  Heart,
  MessageCircle,
  ArrowUpRight,
} from 'lucide-react';
import {
  Product,
  CurrencyConfig,
  CollectionCategory,
} from '../../data/catalog';
import { VANCE_EDITORIAL_VISUALS } from '../../data/vanceVisuals';
import { VANCE_PRODUCT_META, VanceFilterCategory } from '../../data/vanceCatalog';
import { VanceProductCard } from './VanceProductCard';
import { VanceAboutSection } from './VanceAboutSection';
import { VanceFooter } from './VanceFooter';
import { renderVanceCategoryIcon } from './VanceCategoryIcons';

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

interface VanceHomePageProps {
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
  onExpressCheckout: (
    product: Product,
    intensityName: string,
    sizeName: string
  ) => void;
  onOpenModal: (modal: 'trade' | 'account' | 'materials') => void;
}

const HERO_EASE = [0.22, 1, 0.36, 1] as const;
const SLIDE_DURATION_MS = 6000;

interface HeroSlide {
  id: string;
  image: string;
  mobilePosClass: string;
  alt: string;
  eyebrowEn: string;
  eyebrowAr: string;
  titleEn: string;
  titleAr: string;
  ctaPrimaryEn: string;
  ctaPrimaryAr: string;
  ctaPrimaryCol: CollectionCategory;
  ctaSecondaryEn: string;
  ctaSecondaryAr: string;
  ctaSecondaryCol: CollectionCategory;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-signature',
    image: VANCE_EDITORIAL_VISUALS.headerBanner,
    mobilePosClass: 'object-[68%_center] sm:object-center',
    alt: 'Dr. Chilli — The Hottest Sauce — Add a Touch of Heat to Your Life',
    eyebrowEn: 'BAHRAIN SMALL-BATCH CRAFT',
    eyebrowAr: 'صناعة بحرينية بمكونات طبيعية',
    titleEn: 'Spice Up Your Life',
    titleAr: 'أضف نكهة التوابل لحياتك',
    ctaPrimaryEn: 'SHOP HOT SAUCES (15)',
    ctaPrimaryAr: 'تسوّق الصلصات الحارة (15)',
    ctaPrimaryCol: 'Loungers & Daybeds',
    ctaSecondaryEn: 'SHOP ALL PRODUCTS',
    ctaSecondaryAr: 'تسوّق جميع المنتجات',
    ctaSecondaryCol: 'All',
  },
  {
    id: 'slide-premium-collection',
    image: VANCE_EDITORIAL_VISUALS.heroCollectionBanner,
    mobilePosClass: 'object-center',
    alt: 'Dr. Chilli — Hot Sauces, Mabooch, Spices & Achar Collection',
    eyebrowEn: 'HOT SAUCES · MABOOCH · SPICES · ACHAR',
    eyebrowAr: 'صلصات حارة · معبوج · بهارات · أجار',
    titleEn: 'The Hottest Sauce Collection',
    titleAr: 'مجموعة الصلصات والأطباق الحارة',
    ctaPrimaryEn: 'SHOP MABOOCH & ACHAR',
    ctaPrimaryAr: 'تسوّق المعبوج والأجار',
    ctaPrimaryCol: 'Ottomans & footstools',
    ctaSecondaryEn: 'EXPLORE SPICES',
    ctaSecondaryAr: 'اكتشف التوابل',
    ctaSecondaryCol: 'Side Tables',
  },
];

interface InstagramTile {
  id: string;
  image: string;
  productId: string;
  handleTag: string;
  captionEn: string;
  captionAr: string;
  likes: string;
  comments: string;
}

const INSTAGRAM_POSTS: InstagramTile[] = [
  {
    id: 'ig-lineup',
    image: VANCE_EDITORIAL_VISUALS.realSaucesLineup,
    productId: 'dc-lumi',
    handleTag: '@dr.chilli.bh',
    captionEn: 'Our full Bahraini lineup — Lumi, Isbar Bahrini, Toot Baharain & Mango Tango.',
    captionAr: 'تشكيلتنا البحرينية الكاملة — لومي، إصبار، توت بحريني ومانجو تانجو.',
    likes: '1.4k',
    comments: '68',
  },
  {
    id: 'ig-lumi',
    image: VANCE_EDITORIAL_VISUALS.bottleLumi,
    productId: 'dc-lumi',
    handleTag: 'Lumi · لومي',
    captionEn: 'Sun-ripened Bahraini lime with a gentle golden kick. Everyday favorite.',
    captionAr: 'نكهة الليمون البحريني المنعش بحرارة معتدلة لكل يوم.',
    likes: '982',
    comments: '41',
  },
  {
    id: 'ig-olives',
    image: VANCE_EDITORIAL_VISUALS.edChiliOlives,
    productId: 'dc-wanaseh',
    handleTag: 'Wanaseh · وناسة',
    captionEn: 'Hand-packed red-lid Wanaseh Chili Olives Achar with fresh red chillies & herbs.',
    captionAr: 'أجار زيتون وناسة الحار المعبأ يدوياً مع الفلفل الأحمر والأعشاب.',
    likes: '1.2k',
    comments: '53',
  },
  {
    id: 'ig-toot',
    image: VANCE_EDITORIAL_VISUALS.bottleTootBahrini,
    productId: 'dc-toot-bahrini',
    handleTag: 'Toot Baharain · توت بحريني',
    captionEn: 'Deep Bahraini mulberry sweetness balanced with slow-building chilli warmth.',
    captionAr: 'حلاوة التوت البحريني الأصيل مع لمسة فلفل دافئة.',
    likes: '864',
    comments: '39',
  },
  {
    id: 'ig-jars',
    image: VANCE_EDITORIAL_VISUALS.realJarsLineup,
    productId: 'dc-ala-kyfik',
    handleTag: 'Ala Kyfik · على كيفك',
    captionEn: 'Crushed chilli Mabooch & Maabooch Shagra sealed fresh under our red lid.',
    captionAr: 'معبوج على كيفك ومعبوج شقراء البحريني بالغطاء الأحمر.',
    likes: '1.1k',
    comments: '47',
  },
  {
    id: 'ig-mango',
    image: VANCE_EDITORIAL_VISUALS.bottleMangoTango,
    productId: 'dc-mango-tango',
    handleTag: 'Mango Tango · مانجو تانجو',
    captionEn: 'Tropical ripe mango meets habanero fire. Sweet upfront, bold heat finish.',
    captionAr: 'مانجو استوائي حلو مع حرارة الهبانيرو المتوازنة.',
    likes: '1.3k',
    comments: '62',
  },
];

export const VanceHomePage: React.FC<VanceHomePageProps> = ({
  products,
  currency,
  lang = 'en',
  savedIds,
  onToggleSave,
  onSelectProduct,
  onSelectCollection,
  onAddToCart,
  onExpressCheckout,
  onOpenModal,
}) => {
  const [heroIdx, setHeroIdx] = useState(0);
  const [heroDir, setHeroDir] = useState(1);
  const [heroPlaying, setHeroPlaying] = useState(true);
  const [heroHovered, setHeroHovered] = useState(false);
  const [featuredTab, setFeaturedTab] = useState<VanceFilterCategory | null>(null);
  const [seasonalIdx, setSeasonalIdx] = useState(0);
  const [seasonalDir, setSeasonalDir] = useState(1);
  const [bestTab, setBestTab] = useState<VanceFilterCategory | null>(null);
  const [bestIdx, setBestIdx] = useState(0);
  const [bestDir, setBestDir] = useState(1);

  const heroTouchStartX = useRef<number | null>(null);
  const heroTouchStartY = useRef<number | null>(null);
  const seasonalTouchStartX = useRef<number | null>(null);
  const seasonalTouchStartY = useRef<number | null>(null);
  const bestTouchStartX = useRef<number | null>(null);
  const bestTouchStartY = useRef<number | null>(null);

  const isAr = lang === 'ar';

  const goToHeroSlide = useCallback(
    (nextIndex: number, direction?: number) => {
      const normalized = (nextIndex + HERO_SLIDES.length) % HERO_SLIDES.length;
      setHeroDir(direction ?? (normalized >= heroIdx ? 1 : -1));
      setHeroIdx(normalized);
    },
    [heroIdx]
  );

  useEffect(() => {
    if (!heroPlaying || heroHovered) return;
    const timer = window.setInterval(() => {
      setHeroDir(1);
      setHeroIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [heroPlaying, heroHovered]);

  const activeSlide = HERO_SLIDES[heroIdx];

  const featuredProducts = (
    featuredTab
      ? products.filter((p) => VANCE_PRODUCT_META[p.id]?.filterCategory === featuredTab)
      : products.filter((p) => VANCE_PRODUCT_META[p.id]?.isFeatured)
  ).slice(0, 4);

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
  const activeBestSlide = bestSellerSlides[bestIdx] || bestSellerSlides[0] || [];

  const goToSeasonalSlide = (nextIndex: number, direction?: number) => {
    if (seasonalProducts.length <= 1) return;
    const normalized =
      (nextIndex + seasonalProducts.length) % seasonalProducts.length;
    setSeasonalDir(direction ?? (normalized >= seasonalIdx ? 1 : -1));
    setSeasonalIdx(normalized);
  };

  const goToBestSlide = (nextIndex: number, direction?: number) => {
    if (bestSellerSlides.length <= 1) return;
    const normalized =
      (nextIndex + bestSellerSlides.length) % bestSellerSlides.length;
    setBestDir(direction ?? (normalized >= bestIdx ? 1 : -1));
    setBestIdx(normalized);
  };

  const handleOpenProductById = (productId: string) => {
    const found = products.find((p) => p.id === productId);
    if (found) {
      onSelectProduct(found, VANCE_PRODUCT_META[found.id]?.intensity || found.swatches[0].name);
    } else {
      onSelectCollection('All');
    }
  };

  return (
    <div className="bg-[#FFFFFF] text-[#141010] overflow-x-clip">
      {/* 1. Full-Bleed Animated Multi-Slide Hero Banner Slider (Mobile Portrait Sized + Desktop 16:9) */}
      <section
        className="relative w-full aspect-[4/5] min-h-[470px] sm:min-h-0 sm:aspect-[16/9] max-h-[760px] overflow-hidden bg-[#141010] group/hero"
        onMouseEnter={() => setHeroHovered(true)}
        onMouseLeave={() => setHeroHovered(false)}
        onTouchStart={(e) => {
          heroTouchStartX.current = e.touches[0].clientX;
          heroTouchStartY.current = e.touches[0].clientY;
        }}
        onTouchEnd={(e) => {
          if (heroTouchStartX.current === null || heroTouchStartY.current === null) return;
          const dx = e.changedTouches[0].clientX - heroTouchStartX.current;
          const dy = e.changedTouches[0].clientY - heroTouchStartY.current;
          heroTouchStartX.current = null;
          heroTouchStartY.current = null;
          if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy)) {
            if (dx < 0) goToHeroSlide(heroIdx + 1, 1);
            else goToHeroSlide(heroIdx - 1, -1);
          }
        }}
      >
        <AnimatePresence initial={false} custom={heroDir} mode="sync">
          <motion.div
            key={activeSlide.id}
            custom={heroDir}
            variants={{
              enter: (dir: number) => ({
                opacity: 0.45,
                x: dir > 0 ? '6%' : '-6%',
                scale: 1.08,
                clipPath:
                  dir > 0
                    ? 'inset(0% 0% 0% 100%)'
                    : 'inset(0% 100% 0% 0%)',
              }),
              center: {
                opacity: 1,
                x: '0%',
                scale: heroPlaying && !heroHovered ? 1.02 : 1,
                clipPath: 'inset(0% 0% 0% 0%)',
              },
              exit: (dir: number) => ({
                opacity: 0.25,
                x: dir > 0 ? '-5%' : '5%',
                scale: 0.97,
                clipPath: 'inset(0% 0% 0% 0%)',
              }),
            }}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              clipPath: { duration: 0.85, ease: HERO_EASE },
              x: { duration: 0.9, ease: HERO_EASE },
              opacity: { duration: 0.65, ease: HERO_EASE },
              scale: { duration: 6.4, ease: 'easeOut' },
            }}
            className="absolute inset-0 w-full h-full will-change-transform"
          >
            <img
              src={activeSlide.image}
              alt={activeSlide.alt}
              className={`w-full h-full object-cover select-none ${activeSlide.mobilePosClass}`}
            />
          </motion.div>
        </AnimatePresence>

        {/* Subtle luxury gradient veil for legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-60 sm:h-44 md:h-56 bg-gradient-to-t from-[#141010]/85 via-[#141010]/45 to-transparent pointer-events-none z-10"
        />

        {/* Modern Glass Circular Prev / Next Hero Arrows */}
        <motion.button
          type="button"
          aria-label="Previous hero slide"
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
          transition={{ type: 'spring', stiffness: 420, damping: 24 }}
          onClick={() => goToHeroSlide(heroIdx - 1, -1)}
          className="group flex items-center justify-center w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-[#141010]/45 backdrop-blur-md border border-white/25 hover:bg-[#D7191F] hover:border-[#D7191F] text-white transition-colors duration-300 absolute start-3 sm:start-5 top-[42%] sm:top-1/2 -translate-y-1/2 z-20 shadow-lg cursor-pointer"
        >
          <ArrowLeft
            className={`w-4 h-4 stroke-[1.75] transition-transform duration-300 group-hover:-translate-x-0.5 ${
              isAr ? 'rotate-180 group-hover:translate-x-0.5' : ''
            }`}
          />
        </motion.button>

        <motion.button
          type="button"
          aria-label="Next hero slide"
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
          transition={{ type: 'spring', stiffness: 420, damping: 24 }}
          onClick={() => goToHeroSlide(heroIdx + 1, 1)}
          className="group flex items-center justify-center w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-[#141010]/45 backdrop-blur-md border border-white/25 hover:bg-[#D7191F] hover:border-[#D7191F] text-white transition-colors duration-300 absolute end-3 sm:end-5 top-[42%] sm:top-1/2 -translate-y-1/2 z-20 shadow-lg cursor-pointer"
        >
          <ArrowRight
            className={`w-4 h-4 stroke-[1.75] transition-transform duration-300 group-hover:translate-x-0.5 ${
              isAr ? 'rotate-180 group-hover:-translate-x-0.5' : ''
            }`}
          />
        </motion.button>

        {/* Staggered Blur-Reveal Overlay Typography & Controls */}
        <div className="absolute bottom-5 start-4 end-4 sm:bottom-6 md:bottom-8 md:start-9 md:end-9 z-20 flex flex-col sm:flex-row sm:items-end justify-between gap-3.5 sm:gap-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeSlide.id}-copy`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -10, filter: 'blur(4px)' }}
              transition={{ duration: 0.35, ease: HERO_EASE }}
              className="text-[#FFF8F2] space-y-1.5 sm:space-y-2"
            >
              <motion.p
                initial={{ opacity: 0, y: 14, filter: 'blur(4px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ duration: 0.5, delay: 0.08, ease: HERO_EASE }}
                className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#C9A24B]"
              >
                {isAr ? activeSlide.eyebrowAr : activeSlide.eyebrowEn}
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 18, filter: 'blur(6px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ duration: 0.55, delay: 0.16, ease: HERO_EASE }}
                className="text-[22px] sm:text-[26px] md:text-[32px] font-semibold tracking-[0.01em] text-[#FFF8F2] leading-tight"
              >
                {isAr ? activeSlide.titleAr : activeSlide.titleEn}
              </motion.h1>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.24, ease: HERO_EASE }}
                className="flex flex-wrap items-center gap-4 sm:gap-5 md:gap-6 text-[11px] font-semibold uppercase tracking-[0.08em] pt-0.5"
              >
                <button
                  type="button"
                  onClick={() => onSelectCollection(activeSlide.ctaPrimaryCol)}
                  className="underline decoration-[#D7191F] decoration-2 underline-offset-4 hover:text-[#FFD6D8] transition-colors cursor-pointer"
                >
                  {isAr ? activeSlide.ctaPrimaryAr : activeSlide.ctaPrimaryEn}
                </button>
                <button
                  type="button"
                  onClick={() => onSelectCollection(activeSlide.ctaSecondaryCol)}
                  className="underline decoration-white/75 underline-offset-4 hover:text-[#C9A24B] transition-colors cursor-pointer"
                >
                  {isAr ? activeSlide.ctaSecondaryAr : activeSlide.ctaSecondaryEn}
                </button>
              </motion.div>
            </motion.div>
          </AnimatePresence>

          {/* Bottom-Right Slider Counter, Progress Bars & Play/Pause */}
          <div className="flex items-center gap-3 sm:gap-4 text-white/90">
            <span className="text-[11px] font-medium tabular-nums tracking-[0.14em] text-white/80">
              {String(heroIdx + 1).padStart(2, '0')} / {String(HERO_SLIDES.length).padStart(2, '0')}
            </span>

            <div className="flex items-center gap-2" role="tablist" aria-label="Hero banner slides">
              {HERO_SLIDES.map((slide, idx) => {
                const isActive = idx === heroIdx;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Slide ${idx + 1}`}
                    onClick={() => goToHeroSlide(idx)}
                    className="group py-2 cursor-pointer"
                  >
                    <span className="block relative w-10 md:w-14 h-[3px] rounded-full bg-white/30 overflow-hidden">
                      {isActive && (
                        <motion.span
                          key={`${slide.id}-${heroPlaying ? 'play' : 'pause'}`}
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: heroPlaying && !heroHovered ? 1 : 0.45 }}
                          transition={{
                            duration: heroPlaying && !heroHovered ? SLIDE_DURATION_MS / 1000 : 0.3,
                            ease: 'linear',
                          }}
                          style={{ transformOrigin: isAr ? '100% 50%' : '0% 50%' }}
                          className="absolute inset-0 bg-[#D7191F]"
                        />
                      )}
                    </span>
                  </button>
                );
              })}
            </div>

            <motion.button
              type="button"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              onClick={() => setHeroPlaying((prev) => !prev)}
              aria-label={heroPlaying ? 'Pause hero slider' : 'Play hero slider'}
              className="p-2 rounded-full bg-[#141010]/45 backdrop-blur-md border border-white/20 hover:bg-[#D7191F] hover:border-[#D7191F] transition-colors cursor-pointer"
            >
              {heroPlaying ? (
                <Pause className="w-3 h-3" />
              ) : (
                <Play className="w-3 h-3" />
              )}
            </motion.button>

            <span className="flex items-end gap-[2.5px] h-3.5" aria-hidden="true">
              <motion.span
                animate={heroPlaying ? { height: ['6px', '12px', '5px'] } : { height: '8px' }}
                transition={{ duration: 0.9, repeat: Infinity, ease: 'easeInOut' }}
                className="w-[2px] bg-[#D7191F]"
              />
              <motion.span
                animate={heroPlaying ? { height: ['12px', '5px', '13px'] } : { height: '12px' }}
                transition={{ duration: 1.1, repeat: Infinity, ease: 'easeInOut' }}
                className="w-[2px] bg-white/90"
              />
              <motion.span
                animate={heroPlaying ? { height: ['4px', '11px', '6px'] } : { height: '6px' }}
                transition={{ duration: 0.8, repeat: Infinity, ease: 'easeInOut' }}
                className="w-[2px] bg-[#D7191F]"
              />
              <motion.span
                animate={heroPlaying ? { height: ['10px', '6px', '12px'] } : { height: '10px' }}
                transition={{ duration: 1.0, repeat: Infinity, ease: 'easeInOut' }}
                className="w-[2px] bg-white/90"
              />
            </span>
          </div>
        </div>
      </section>

      {/* 2. Modern About Us & SEO Brand Story Section with Scroll Text Animation */}
      <VanceAboutSection
        lang={lang}
        onSelectCollection={onSelectCollection}
        onOpenStoryModal={() => onOpenModal('materials')}
      />

      {/* 3. Featured Products Grid Right After About & Banner */}
      <section className="bg-[#FFFFFF] pt-6 sm:pt-7 pb-3 border-b border-[#EFEFEF]">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: HERO_EASE }}
          className="px-4 md:px-7 flex items-end justify-between gap-4 mb-3"
        >
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#D7191F]">
              {isAr ? 'التشكيلة البحرينية المميزة' : 'SIGNATURE BAHRAINI LINEUP'}
            </p>
            <h2 className="text-[18px] sm:text-[20px] md:text-[24px] font-semibold tracking-[0.01em] text-[#141010]">
              {isAr ? 'المنتجات المميزة' : 'Featured Products'}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => {
              const matched = SECTION_CATEGORY_TABS.find((t) => t.key === featuredTab);
              onSelectCollection(matched ? matched.collectionCat : 'All');
            }}
            className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#141010] underline decoration-[#D7191F] decoration-2 underline-offset-4 hover:text-[#D7191F] transition-colors cursor-pointer shrink-0"
          >
            {isAr ? 'عرض الكل' : 'VIEW ALL'}
          </button>
        </motion.div>

        {/* Four Modern Individual Category Tab Buttons with Icons Directly Below Featured Products Heading */}
        <div
          role="tablist"
          aria-label="Featured product categories"
          className="px-4 md:px-7 pb-4 mb-4 sm:mb-5 border-b border-[#F3F1F1] flex flex-wrap items-center gap-2 sm:gap-2.5"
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
                transition={{ type: 'spring', stiffness: 450, damping: 28 }}
                onClick={() => setFeaturedTab(isActive ? null : tab.key)}
                className={`group inline-flex items-center gap-2 sm:gap-2.5 pl-1.5 pr-3.5 sm:pl-2 sm:pr-4 py-1.5 rounded-lg border text-[12px] sm:text-[13px] tracking-[0.01em] transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-[#141010] text-white border-[#141010] font-semibold shadow-[0_6px_16px_-4px_rgba(20,16,16,0.28)]'
                    : 'bg-[#FAF9F9] text-[#141010] border-[#E7E3E3] hover:bg-white hover:border-[#141010]/30 hover:shadow-[0_4px_12px_-2px_rgba(20,16,16,0.08)] font-medium'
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

        <AnimatePresence mode="wait">
          <motion.div
            key={featuredTab || 'default-featured'}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.28, ease: HERO_EASE }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-1.5 sm:gap-1 bg-white px-1.5 sm:px-0.5"
          >
            {featuredProducts.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.36, delay: idx * 0.05, ease: HERO_EASE }}
              >
                <VanceProductCard
                  product={item}
                  currency={currency}
                  lang={lang}
                  isSaved={savedIds.includes(item.id)}
                  onToggleSave={onToggleSave}
                  onSelectProduct={onSelectProduct}
                  onAddToCart={onAddToCart}
                  onExpressCheckout={onExpressCheckout}
                />
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </section>

      {/* 4. Original 50/50 Editorial Split Row 1: HOT SAUCES (15 Items) / ACHAR */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-1 md:gap-0">
        <motion.button
          type="button"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, ease: HERO_EASE }}
          onClick={() => onSelectCollection('Loungers & Daybeds')}
          className="relative aspect-[4/4.2] md:aspect-[4/5] w-full overflow-hidden bg-[#FFF8F2] group text-left cursor-pointer"
        >
          <img
            src={VANCE_EDITORIAL_VISUALS.edShopHotSauces}
            alt="Dr. Chilli Hot Sauces — Mild Sauce Courtyard Display (15 Items)"
            className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#141010]/75 to-transparent transition-opacity duration-300" />
          <span className="absolute bottom-5 start-5 md:bottom-7 md:start-7 text-white text-[11px] font-semibold uppercase tracking-[0.08em] underline decoration-[#D7191F] decoration-2 underline-offset-4 inline-flex items-center gap-1.5 group-hover:translate-x-1 transition-transform duration-300">
            {isAr ? 'الصلصات الحارة · ١٥ منتج' : 'HOT SAUCES · 15 ITEMS'}
            <ArrowUpRight className="w-3.5 h-3.5 opacity-80 group-hover:opacity-100" />
          </span>
        </motion.button>

        <motion.button
          type="button"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, delay: 0.1, ease: HERO_EASE }}
          onClick={() => onSelectCollection('Outdoor lounge chairs')}
          className="relative aspect-[4/4.2] md:aspect-[4/5] w-full overflow-hidden bg-[#FFFFFF] group text-left cursor-pointer"
        >
          <img
            src={VANCE_EDITORIAL_VISUALS.edShopAchar}
            alt="Dr. Chilli Achar — Spicy Chili Olive Jar Duo"
            className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#141010]/70 to-transparent" />
          <span className="absolute bottom-5 start-5 md:bottom-7 md:start-7 text-white text-[11px] font-semibold uppercase tracking-[0.08em] underline decoration-[#D7191F] decoration-2 underline-offset-4 inline-flex items-center gap-1.5 group-hover:translate-x-1 transition-transform duration-300">
            {isAr ? 'تسوّق الأجار والمخللات' : 'SHOP ACHAR'}
            <ArrowUpRight className="w-3.5 h-3.5 opacity-80 group-hover:opacity-100" />
          </span>
        </motion.button>
      </section>

      {/* 5. 50/50 Editorial Split Row 2: MABOOCH / SPICES (Directly below Hot Sauces & Shop Achar) */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-1 md:gap-0 pt-1 md:pt-0">
        <motion.button
          type="button"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, ease: HERO_EASE }}
          onClick={() => onSelectCollection('Ottomans & footstools')}
          className="relative aspect-[4/4.2] md:aspect-[4/5] w-full overflow-hidden bg-[#F7F6F5] group text-left cursor-pointer"
        >
          <img
            src={VANCE_EDITORIAL_VISUALS.edShopMabooch}
            alt="Dr. Chilli Mabooch — Wanasah, Ala Kyfik & Maabooch Shagra Trio"
            className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#141010]/75 to-transparent" />
          <span className="absolute bottom-5 start-5 md:bottom-7 md:start-7 text-white text-[11px] font-semibold uppercase tracking-[0.08em] underline decoration-[#D7191F] decoration-2 underline-offset-4 inline-flex items-center gap-1.5 group-hover:translate-x-1 transition-transform duration-300">
            {isAr ? 'تسوّق المعبوج' : 'SHOP MABOOCH'}
            <ArrowUpRight className="w-3.5 h-3.5 opacity-80 group-hover:opacity-100" />
          </span>
        </motion.button>

        <motion.button
          type="button"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, delay: 0.1, ease: HERO_EASE }}
          onClick={() => onSelectCollection('Side Tables')}
          className="relative aspect-[4/4.2] md:aspect-[4/5] w-full overflow-hidden bg-[#FFFFFF] group text-left cursor-pointer"
        >
          <img
            src={VANCE_EDITORIAL_VISUALS.edShopSpices}
            alt="Dr. Chilli Spices — Artisanal Chilli, Garlic & Spice Kitchen Display"
            className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#141010]/70 to-transparent" />
          <span className="absolute bottom-5 start-5 md:bottom-7 md:start-7 text-white text-[11px] font-semibold uppercase tracking-[0.08em] underline decoration-[#C9A24B] decoration-2 underline-offset-4 inline-flex items-center gap-1.5 group-hover:translate-x-1 transition-transform duration-300">
            {isAr ? 'تسوّق التوابل والبهارات' : 'SHOP SPICES'}
            <ArrowUpRight className="w-3.5 h-3.5 opacity-80 group-hover:opacity-100" />
          </span>
        </motion.button>
      </section>

      {/* 6. 50/50 Center Split Row: Seasonal Products (Single Product Slider) + Extreme/Madness Collection */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-0 items-stretch pt-1 md:pt-0">
        {/* Left: Centered Seasonal Products Single-Product Slider */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, ease: HERO_EASE }}
          onTouchStart={(e) => {
            seasonalTouchStartX.current = e.touches[0].clientX;
            seasonalTouchStartY.current = e.touches[0].clientY;
          }}
          onTouchEnd={(e) => {
            if (seasonalTouchStartX.current === null || seasonalTouchStartY.current === null) return;
            const dx = e.changedTouches[0].clientX - seasonalTouchStartX.current;
            const dy = e.changedTouches[0].clientY - seasonalTouchStartY.current;
            seasonalTouchStartX.current = null;
            seasonalTouchStartY.current = null;
            if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
              if (dx < 0) goToSeasonalSlide(seasonalIdx + 1, 1);
              else goToSeasonalSlide(seasonalIdx - 1, -1);
            }
          }}
          className="bg-[#F7F7F7] flex flex-col items-center justify-center px-3 sm:px-6 lg:px-10 py-8 sm:py-10 md:py-12 border-b md:border-b-0 border-[#EFEFEF]"
        >
          <div className="text-center space-y-1.5 mb-5 sm:mb-7 max-w-[420px] mx-auto px-3">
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

          <div className="w-full max-w-[440px] mx-auto flex items-center justify-center gap-3 sm:gap-5">
            <motion.button
              type="button"
              aria-label="Previous seasonal product"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.91 }}
              transition={{ type: 'spring', stiffness: 420, damping: 24 }}
              onClick={() => goToSeasonalSlide(seasonalIdx - 1, -1)}
              className="group hidden sm:inline-flex items-center justify-center w-10 h-10 rounded-full bg-white border border-[#E2DEDE] text-[#141010] shadow-xs hover:bg-[#141010] hover:text-white hover:border-[#141010] transition-colors duration-250 cursor-pointer shrink-0"
            >
              <ArrowLeft
                className={`w-4 h-4 stroke-[1.75] transition-transform duration-250 group-hover:-translate-x-0.5 ${
                  isAr ? 'rotate-180 group-hover:translate-x-0.5' : ''
                }`}
              />
            </motion.button>

            <div className="w-full max-w-[290px] sm:max-w-[320px] overflow-hidden">
              <AnimatePresence mode="wait" custom={seasonalDir} initial={false}>
                {activeSeasonalProduct && (
                  <motion.div
                    key={activeSeasonalProduct.id}
                    custom={seasonalDir}
                    initial={{
                      opacity: 0,
                      x: seasonalDir * 44,
                      scale: 0.95,
                      filter: 'blur(3px)',
                    }}
                    animate={{
                      opacity: 1,
                      x: 0,
                      scale: 1,
                      filter: 'blur(0px)',
                    }}
                    exit={{
                      opacity: 0,
                      x: seasonalDir * -40,
                      scale: 0.95,
                      filter: 'blur(2px)',
                    }}
                    transition={{ duration: 0.36, ease: HERO_EASE }}
                  >
                    <VanceProductCard
                      product={activeSeasonalProduct}
                      currency={currency}
                      lang={lang}
                      isSaved={savedIds.includes(activeSeasonalProduct.id)}
                      onToggleSave={onToggleSave}
                      onSelectProduct={onSelectProduct}
                      onAddToCart={onAddToCart}
                      onExpressCheckout={onExpressCheckout}
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <motion.button
              type="button"
              aria-label="Next seasonal product"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.91 }}
              transition={{ type: 'spring', stiffness: 420, damping: 24 }}
              onClick={() => goToSeasonalSlide(seasonalIdx + 1, 1)}
              className="group hidden sm:inline-flex items-center justify-center w-10 h-10 rounded-full bg-white border border-[#E2DEDE] text-[#141010] shadow-xs hover:bg-[#141010] hover:text-white hover:border-[#141010] transition-colors duration-250 cursor-pointer shrink-0"
            >
              <ArrowRight
                className={`w-4 h-4 stroke-[1.75] transition-transform duration-250 group-hover:translate-x-0.5 ${
                  isAr ? 'rotate-180 group-hover:-translate-x-0.5' : ''
                }`}
              />
            </motion.button>
          </div>

          <div
            className="flex items-center justify-center gap-3.5 sm:gap-3 mt-5 sm:mt-6"
            role="tablist"
            aria-label="Seasonal product slides"
          >
            <motion.button
              type="button"
              aria-label="Previous seasonal product"
              whileTap={{ scale: 0.9 }}
              onClick={() => goToSeasonalSlide(seasonalIdx - 1, -1)}
              className="sm:hidden inline-flex items-center justify-center w-8 h-8 rounded-full bg-white border border-[#E2DEDE] text-[#141010] shadow-xs active:bg-[#141010] active:text-white cursor-pointer"
            >
              <ArrowLeft className={`w-3.5 h-3.5 stroke-[1.75] ${isAr ? 'rotate-180' : ''}`} />
            </motion.button>

            <div className="flex items-center gap-2">
              {seasonalProducts.map((p, idx) => {
                const active = idx === seasonalIdx;
                return (
                  <button
                    key={p.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-label={p.name}
                    onClick={() => goToSeasonalSlide(idx)}
                    className="relative py-2 px-0.5 cursor-pointer"
                  >
                    <span className="block w-5 sm:w-6 h-[2.5px] rounded-full bg-[#D8D4D4] overflow-hidden" />
                    {active && (
                      <motion.span
                        layoutId="seasonal-active-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-x-0.5 top-2 h-[2.5px] rounded-full bg-[#D7191F]"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <span className="hidden sm:inline-block text-[11px] font-medium tabular-nums tracking-[0.12em] text-[#7A7171]">
              {String(seasonalIdx + 1).padStart(2, '0')}/{String(seasonalProducts.length).padStart(2, '0')}
            </span>

            <motion.button
              type="button"
              aria-label="Next seasonal product"
              whileTap={{ scale: 0.9 }}
              onClick={() => goToSeasonalSlide(seasonalIdx + 1, 1)}
              className="sm:hidden inline-flex items-center justify-center w-8 h-8 rounded-full bg-white border border-[#E2DEDE] text-[#141010] shadow-xs active:bg-[#141010] active:text-white cursor-pointer"
            >
              <ArrowRight className={`w-3.5 h-3.5 stroke-[1.75] ${isAr ? 'rotate-180' : ''}`} />
            </motion.button>
          </div>
        </motion.div>

        {/* Right: Extreme & Madness Collection Full-Bleed */}
        <motion.button
          type="button"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, delay: 0.1, ease: HERO_EASE }}
          onClick={() => onSelectCollection('Bean bags')}
          className="relative aspect-[4/4.2] md:aspect-auto md:min-h-[520px] md:h-full w-full overflow-hidden bg-[#141010] group text-left cursor-pointer"
        >
          <img
            src={VANCE_EDITORIAL_VISUALS.edExtremeLava}
            alt="Dr. Chilli Extreme & Madness Collection"
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#141010]/80 to-transparent" />
          <span className="absolute bottom-5 start-5 md:bottom-7 md:start-7 text-white text-[11px] font-semibold uppercase tracking-[0.08em] underline decoration-[#FF5A1F] decoration-2 underline-offset-4 inline-flex items-center gap-1.5 group-hover:translate-x-1 transition-transform duration-300">
            {isAr ? 'مجموعة الحرارة القصوى والجنون' : 'MEET THE EXTREME & MADNESS COLLECTION'}
            <ArrowUpRight className="w-3.5 h-3.5 opacity-80 group-hover:opacity-100" />
          </span>
        </motion.button>
      </section>

      {/* 6B. Best Sellers 4-Column Slider (Same Design as Featured Products) Before Instagram */}
      <section
        className="bg-[#FFFFFF] pt-7 sm:pt-9 pb-6 sm:pb-8 border-t border-[#EFEFEF]"
        onTouchStart={(e) => {
          bestTouchStartX.current = e.touches[0].clientX;
          bestTouchStartY.current = e.touches[0].clientY;
        }}
        onTouchEnd={(e) => {
          if (bestTouchStartX.current === null || bestTouchStartY.current === null) return;
          const dx = e.changedTouches[0].clientX - bestTouchStartX.current;
          const dy = e.changedTouches[0].clientY - bestTouchStartY.current;
          bestTouchStartX.current = null;
          bestTouchStartY.current = null;
          if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
            if (dx < 0) goToBestSlide(bestIdx + 1, 1);
            else goToBestSlide(bestIdx - 1, -1);
          }
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: HERO_EASE }}
          className="px-4 md:px-7 flex items-end justify-between gap-4 mb-3"
        >
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#D7191F]">
              {isAr ? 'الأكثر طلباً في البحرين' : 'MOST ORDERED IN BAHRAIN'}
            </p>
            <h2 className="text-[18px] sm:text-[20px] md:text-[24px] font-semibold tracking-[0.01em] text-[#141010]">
              {isAr ? 'الأكثر مبيعاً' : 'Best Sellers'}
            </h2>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3.5 shrink-0">
            <div className="flex items-center gap-1.5">
              <motion.button
                type="button"
                aria-label="Previous best sellers"
                whileHover={{ scale: 1.07 }}
                whileTap={{ scale: 0.91 }}
                transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                onClick={() => goToBestSlide(bestIdx - 1, -1)}
                className="group inline-flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white border border-[#E2DEDE] text-[#141010] shadow-xs hover:bg-[#141010] hover:text-white hover:border-[#141010] transition-colors duration-250 cursor-pointer"
              >
                <ArrowLeft
                  className={`w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[1.75] transition-transform duration-250 group-hover:-translate-x-0.5 ${
                    isAr ? 'rotate-180 group-hover:translate-x-0.5' : ''
                  }`}
                />
              </motion.button>

              <span className="hidden sm:inline-block text-[11px] font-medium tabular-nums tracking-[0.12em] text-[#7A7171] px-1">
                {String(bestIdx + 1).padStart(2, '0')}/{String(bestSellerSlides.length).padStart(2, '0')}
              </span>

              <motion.button
                type="button"
                aria-label="Next best sellers"
                whileHover={{ scale: 1.07 }}
                whileTap={{ scale: 0.91 }}
                transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                onClick={() => goToBestSlide(bestIdx + 1, 1)}
                className="group inline-flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white border border-[#E2DEDE] text-[#141010] shadow-xs hover:bg-[#141010] hover:text-white hover:border-[#141010] transition-colors duration-250 cursor-pointer"
              >
                <ArrowRight
                  className={`w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[1.75] transition-transform duration-250 group-hover:translate-x-0.5 ${
                    isAr ? 'rotate-180 group-hover:-translate-x-0.5' : ''
                  }`}
                />
              </motion.button>
            </div>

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
        </motion.div>

        {/* Four Modern Individual Category Tab Buttons with Icons Directly Below Best Sellers Heading */}
        <div
          role="tablist"
          aria-label="Best seller categories"
          className="px-4 md:px-7 pb-4 mb-4 sm:mb-5 border-b border-[#F3F1F1] flex flex-wrap items-center gap-2 sm:gap-2.5"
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
                transition={{ type: 'spring', stiffness: 450, damping: 28 }}
                onClick={() => {
                  setBestTab(isActive ? null : tab.key);
                  setBestIdx(0);
                  setBestDir(1);
                }}
                className={`group inline-flex items-center gap-2 sm:gap-2.5 pl-1.5 pr-3.5 sm:pl-2 sm:pr-4 py-1.5 rounded-lg border text-[12px] sm:text-[13px] tracking-[0.01em] transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-[#141010] text-white border-[#141010] font-semibold shadow-[0_6px_16px_-4px_rgba(20,16,16,0.28)]'
                    : 'bg-[#FAF9F9] text-[#141010] border-[#E7E3E3] hover:bg-white hover:border-[#141010]/30 hover:shadow-[0_4px_12px_-2px_rgba(20,16,16,0.08)] font-medium'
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

        <div className="overflow-hidden">
          <AnimatePresence mode="wait" custom={bestDir} initial={false}>
            <motion.div
              key={`${bestTab || 'all-best'}-${bestIdx}`}
              custom={bestDir}
              initial="enter"
              animate="center"
              exit="exit"
              className="grid grid-cols-2 lg:grid-cols-4 gap-1.5 sm:gap-1 bg-white px-1.5 sm:px-0.5"
            >
              {activeBestSlide.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{
                    opacity: 0,
                    x: bestDir * 36,
                    scale: 0.97,
                    filter: 'blur(3px)',
                  }}
                  animate={{
                    opacity: 1,
                    x: 0,
                    scale: 1,
                    filter: 'blur(0px)',
                  }}
                  exit={{
                    opacity: 0,
                    x: bestDir * -32,
                    scale: 0.97,
                    filter: 'blur(2px)',
                  }}
                  transition={{
                    duration: 0.36,
                    delay: idx * 0.05,
                    ease: HERO_EASE,
                  }}
                >
                  <VanceProductCard
                    product={item}
                    currency={currency}
                    lang={lang}
                    isSaved={savedIds.includes(item.id)}
                    onToggleSave={onToggleSave}
                    onSelectProduct={onSelectProduct}
                    onAddToCart={onAddToCart}
                    onExpressCheckout={onExpressCheckout}
                  />
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {bestSellerSlides.length > 1 && (
          <div
            className="flex items-center justify-center gap-2 mt-4 sm:mt-5"
            role="tablist"
            aria-label="Best sellers slides"
          >
            {bestSellerSlides.map((_, idx) => {
              const active = idx === bestIdx;
              return (
                <button
                  key={idx}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`Best sellers slide ${idx + 1}`}
                  onClick={() => goToBestSlide(idx)}
                  className="relative py-2 px-0.5 cursor-pointer"
                >
                  <span className="block w-6 sm:w-8 h-[2.5px] rounded-full bg-[#D8D4D4] overflow-hidden" />
                  {active && (
                    <motion.span
                      layoutId="best-sellers-grid-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-x-0.5 top-2 h-[2.5px] rounded-full bg-[#D7191F]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        )}

      </section>

      {/* 7. Instagram Community Section (@dr.chilli.bh) */}
      <section
        id="dr-chilli-instagram"
        className="bg-[#FFFFFF] border-t border-[#EBEBEB] py-10 md:py-16 px-4 sm:px-6 md:px-9"
      >
        <div className="max-w-[1440px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: HERO_EASE }}
            className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8"
          >
            <div className="space-y-1.5">
              <p className="font-script-chilli text-[20px] md:text-[22px] text-[#D7191F] leading-none">
                {isAr ? 'شاركنا لحظاتك الحارة' : 'Spice Up Your Feed'}
              </p>
              <h2 className="text-[20px] md:text-[26px] font-semibold tracking-[0.01em] text-[#141010] flex items-center gap-2.5">
                <Instagram className="w-5 h-5 text-[#D7191F] stroke-[1.75]" />
                <span>
                  {isAr ? 'على إنستغرام @dr.chilli.bh' : 'AS SEEN ON @DR.CHILLI.BH'}
                </span>
              </h2>
              <p className="text-[12px] text-[#555555]">
                {isAr
                  ? 'اضغط على أي صورة لاكتشاف النكهة وتسوّق المنتج مباشرة.'
                  : 'Tag @dr.chilli.bh in Bahrain — tap any post to shop the featured sauce or jar.'}
              </p>
            </div>

            <a
              href="https://www.instagram.com/dr.chilli.bh/"
              target="_blank"
              rel="noreferrer"
              className="self-start md:self-auto inline-flex items-center gap-2 px-5 py-2.5 bg-[#141010] text-[#FFF8F2] hover:bg-[#D7191F] transition-colors duration-300 text-[11px] font-semibold uppercase tracking-[0.12em]"
            >
              <Instagram className="w-3.5 h-3.5" />
              <span>{isAr ? 'تابع @dr.chilli.bh' : 'FOLLOW @DR.CHILLI.BH'}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 md:gap-2.5">
            {INSTAGRAM_POSTS.map((post, idx) => (
              <motion.button
                key={post.id}
                type="button"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.06, ease: HERO_EASE }}
                onClick={() => handleOpenProductById(post.productId)}
                className="group relative aspect-[4/5] w-full overflow-hidden bg-[#141010] text-left cursor-pointer"
              >
                <img
                  src={post.image}
                  alt={post.captionEn}
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-110"
                />

                <span className="absolute top-2.5 end-2.5 w-6 h-6 rounded-full bg-[#141010]/60 backdrop-blur-xs text-white flex items-center justify-center group-hover:bg-[#D7191F] transition-colors duration-300">
                  <Instagram className="w-3 h-3" />
                </span>

                <div className="absolute inset-0 bg-[#141010]/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-3.5 text-[#FFF8F2]">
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
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Footer */}
      <VanceFooter
        lang={lang}
        onSelectCategory={onSelectCollection}
        onOpenModal={onOpenModal}
      />
    </div>
  );
};
