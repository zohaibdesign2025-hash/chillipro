import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Sparkles, Droplets, ShieldCheck, Gift } from 'lucide-react';
import { CollectionCategory } from '../../data/catalog';
import { KALEIDO_QUICK_CATEGORIES } from '../../data/kaleidoCatalog';
import { KALEIDO_VISUALS } from '../../data/kaleidoVisuals';

interface KaleidoHeroSectionProps {
  onSelectCategory: (cat: CollectionCategory) => void;
  onOpenStandard: () => void;
}

const HERO_SLIDES = [
  {
    eyebrow: 'NEW ARRIVALS · SINGAPORE',
    title: 'Everyday Luxury, Designed For Sensitive Skin.',
    subtitle:
      'Hypoallergenic 18K gold triple-plated staples crafted for effortless layering from desk to dinner.',
    ctaPrimary: 'SHOP NEW IN',
    ctaSecondary: 'SHOP BEST SELLERS',
    primaryCat: 'All' as CollectionCategory,
    secondaryCat: 'Bean bags' as CollectionCategory,
    image: KALEIDO_VISUALS.heroEditorial,
  },
  {
    eyebrow: '316L SURGICAL STEEL PVD',
    title: 'Wear It In The Rain, Gym & Shower.',
    subtitle:
      'Explore our waterproof, sweat-proof and tarnish-resistant collection built for tropical living.',
    ctaPrimary: 'SHOP WATERPROOF',
    ctaSecondary: 'OUR STANDARDS',
    primaryCat: 'Ottomans & footstools' as CollectionCategory,
    secondaryCat: 'All' as CollectionCategory,
    image: KALEIDO_VISUALS.heroWaterproof,
  },
];

