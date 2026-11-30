import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { CollectionCategory } from '../../data/catalog';
import { AC_PRESS_LOGOS } from '../../data/absoluteCollagenCatalog';
import { AC_EDITORIAL_VISUALS, AC_PACKSHOTS } from '../../data/acVisuals';

interface AcHeroSectionProps {
  onShopOffers: () => void;
  onShopBestseller: () => void;
  onSelectCategory: (cat: CollectionCategory) => void;
}

const HERO_SLIDES = [
  {
    badge: 'CYBER WEEKEND',
    line1: 'UP TO',
    line2: '50% OFF',
    line3: '+ FREE GIFTS',
    subtitle: "The science is serious. The collagen price isn't. Offer ends soon.",
    cta1: 'BLACK FRIDAY OFFERS',
    cta2: 'SHOP OUR BESTSELLER',
    leftPhoto: AC_EDITORIAL_VISUALS.heroSachetAngle,
    mainPhoto: AC_EDITORIAL_VISUALS.heroCollage,
  },
  {
    badge: 'LIMITED TIME OFFER',
    line1: 'SAVE 25%',
    line2: 'EVERY MONTH',
    line3: '+ FREE SKINCARE',
    subtitle: 'Join 100,000+ subscribers for our lowest price per daily 8000mg sachet.',
    cta1: 'SUBSCRIBE & SAVE',
    cta2: 'EXPLORE LIQUID COLLAGEN',
    leftPhoto: AC_EDITORIAL_VISUALS.sachetLifestyle,
    mainPhoto: AC_EDITORIAL_VISUALS.emmaAmbassador,
  },
];

export const AcHeroSection: React.FC<AcHeroSectionProps> = ({
  onShopOffers,
  onShopBestseller,
  onSelectCategory,
}) => {
  const [slideIdx, setSlideIdx] = useState(0);
  const slide = HERO_SLIDES[slideIdx];

  return (
    <section className="w-full">
      {/* Split 50/50 Cyber Weekend Hero Carousel matching screenshot */}
      <div className="relative grid grid-cols-1 lg:grid-cols-2 min-h-[430px] md:min-h-[500px] overflow-hidden bg-[#000000]">
        {/* Left Photographic Collage Panel matching screenshot */}
        <div className="relative min-h-[340px] lg:min-h-[500px] overflow-hidden bg-[#EFECE6]">
          {/* Main Background Portrait Photo (right 68% of hero left panel) */}
          <div className="absolute inset-y-0 right-0 w-[68%] sm:w-[66%] overflow-hidden">
            <img
              src={slide.mainPhoto}
              alt="Radiant skin with daily liquid collagen sachet"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center"
            />
          </div>

          {/* Left Tilted Polaroid Sachet Photo matching screenshot */}
          <div className="absolute left-0 sm:-left-2 top-0 bottom-0 w-[42%] sm:w-[44%] flex items-center justify-start p-3 sm:p-4 z-10 pointer-events-none">
            <div className="w-full h-[86%] bg-white p-2 sm:p-2.5 shadow-2xl -rotate-[3deg] overflow-hidden border border-black/5">
              <img
                src={slide.leftPhoto}
                alt="Absolute Collagen daily yellow sachet"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Center-Bottom Tilted White "Free gift with purchase" Inset Card matching screenshot */}
          <div className="absolute bottom-2 left-[40%] sm:left-[38%] z-20 w-[170px] sm:w-[200px] bg-white p-2.5 sm:p-3 shadow-2xl border border-black/10 -rotate-1">
            <p className="font-serif-editorial italic text-[15px] sm:text-[17px] leading-[1.05] text-[#111111] mb-1">
              Free gift
              <span className="block not-italic text-[11px] font-sans text-[#333333]">
                with purchase
              </span>
            </p>
            <img
              src={AC_PACKSHOTS.serumDuo}
              alt="Free Deep Lift Day Serum and Eye Cream gift"
              className="w-full h-20 sm:h-24 object-contain"
            />
          </div>
        </div>

        {/* Right Solid Black Typographic Offer Panel */}
        <div className="bg-[#000000] text-white flex flex-col items-center justify-center text-center px-6 py-12 md:py-16 relative">
          <span className="inline-block bg-[#F7E500] text-[#000000] text-[10px] font-extrabold uppercase tracking-[0.08em] px-4 py-1 mb-4">
            {slide.badge}
          </span>

          <h1 className="font-hero-display uppercase tracking-[-0.02em] leading-[0.94] space-y-0.5">
            <span className="block text-[38px] sm:text-[48px] md:text-[56px] font-extrabold text-[#F7E500]">
              {slide.line1}
            </span>
            <span className="block text-[42px] sm:text-[54px] md:text-[62px] font-extrabold text-white">
              {slide.line2}
            </span>
            <span className="block text-[38px] sm:text-[48px] md:text-[56px] font-extrabold text-[#F7E500]">
              {slide.line3}
            </span>
          </h1>

          <p className="mt-4 text-[12px] sm:text-[13px] text-white/90 max-w-xs leading-relaxed">
            {slide.subtitle}
          </p>

          <div className="mt-6 flex flex-col gap-2.5 w-full max-w-[230px]">
            <button
              type="button"
              onClick={onShopOffers}
              className="w-full bg-white text-[#000000] hover:bg-[#F7E500] text-[10px] font-bold uppercase tracking-[0.08em] py-3 px-5 transition-colors cursor-pointer"
            >
              {slide.cta1}
            </button>
            <button
              type="button"
              onClick={onShopBestseller}
              className="w-full bg-white text-[#000000] hover:bg-[#F7E500] text-[10px] font-bold uppercase tracking-[0.08em] py-3 px-5 transition-colors cursor-pointer"
            >
              {slide.cta2}
            </button>
          </div>
        </div>

        {/* Left/Right Carousel Buttons matching screenshot */}
        <button
          type="button"
          aria-label="Previous slide"
          onClick={() =>
            setSlideIdx((p) => (p - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
          }
          className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 bg-white/90 hover:bg-white text-[#000000] flex items-center justify-center shadow-md cursor-pointer z-20"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <button
          type="button"
          aria-label="Next slide"
          onClick={() => setSlideIdx((p) => (p + 1) % HERO_SLIDES.length)}
          className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 bg-white/90 hover:bg-white text-[#000000] flex items-center justify-center shadow-md cursor-pointer z-20"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Bright Yellow Press Strip (#F7E500) matching screenshot */}
      <div className="bg-[#F7E500] text-[#000000] py-4 px-5 md:px-10">
        <div className="max-w-[1440px] mx-auto flex items-center justify-between gap-6 overflow-x-auto no-scrollbar">
          {AC_PRESS_LOGOS.map((logo) => (
            <button
              key={logo.name}
              type="button"
              onClick={() => onSelectCategory('All')}
              className={`shrink-0 hover:opacity-70 transition-opacity cursor-pointer ${logo.style}`}
            >
              {logo.name}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
