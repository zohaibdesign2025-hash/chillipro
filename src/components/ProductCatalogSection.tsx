import React, { useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import {
  Product,
  CurrencyConfig,
  CollectionCategory,
  formatPrice,
} from '../data/catalog';
import { VANCE_PRODUCT_META, getVanceProductImageProps } from '../data/vanceCatalog';

interface ProductCatalogSectionProps {
  products: Product[];
  activeCategory: CollectionCategory;
  onSelectCategory: (cat: CollectionCategory) => void;
  currency: CurrencyConfig;
  onOpenProduct: (product: Product, swatchName: string) => void;
  onAddToCart: (product: Product, swatchName: string, variantName: string) => void;
}

const FILTER_TABS: Array<{ label: string; category: CollectionCategory }> = [
  { label: 'All', category: 'All' },
  { label: 'Hot Sauces', category: 'Loungers & Daybeds' },
  { label: 'Mild', category: 'Hammocks' },
  { label: 'Extreme', category: 'Bean bags' },
  { label: 'Chili Olives', category: 'Outdoor lounge chairs' },
  { label: 'Chilli Pastes', category: 'Ottomans & footstools' },
  { label: 'Gift Sets', category: 'Side Tables' },
];

const EASE = [0.22, 1, 0.36, 1] as const;

export const ProductCatalogSection: React.FC<ProductCatalogSectionProps> = ({
  products,
  activeCategory,
  onSelectCategory,
  currency,
  onOpenProduct,
  onAddToCart,
}) => {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  const filteredProducts =
    activeCategory === 'All'
      ? products
      : products.filter((p) => p.category === activeCategory);

  const handleScroll = () => {
    const el = scrollerRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    if (max <= 0) {
      setScrollProgress(0);
      return;
    }
    setScrollProgress(el.scrollLeft / max);
  };

  const slideBy = (direction: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    const step = Math.max(280, Math.round(el.clientWidth * 0.78));
    el.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  return (
    <section id="product-row" className="bg-[#FFFFFF] text-[#141010] pt-12 pb-14 md:pt-14 md:pb-16">
      <div className="max-w-[1440px] mx-auto px-5 md:px-8">
        {/* Top Row: "Spice Up Your Life." left + filter tabs & slider arrows right */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: EASE }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 md:gap-6 pb-5 md:pb-6"
        >
          <div>
            <p className="font-script-chilli text-[22px] text-[#D7191F] leading-none mb-1">
              Doctor of Heat
            </p>
            <h2 className="text-[32px] md:text-[42px] font-normal leading-[1.0] tracking-[-0.025em] text-[#262525]">
              Spice Up Your Life.
            </h2>
          </div>

          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-4 md:gap-6 overflow-x-auto no-scrollbar pb-1 -mx-5 px-5 lg:mx-0 lg:px-0">
              {FILTER_TABS.map((tab) => {
                const active = tab.category === activeCategory;
                return (
                  <button
                    key={tab.category}
                    type="button"
                    onClick={() => {
                      onSelectCategory(tab.category);
                      setScrollProgress(0);
                      if (scrollerRef.current)
                        scrollerRef.current.scrollTo({ left: 0, behavior: 'smooth' });
                    }}
                    className={`inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.07em] whitespace-nowrap shrink-0 py-1.5 transition-colors cursor-pointer ${
                      active ? 'text-[#D7191F] font-semibold' : 'text-[#848484] hover:text-[#262525]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="catalog-tab-dash"
                        transition={{ duration: 0.3, ease: EASE }}
                        className="inline-block w-3 h-[1.5px] bg-[#D7191F]"
                        aria-hidden="true"
                      />
                    )}
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Desktop Left / Right Slider Controls */}
            {filteredProducts.length > 4 && (
              <div className="hidden md:flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => slideBy(-1)}
                  aria-label="Previous products"
                  className="w-9 h-9 rounded-full border border-[#D7D4CF] bg-[#FFFFFF] text-[#141010] hover:border-[#D7191F] hover:text-[#D7191F] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4 stroke-[1.75]" />
                </button>
                <button
                  type="button"
                  onClick={() => slideBy(1)}
                  aria-label="Next products"
                  className="w-9 h-9 rounded-full border border-[#D7D4CF] bg-[#FFFFFF] text-[#141010] hover:border-[#D7191F] hover:text-[#D7191F] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4 stroke-[1.75]" />
                </button>
              </div>
            )}
          </div>
        </motion.div>

        {/* Single-Row Compact Horizontal Product Slider across All Viewports */}
        <div
          ref={scrollerRef}
          onScroll={handleScroll}
          className="flex gap-3.5 md:gap-4 overflow-x-auto no-scrollbar snap-x snap-mandatory -mx-5 px-5 md:mx-0 md:px-0 pb-2"
        >
          {filteredProducts.map((product, idx) => {
            const defaultSwatch = product.swatches[0];
            const meta = VANCE_PRODUCT_META[product.id];
            const imgProps = getVanceProductImageProps(product.id, product.image);
            return (
              <motion.article
                key={product.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.45, delay: Math.min(idx, 4) * 0.05, ease: EASE }}
                onClick={() => onOpenProduct(product, defaultSwatch.name)}
                className="group relative bg-[#FFFFFF] border border-[#EBEBEB] flex flex-col justify-between p-3.5 md:p-4 cursor-pointer overflow-hidden w-[68vw] sm:w-[44vw] md:w-[calc(33.333%-11px)] lg:w-[calc(25%-12px)] shrink-0 snap-start"
              >
                {/* Top-Left Heat Tier Tag & Quick Add */}
                <div className="h-6 flex items-center justify-between mb-2">
                  {meta?.heelHeight ? (
                    <span
                      className={`px-2 py-0.5 text-[9px] uppercase tracking-[0.09em] font-semibold ${
                        meta.heelHeight === 'Mild'
                          ? 'bg-[#C9A24B] text-[#141010]'
                          : meta.heelHeight === 'Extreme'
                          ? 'bg-[#141010] text-[#FF5A1F]'
                          : 'bg-[#D7191F] text-[#FFF8F2]'
                      }`}
                    >
                      {meta.heelHeight}
                    </span>
                  ) : (
                    <span />
                  )}

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onAddToCart(product, defaultSwatch.name, product.variants[0]);
                    }}
                    className="opacity-100 md:opacity-0 md:group-hover:opacity-100 focus:opacity-100 transition-opacity px-3 py-1 rounded-full border border-[#5C5951]/60 text-[9px] uppercase tracking-[0.06em] text-[#262525] bg-[#FFFFFF] hover:bg-[#D7191F] hover:border-[#D7191F] hover:text-[#FFF8F2] cursor-pointer"
                  >
                    Quick Add
                  </button>
                </div>

                {/* Compact Square-ish Full-Bleed Product Image Container */}
                <div className="w-full aspect-square overflow-hidden bg-[#FFFFFF]">
                  <img
                    src={product.image}
                    alt={product.name}
                    referrerPolicy="no-referrer"
                    style={imgProps.style}
                    className={`w-full h-full group-hover:scale-[1.04] transition-transform duration-500 ease-out ${imgProps.className}`}
                  />
                </div>

                {/* Bottom Metadata Row */}
                <div className="flex items-end justify-between gap-2.5 pt-3">
                  <div className="min-w-0">
                    <h3 className="text-[13px] md:text-[14px] font-medium text-[#141010] leading-snug truncate group-hover:text-[#D7191F] transition-colors">
                      {product.name}
                      {meta?.arabicName ? ` · ${meta.arabicName}` : ''}
                    </h3>
                    <p className="mt-0.5 text-[10px] text-[#5C5951] truncate">
                      {meta?.subtitle || product.collection}
                    </p>
                  </div>

                  <span className="text-[12px] md:text-[13px] font-semibold text-[#141010] tabular-nums shrink-0">
                    {formatPrice(product.priceUsd, currency)}
                  </span>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Interactive Slider Track Indicator */}
        {filteredProducts.length > 1 && (
          <div className="mt-5 flex items-center justify-center gap-4">
            <div className="w-40 md:w-56 h-[2px] bg-[#D7D4CF] relative overflow-hidden">
              <div
                className="absolute top-0 left-0 h-full w-16 md:w-20 bg-[#D7191F] transition-transform duration-150"
                style={{ transform: `translateX(${scrollProgress * 144}px)` }}
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