export const KaleidoHeroSection: React.FC<KaleidoHeroSectionProps> = ({
  onSelectCategory,
  onOpenStandard,
}) => {
  const [slideIdx, setSlideIdx] = useState(0);
  const slide = HERO_SLIDES[slideIdx];

  return (
    <section className="w-full bg-white text-[#1C1B19]">
      {/* Full-Bleed Editorial Hero Campaign Banner */}
      <div className="relative w-full h-[520px] sm:h-[580px] md:h-[640px] overflow-hidden bg-[#ECE6DB]">
        <img
          src={slide.image}
          alt={slide.title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center transition-all duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/20 to-transparent md:bg-gradient-to-r md:from-black/55 md:via-black/25 md:to-transparent" />

        <div className="absolute inset-0 max-w-[1440px] mx-auto px-5 md:px-10 flex items-end md:items-center pb-14 md:pb-0">
          <div className="max-w-lg text-white space-y-4">
            <p className="text-[10px] uppercase tracking-[0.22em] font-medium text-[#EFEAE1]">
              {slide.eyebrow}
            </p>
            <h1 className="font-serif-editorial text-[34px] sm:text-[44px] md:text-[52px] leading-[1.06] font-normal tracking-[-0.01em]">
              {slide.title}
            </h1>
            <p className="text-[13px] sm:text-[14px] leading-[1.6] text-white/90 max-w-md">
              {slide.subtitle}
            </p>

            <div className="pt-2 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onSelectCategory(slide.primaryCat)}
                className="px-7 py-3 bg-white text-[#1C1B19] hover:bg-[#1C1B19] hover:text-white text-[10px] uppercase tracking-[0.14em] font-semibold transition-colors cursor-pointer"
              >
                {slide.ctaPrimary}
              </button>
              <button
                type="button"
                onClick={() =>
                  slide.ctaSecondary === 'OUR STANDARDS'
                    ? onOpenStandard()
                    : onSelectCategory(slide.secondaryCat)
                }
                className="px-7 py-3 border border-white/80 text-white hover:bg-white hover:text-[#1C1B19] text-[10px] uppercase tracking-[0.14em] font-semibold transition-colors cursor-pointer"
              >
                {slide.ctaSecondary}
              </button>
            </div>
          </div>
        </div>

        {/* Left/Right Slider Arrows */}
        <button
          type="button"
          aria-label="Previous hero slide"
          onClick={() =>
            setSlideIdx((p) => (p - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
          }
          className="hidden sm:flex absolute left-4 top-1/2 -translate-y-1/2 w-9 h-9 bg-white/85 hover:bg-white text-[#1C1B19] items-center justify-center shadow-sm cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <button
          type="button"
          aria-label="Next hero slide"
          onClick={() => setSlideIdx((p) => (p + 1) % HERO_SLIDES.length)}
          className="hidden sm:flex absolute right-4 top-1/2 -translate-y-1/2 w-9 h-9 bg-white/85 hover:bg-white text-[#1C1B19] items-center justify-center shadow-sm cursor-pointer"
        >
          <ChevronRight className="w-4 h-4" />
        </button>

        {/* Bottom Progress Dots */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2">
          {HERO_SLIDES.map((s, idx) => (
            <button
              key={s.eyebrow}
              type="button"
              aria-label={`View slide ${idx + 1}`}
              onClick={() => setSlideIdx(idx)}
              className={`h-1.5 transition-all cursor-pointer ${
                slideIdx === idx ? 'w-7 bg-white' : 'w-2 bg-white/50'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Crisp 4-Pillar Trust Strip (#FAF8F5) */}
      <div className="bg-[#FAF8F5] border-b border-[#EAE5DC]">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 py-4 flex md:grid md:grid-cols-4 gap-6 overflow-x-auto no-scrollbar">
          {[
            { icon: ShieldCheck, label: 'Hypoallergenic · Sensitive Skin Safe' },
            { icon: Droplets, label: 'Waterproof & Tarnish-Free PVD Options' },
            { icon: Sparkles, label: 'Genuine 18K Gold & Rhodium Plated' },
            { icon: Gift, label: 'Free Jewellery Box on Orders S$80+' },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="flex items-center gap-2.5 text-[11px] tracking-[0.04em] text-[#2A2825] shrink-0"
              >
                <Icon className="w-4 h-4 text-[#B69156] stroke-[1.6] shrink-0" />
                <span className="whitespace-nowrap">{item.label}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Quick Category Navigation Rail (Mobile Horizontal Scroller + Desktop Strip) */}
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 pt-10 pb-4">
        <div className="flex items-end justify-between mb-5">
          <div>
            <p className="text-[10px] uppercase tracking-[0.16em] text-[#8A8279]">
              EXPLORE BY CATEGORY
            </p>
            <h2 className="font-serif-editorial text-[24px] md:text-[28px] text-[#1C1B19] mt-0.5">
              Curated For Everyday Layering
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onSelectCategory('All')}
            className="text-[10px] uppercase tracking-[0.12em] underline underline-offset-4 text-[#1C1B19] hover:text-[#B69156] cursor-pointer"
          >
            View All
          </button>
        </div>

        <div className="flex md:grid md:grid-cols-8 gap-3.5 overflow-x-auto no-scrollbar snap-x snap-mandatory -mx-5 px-5 md:mx-0 md:px-0 pb-2">
          {KALEIDO_QUICK_CATEGORIES.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => onSelectCategory(item.category)}
              className="w-[28vw] sm:w-[20vw] md:w-auto shrink-0 snap-start group text-center cursor-pointer"
            >
              <div className="relative aspect-square bg-[#F5F3EE] overflow-hidden mb-2 border border-[#EAE5DC]">
                {item.tag && (
                  <span className="absolute top-1.5 left-1.5 z-10 bg-white/95 text-[#1C1B19] text-[8px] uppercase tracking-[0.08em] font-semibold px-1.5 py-0.5">
                    {item.tag}
                  </span>
                )}
                <img
                  src={item.image}
                  alt={item.label}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-[1.06] transition-transform duration-500"
                />
              </div>
              <span className="block text-[11px] font-medium tracking-[0.03em] text-[#1C1B19] group-hover:text-[#B69156] transition-colors">
                {item.label}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
