import React, { useRef } from 'react';
import { ChevronRight, Star } from 'lucide-react';
import { CurrencyConfig, Product, formatPrice } from '../../data/catalog';
import { AC_CLINICAL_STATS } from '../../data/absoluteCollagenCatalog';
import { useCountdown } from './AcHeader';

interface AcProductAndStatsSectionProps {
  products: Product[];
  currency: CurrencyConfig;
  onOpenProduct: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
}

export const AcProductAndStatsSection: React.FC<AcProductAndStatsSectionProps> = ({
  products,
  currency,
  onOpenProduct,
}) => {
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const timer = useCountdown();
  const showcaseProducts = products.slice(0, 6);

  const scrollNext = () => {
    if (scrollerRef.current) {
      scrollerRef.current.scrollBy({ left: 320, behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-white text-[#000000]">
      {/* Award-Winning Supplements Studio Product Showcase matching screenshot */}
      <section className="max-w-[1440px] mx-auto px-5 md:px-10 py-14 md:py-16 relative">
        <div className="flex items-end justify-between mb-6">
          <h2 className="font-serif-editorial font-normal text-[25px] md:text-[30px] tracking-[-0.015em] text-[#111111]">
            Shop our award-winning collagen supplements.
          </h2>
        </div>

        <div className="relative">
          <div
            ref={scrollerRef}
            className="flex md:grid md:grid-flow-col md:auto-cols-[minmax(270px,1fr)] gap-4 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-6"
          >
            {showcaseProducts.map((product) => {
              const starCount = Math.round(product.rating || 5);
              return (
                <article
                  key={product.id}
                  onClick={() => onOpenProduct(product)}
                  className="w-[74vw] sm:w-[46vw] md:w-auto shrink-0 snap-start flex flex-col cursor-pointer group"
                >
                  {/* #F4F4F4 Studio Photo Card matching screenshot */}
                  <div className="relative bg-[#F4F4F4] aspect-[4/4.3] p-4 flex flex-col justify-between overflow-hidden">
                    {/* Top Left Black Gift Box Badge */}
                    <div className="flex items-start justify-between z-10">
                      <span className="bg-[#000000] text-white text-[9px] font-semibold px-2.5 py-1 tracking-[0.02em]">
                        {product.giftBadge || 'Free Gifts Worth £66'}
                      </span>
                    </div>

                    {/* Inline Clinical Dose Callout matching screenshot */}
                    <div className="text-center z-10 pt-2 px-2">
                      <span className="inline-block border border-[#D8D8D8] bg-white/85 px-2.5 py-0.5 text-[8px] font-medium text-[#555555]">
                        {product.dosageTop || 'Clinically proven dose'}
                      </span>
                      <p className="mt-1 text-[10px] font-semibold text-[#111111] leading-tight">
                        {product.dosageMain || '8000mg Collagen + Vitamin C'}
                      </p>
                    </div>

                    {/* Black Circular Discount Sticker */}
                    {product.discountBadge && (
                      <div className="absolute right-3 top-[38%] z-20 w-11 h-11 rounded-full bg-[#000000] text-white flex flex-col items-center justify-center leading-none text-center shadow-md">
                        <span className="text-[7px] uppercase tracking-wider text-white/80">
                          UP TO
                        </span>
                        <span className="text-[11px] font-extrabold text-[#F7E500]">
                          {product.discountBadge}
                        </span>
                        <span className="text-[7px] uppercase">off</span>
                      </div>
                    )}

                    {/* Product Studio Packshot */}
                    <div className="flex-1 flex items-center justify-center my-1 overflow-hidden">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full max-h-[180px] object-contain group-hover:scale-[1.04] transition-transform duration-300"
                      />
                    </div>
                  </div>

                  {/* Product Card Copy & Price */}
                  <div className="pt-3.5 space-y-2">
                    <h3 className="text-[13px] font-semibold text-[#111111] leading-snug group-hover:underline">
                      {product.name}
                    </h3>

                    <div className="flex items-baseline gap-1.5 text-[11px] tabular-nums">
                      <span className="text-[#666666]">From</span>
                      {product.compareAtUsd && (
                        <span className="line-through text-[#888888]">
                          {formatPrice(product.compareAtUsd, currency, true)}
                        </span>
                      )}
                      <span className="font-bold text-[#000000]">
                        {formatPrice(product.priceUsd, currency, true)}
                      </span>
                    </div>

                    {/* + Bullet List matching screenshot */}
                    <ul className="space-y-1 text-[10px] text-[#555555] list-none pl-0 m-0">
                      {product.bullets.slice(0, 3).map((b) => (
                        <li key={b} className="flex items-start gap-1.5">
                          <span className="font-bold text-[#111111]">+</span>
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>

                    {/* 5-Star Rating Count */}
                    <div className="pt-1 flex items-center gap-1.5">
                      <div className="flex items-center gap-0.5 text-[#111111]">
                        {Array.from({ length: starCount }).map((_, idx) => (
                          <Star key={idx} className="w-3 h-3 fill-[#111111]" />
                        ))}
                      </div>
                      <span className="text-[10px] text-[#666666] tabular-nums">
                        ({product.reviewCount || 420})
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Right Scroll Arrow Button matching screenshot */}
          <button
            type="button"
            onClick={scrollNext}
            aria-label="Scroll products right"
            className="hidden md:flex absolute -right-3 top-[34%] w-10 h-10 bg-[#000000] text-white items-center justify-center shadow-lg hover:bg-[#222222] cursor-pointer z-20"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Horizontal Progress Line */}
          <div className="h-[2px] w-full bg-[#E5E5E5] mt-1">
            <div className="h-full w-1/2 bg-[#000000]" />
          </div>
        </div>
      </section>

      {/* Full-Width Black Countdown Strip matching screenshot */}
      <section className="bg-[#000000] text-[#F7E500] py-10 md:py-12 px-5 md:px-10">
        <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <h2 className="font-serif-editorial italic font-normal uppercase text-[28px] sm:text-[34px] md:text-[38px] leading-[1.08] text-center md:text-left max-w-lg">
            DON&apos;T MISS! CYBER WEEKEND OFFER ENDS SOON
          </h2>

          <div className="flex items-center gap-5 sm:gap-7 tabular-nums text-center">
            {[
              { val: timer.days, lbl: 'Days' },
              { val: timer.hrs, lbl: 'Hrs' },
              { val: timer.mins, lbl: 'Mins' },
              { val: timer.secs, lbl: 'Secs' },
            ].map((item) => (
              <div key={item.lbl}>
                <span className="block font-serif-editorial italic font-normal text-[34px] sm:text-[42px] leading-none text-[#F7E500]">
                  {item.val}
                </span>
                <span className="block mt-1 text-[10px] text-white/85 font-medium">
                  {item.lbl}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* "The stats don't lie." 4-Column Clinical Metrics Section matching screenshot */}
      <section className="max-w-[1440px] mx-auto px-5 md:px-10 py-14 md:py-20 bg-white">
        <h2 className="font-serif-editorial font-normal text-[25px] md:text-[30px] text-[#111111] mb-8">
          The stats don&apos;t lie.
        </h2>

        <div className="flex md:grid md:grid-cols-4 gap-6 md:gap-8 overflow-x-auto md:overflow-visible no-scrollbar snap-x snap-mandatory pb-2 md:pb-0">
          {AC_CLINICAL_STATS.map((stat) => (
            <div
              key={stat.kicker}
              className="w-[68vw] sm:w-[44vw] md:w-auto shrink-0 snap-start space-y-2 pr-4"
            >
              <p className="text-[11px] font-medium text-[#111111]">
                {stat.kicker}
              </p>
              <div className="flex items-baseline gap-1.5">
                <span className="font-stats-num text-[52px] md:text-[60px] font-normal leading-none tracking-[-0.03em] text-[#000000]">
                  {stat.number}
                </span>
                <div className="text-[10px] leading-tight text-[#444444]">
                  <span className="block font-medium text-[#000000] text-[13px]">
                    {stat.unit}
                  </span>
                  <span>{stat.caption}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
