import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CATEGORY_SHOWCASES, CollectionCategory } from '../data/catalog';

interface CategoryTabsSectionProps {
  onSelectCollection: (category: CollectionCategory) => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export const CategoryTabsSection: React.FC<CategoryTabsSectionProps> = ({
  onSelectCollection,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const mobileTrackRef = useRef<HTMLDivElement>(null);
  const current = CATEGORY_SHOWCASES[activeIndex];

  const handleShopCategory = (slug?: CollectionCategory) => {
    onSelectCollection((slug || current.collectionSlug) as CollectionCategory);
  };

  const handleMobileScroll = () => {
    const el = mobileTrackRef.current;
    if (!el) return;
    const cardWidth = el.clientWidth * 0.82;
    if (cardWidth <= 0) return;
    const nextIdx = Math.min(
      CATEGORY_SHOWCASES.length - 1,
      Math.max(0, Math.round(el.scrollLeft / cardWidth))
    );
    if (nextIdx !== activeIndex) {
      setActiveIndex(nextIdx);
    }
  };

  const jumpToMobileCard = (idx: number) => {
    setActiveIndex(idx);
    const el = mobileTrackRef.current;
    if (!el) return;
    const target = el.children[idx] as HTMLElement | undefined;
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' });
    }
  };

  return (
    <section id="tabs" className="bg-[#FFFFFF] text-[#000000] py-14 md:py-28">
      <div className="max-w-[1440px] mx-auto px-5 md:px-8">
        {/* Mobile Horizontal Tab Selector + Horizontal Snap Scroller */}
        <div className="lg:hidden">
          <div className="flex items-center gap-5 overflow-x-auto no-scrollbar pb-4 border-b border-[#D7D4CF]">
            {CATEGORY_SHOWCASES.map((item, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => jumpToMobileCard(idx)}
                  className={`py-1.5 text-[12px] whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'text-[#000000] font-medium underline underline-offset-8'
                      : 'text-[#848484]'
                  }`}
                >
                  {item.tabLabel}
                </button>
              );
            })}
          </div>

          <div
            ref={mobileTrackRef}
            onScroll={handleMobileScroll}
            className="mt-5 flex gap-3.5 overflow-x-auto no-scrollbar snap-x snap-mandatory -mx-5 px-5 pb-2"
          >
            {CATEGORY_SHOWCASES.map((item) => (
              <div
                key={item.id}
                className="w-[82vw] max-w-[340px] shrink-0 snap-start bg-[#FFFFFF] flex flex-col justify-between"
              >
                <div className="aspect-[4/4.2] w-full overflow-hidden bg-[#FFFFFF]">
                  <img
                    src={item.image}
                    alt={item.tabLabel}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5 flex flex-col justify-between flex-1">
                  <div>
                    <h3 className="text-[24px] font-normal tracking-[-0.02em] leading-tight text-[#262525]">
                      {item.tabLabel}
                    </h3>
                    <p className="mt-2.5 text-[13px] leading-[1.55] text-[#5C5951]">
                      {item.description}
                    </p>
                  </div>
                  <div className="mt-5">
                    <button
                      type="button"
                      onClick={() => handleShopCategory(item.collectionSlug as CollectionCategory)}
                      className="px-5 py-2.5 rounded-full border border-[#5C5951]/65 text-[#262525] text-[10px] uppercase tracking-[0.08em] font-medium hover:bg-[#000000] hover:text-[#FFFFFF] transition-colors cursor-pointer"
                    >
                      {item.ctaLabel.toUpperCase()}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Mobile Scroll Dots */}
          <div className="mt-4 flex justify-center gap-1.5">
            {CATEGORY_SHOWCASES.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                aria-label={`View ${item.tabLabel}`}
                onClick={() => jumpToMobileCard(idx)}
                className={`h-[2px] transition-all cursor-pointer ${
                  idx === activeIndex ? 'w-7 bg-[#262525]' : 'w-3 bg-[#D7D4CF]'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Desktop Split Showcase */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, ease: EASE }}
          className="hidden lg:grid lg:grid-cols-12 gap-12 items-start"
        >
          {/* Left: Portrait Image + Vertical Thumbnail Stack */}
          <div className="lg:col-span-5 flex items-end gap-3">
            <div className="flex-1 aspect-[3/4] overflow-hidden bg-[#FFFFFF] relative">
              <AnimatePresence mode="wait">
                <motion.img
                  key={current.id}
                  src={current.image}
                  alt={current.tabLabel}
                  referrerPolicy="no-referrer"
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.55, ease: EASE }}
                  className="w-full h-full object-cover"
                />
              </AnimatePresence>
            </div>

            <div className="flex flex-col gap-2 w-12 shrink-0">
              {CATEGORY_SHOWCASES.map((item, idx) => {
                const active = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Preview ${item.tabLabel}`}
                    className={`aspect-square overflow-hidden border transition-all duration-300 cursor-pointer ${
                      active
                        ? 'border-[#000000] opacity-100 scale-100'
                        : 'border-transparent opacity-50 hover:opacity-85'
                    }`}
                  >
                    <img
                      src={item.image}
                      alt={item.tabLabel}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Vertical Stacked Category Titles */}
          <div className="lg:col-span-7 lg:pl-8 flex flex-col justify-start">
            <div className="space-y-1">
              {CATEGORY_SHOWCASES.map((item, idx) => {
                const active = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`flex items-center gap-4 text-left text-[42px] font-normal tracking-[-0.02em] leading-[1.15] transition-colors duration-300 cursor-pointer ${
                      active ? 'text-[#262525]' : 'text-[#9B978F] hover:text-[#5C5951]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="category-active-dash"
                        transition={{ duration: 0.35, ease: EASE }}
                        className="inline-block w-6 h-[1.5px] bg-[#262525] shrink-0"
                        aria-hidden="true"
                      />
                    )}
                    <span>{item.tabLabel}</span>
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.4, ease: EASE }}
              >
                <p className="mt-8 text-[14px] leading-[1.6] text-[#5C5951] max-w-sm">
                  {current.description}
                </p>

                <div className="mt-7">
                  <button
                    type="button"
                    onClick={() => handleShopCategory()}
                    className="px-6 py-2 rounded-full border border-[#5C5951]/60 text-[#262525] text-[10px] uppercase tracking-[0.08em] font-medium hover:border-[#000000] hover:bg-[#000000] hover:text-[#FFFFFF] transition-colors duration-200 whitespace-nowrap cursor-pointer"
                  >
                    {current.ctaLabel.toUpperCase()}
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
