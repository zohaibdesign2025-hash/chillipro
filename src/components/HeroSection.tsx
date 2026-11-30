import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { IMAGES } from '../data/catalog';

interface HeroSectionProps {
  onShopRange: () => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;
const SLIDE_DURATION_MS = 6000;

const HERO_SLIDES = [
  {
    id: 'kora-hero-signature',
    image: IMAGES.heroTerrace,
    alt: 'Dr. Chilli — Spice Up Your Life Bahraini Hot Sauce Collection',
    kicker: 'BAHRAIN SMALL-BATCH CRAFT',
    titleLine1: 'Spice Up',
    titleLine2: 'Your Life.',
    subtitle: 'Handcrafted hot sauces, chili olives, and fiery Maabooch brewed for real flavor.',
    cta: 'SHOP THE COLLECTION',
  },
  {
    id: 'kora-hero-collection',
    image: IMAGES.heroCollectionBanner,
    alt: 'Dr. Chilli — The Hottest Sauce Premium Sauce & Red-Lid Jar Collection',
    kicker: 'SAUCES · OLIVES · PASTES',
    titleLine1: 'The Hottest',
    titleLine2: 'Sauce Trio.',
    subtitle: 'From golden Mild infusions to signature red-lid jars crafted in Bahrain.',
    cta: 'EXPLORE ALL PRESCRIPTIONS',
  },
];

export const HeroSection: React.FC<HeroSectionProps> = ({ onShopRange }) => {
  const [slideIdx, setSlideIdx] = useState(0);
  const [dir, setDir] = useState(1);
  const [playing, setPlaying] = useState(true);
  const [hovered, setHovered] = useState(false);

  const goToSlide = useCallback(
    (nextIndex: number, nextDir?: number) => {
      const normalized = (nextIndex + HERO_SLIDES.length) % HERO_SLIDES.length;
      setDir(nextDir ?? (normalized >= slideIdx ? 1 : -1));
      setSlideIdx(normalized);
    },
    [slideIdx]
  );

  useEffect(() => {
    if (!playing || hovered) return;
    const timer = window.setInterval(() => {
      setDir(1);
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [playing, hovered]);

  const current = HERO_SLIDES[slideIdx];

  return (
    <section
      id="hero"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative w-full aspect-[16/10] sm:aspect-[16/9] max-h-[780px] overflow-hidden bg-[#FAF2E4]"
    >
      <AnimatePresence initial={false} custom={dir} mode="sync">
        <motion.div
          key={current.id}
          custom={dir}
          initial={{ opacity: 0, x: dir > 0 ? 52 : -52, scale: 1.045 }}
          animate={{ opacity: 1, x: 0, scale: playing && !hovered ? 1.018 : 1 }}
          exit={{ opacity: 0, x: dir > 0 ? -52 : 52, scale: 0.99 }}
          transition={{
            opacity: { duration: 0.75, ease: EASE },
            x: { duration: 0.85, ease: EASE },
            scale: { duration: 6.2, ease: 'easeOut' },
          }}
          className="absolute inset-0 w-full h-full"
        >
          <img
            src={current.image}
            alt={current.alt}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center select-none"
          />
        </motion.div>
      </AnimatePresence>

      {/* Warm vignette scrim for crisp editorial legibility */}
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#141010]/75 via-[#141010]/20 to-transparent pointer-events-none z-10"
        aria-hidden="true"
      />

      {/* Left / Right Hero Arrows */}
      <button
        type="button"
        aria-label="Previous hero slide"
        onClick={() => goToSlide(slideIdx - 1, -1)}
        className="hidden sm:flex items-center justify-center w-10 h-10 rounded-full bg-[#FBF7EF]/90 hover:bg-[#D7191F] text-[#141010] hover:text-white transition-all duration-300 absolute left-5 top-1/2 -translate-y-1/2 z-20 shadow-sm cursor-pointer"
      >
        <ChevronLeft className="w-4 h-4" />
      </button>

      <button
        type="button"
        aria-label="Next hero slide"
        onClick={() => goToSlide(slideIdx + 1, 1)}
        className="hidden sm:flex items-center justify-center w-10 h-10 rounded-full bg-[#FBF7EF]/90 hover:bg-[#D7191F] text-[#141010] hover:text-white transition-all duration-300 absolute right-5 top-1/2 -translate-y-1/2 z-20 shadow-sm cursor-pointer"
      >
        <ChevronRight className="w-4 h-4" />
      </button>

      {/* Bottom Editorial Copy & Progress Controls */}
      <div className="relative z-20 max-w-[1440px] mx-auto h-full px-5 md:px-10 flex flex-col justify-end pb-6 md:pb-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${current.id}-copy`}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.5, ease: EASE }}
              className="max-w-md text-[#FFF8F2]"
            >
              <p className="text-[10px] uppercase tracking-[0.14em] font-semibold text-[#C9A24B] mb-2">
                {current.kicker}
              </p>
              <h1 className="text-[32px] sm:text-[44px] md:text-[52px] font-normal tracking-[-0.025em] leading-[0.98]">
                {current.titleLine1}{' '}
                <span className="italic font-serif-editorial text-[#FFD6D8]">
                  {current.titleLine2}
                </span>
              </h1>
              <p className="mt-2.5 text-[12px] md:text-[13px] text-[#FFF8F2]/90 leading-[1.5] max-w-[320px]">
                {current.subtitle}
              </p>
              <div className="mt-4">
                <button
                  type="button"
                  onClick={onShopRange}
                  className="px-6 py-2.5 rounded-full bg-[#D7191F] border border-[#D7191F] text-[#FFF8F2] text-[10px] uppercase tracking-[0.09em] font-semibold hover:bg-[#9E0F14] transition-colors duration-200 whitespace-nowrap cursor-pointer"
                >
                  {current.cta}
                </button>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Animated Slide Progress & Play/Pause */}
          <div className="flex items-center gap-3 text-white">
            <div className="flex items-center gap-2">
              {HERO_SLIDES.map((s, idx) => {
                const active = idx === slideIdx;
                return (
                  <button
                    key={s.id}
                    type="button"
                    aria-label={`Slide ${idx + 1}`}
                    onClick={() => goToSlide(idx)}
                    className="py-2 cursor-pointer"
                  >
                    <span className="block relative w-11 md:w-14 h-[3px] bg-white/30 overflow-hidden rounded-full">
                      {active && (
                        <motion.span
                          key={`${s.id}-${playing ? 'play' : 'pause'}`}
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: playing && !hovered ? 1 : 0.45 }}
                          transition={{
                            duration: playing && !hovered ? SLIDE_DURATION_MS / 1000 : 0.3,
                            ease: 'linear',
                          }}
                          style={{ transformOrigin: '0% 50%' }}
                          className="absolute inset-0 bg-[#D7191F]"
                        />
                      )}
                    </span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              aria-label={playing ? 'Pause slider' : 'Play slider'}
              className="w-8 h-8 rounded-full border border-white/40 bg-black/25 hover:bg-[#D7191F] hover:border-[#D7191F] flex items-center justify-center transition-colors cursor-pointer"
            >
              {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
