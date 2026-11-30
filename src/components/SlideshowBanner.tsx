import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { IMAGES, CollectionCategory } from '../data/catalog';

interface SlideshowBannerProps {
  onSelectCategory: (category: CollectionCategory) => void;
  onQuickViewProduct: (productId: string) => void;
}

const SLIDES = [
  {
    id: 'drchilli-sauces',
    kicker: 'BAHRAIN HOT SAUCES',
    titleLine1: 'Small-batch',
    titleLine2: 'signatures',
    description:
      'Hand-bottled infusions led by Bahraini Lumi, Isbar Bahrini, Toot Baharain, and fiery Red Habanero.',
    cta: 'EXPLORE HOT SAUCES',
    image: IMAGES.slideshowDaybed,
    productId: 'dc-lumi',
    category: 'Loungers & Daybeds' as CollectionCategory,
  },
  {
    id: 'drchilli-collection-banner',
    kicker: 'THE HOTTEST SAUCE',
    titleLine1: 'Bottles &',
    titleLine2: 'red-lid jars',
    description:
      'From golden Mild table bottles to artisan Wanaseh Chili Olives and crushed Maabooch relishes.',
    cta: 'SHOP ALL PRESCRIPTIONS',
    image: IMAGES.heroCollectionBanner,
    productId: 'dc-prescription-trio',
    category: 'All' as CollectionCategory,
  },
  {
    id: 'drchilli-olives',
    kicker: 'WANASEH · CHILI OLIVES',
    titleLine1: 'Briny, bold',
    titleLine2: 'chili olives',
    description:
      'Hand-packed with fresh red chillies, thyme, and garlic under our iconic Dr. Chilli red lid.',
    cta: 'SHOP CHILI OLIVES',
    image: IMAGES.productSolaceChair,
    productId: 'dc-wanaseh',
    category: 'Outdoor lounge chairs' as CollectionCategory,
  },
  {
    id: 'drchilli-extreme',
    kicker: 'HIGH-VOLTAGE HEAT',
    titleLine1: 'Meet the',
    titleLine2: 'Extreme tier',
    description:
      'Ghost, Cobra, Volcano, and Maabooch Shagra—calibrated for fearless spice lovers across Bahrain.',
    cta: 'EXPLORE EXTREME HEAT',
    image: IMAGES.productKyotoBeanbag,
    productId: 'dc-red-habanero',
    category: 'Bean bags' as CollectionCategory,
  },
];

const SLIDE_DURATION_MS = 5500;
const EASE = [0.22, 1, 0.36, 1] as const;

export const SlideshowBanner: React.FC<SlideshowBannerProps> = ({
  onSelectCategory,
}) => {
  const [slideIndex, setSlideIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const current = SLIDES[slideIndex];

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % SLIDES.length);
    }, SLIDE_DURATION_MS);
    return () => clearInterval(timer);
  }, [isPaused]);

  const handleNext = () => setSlideIndex((prev) => (prev + 1) % SLIDES.length);
  const handlePrev = () =>
    setSlideIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);

  return (
    <section
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative w-full h-[78dvh] min-h-[540px] max-h-[840px] overflow-hidden bg-[#262525]"
    >
      {/* Smooth Crossfade + Gentle Scale Backdrop */}
      <AnimatePresence mode="sync">
        <motion.img
          key={current.id}
          src={current.image}
          alt={`${current.titleLine1} ${current.titleLine2}`}
          referrerPolicy="no-referrer"
          initial={{ opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{
            opacity: { duration: 1.05, ease: 'easeInOut' },
            scale: { duration: 6.2, ease: 'easeOut' },
          }}
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
      </AnimatePresence>

      {/* Directional Vignette for Text Legibility */}
      <div
        className="absolute inset-0 bg-gradient-to-l from-black/55 via-black/20 to-transparent pointer-events-none"
        aria-hidden="true"
      />

      {/* Right-Aligned Editorial Copy matching attached screenshot */}
      <div className="relative z-10 max-w-[1440px] mx-auto h-full px-5 md:px-8 flex items-center justify-end">
        <div className="w-full md:w-[44%] text-[#FBF7EF] pr-4 md:pr-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.6, ease: EASE }}
            >
              <p className="text-[10px] uppercase tracking-[0.08em] font-medium text-[#FBF7EF]/90">
                {current.kicker}
              </p>
              <h2 className="mt-3 text-[40px] sm:text-[48px] md:text-[56px] font-normal tracking-[-0.025em] leading-[0.98]">
                {current.titleLine1}
                <br />
                {current.titleLine2}
              </h2>
              <p className="mt-4 text-[13px] md:text-[14px] leading-[1.55] text-[#FBF7EF]/90 max-w-sm">
                {current.description}
              </p>
              <div className="mt-6 flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => onSelectCategory(current.category)}
                  className="px-6 py-2 rounded-full border border-[#FBF7EF]/80 text-[#FBF7EF] text-[10px] uppercase tracking-[0.08em] font-medium hover:bg-[#FBF7EF] hover:text-[#000000] transition-colors whitespace-nowrap cursor-pointer"
                >
                  {current.cta}
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Bottom Controls: Slide Dots Progress + Discrete Prev/Next Arrows */}
      <div className="absolute bottom-6 left-5 md:left-8 right-5 md:right-8 z-10 flex items-center justify-between text-[#FBF7EF]">
        <div className="flex items-center gap-2">
          {SLIDES.map((s, idx) => {
            const active = idx === slideIndex;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setSlideIndex(idx)}
                aria-label={`Go to slide ${idx + 1}: ${s.titleLine1}`}
                className="py-2 cursor-pointer group"
              >
                <span
                  className={`block h-[2px] transition-all duration-500 ${
                    active
                      ? 'w-9 bg-[#FBF7EF]'
                      : 'w-4 bg-[#FBF7EF]/40 group-hover:bg-[#FBF7EF]/75'
                  }`}
                />
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous slide"
            className="w-8 h-8 rounded-full border border-[#FBF7EF]/50 flex items-center justify-center hover:bg-[#FBF7EF] hover:text-[#000000] transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next slide"
            className="w-8 h-8 rounded-full border border-[#FBF7EF]/50 flex items-center justify-center hover:bg-[#FBF7EF] hover:text-[#000000] transition-colors cursor-pointer"
          >
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
};
