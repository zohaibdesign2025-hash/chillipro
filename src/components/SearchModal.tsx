import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';
import {
  Product,
  CurrencyConfig,
  CollectionCategory,
  IMAGES,
  formatPrice,
} from '../data/catalog';
import type { BrandTheme } from '../data/absoluteCollagenCatalog';

import { getVanceProductImageProps } from '../data/vanceCatalog';

interface SearchModalProps {
  brandTheme?: BrandTheme;
  open: boolean;
  products: Product[];
  currency: CurrencyConfig;
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
  onNavigateCollection: (category: CollectionCategory) => void;
}

const KORA_EXPLORE: Array<{ label: string; category: CollectionCategory }> = [
  { label: 'Hot Sauces', category: 'Loungers & Daybeds' },
  { label: 'Mild Collection', category: 'Hammocks' },
  { label: 'Extreme Collection', category: 'Bean bags' },
  { label: 'Chili Olives (Wanaseh)', category: 'Outdoor lounge chairs' },
];

const AC_EXPLORE: Array<{ label: string; category: CollectionCategory }> = [
  { label: 'Liquid Collagen Drinks', category: 'Bean bags' },
  { label: 'Powder Collagen Pouches', category: 'Hammocks' },
  { label: 'Hydrate 2 Glow™ Electrolytes', category: 'Loungers & Daybeds' },
  { label: 'Deep Lift® Skincare & Bundles', category: 'Outdoor lounge chairs' },
];

const KALEIDO_EXPLORE: Array<{ label: string; category: CollectionCategory }> = [
  { label: 'Earrings & Baguette Huggies', category: 'Bean bags' },
  { label: 'Waterproof 316L Necklaces', category: 'Hammocks' },
  { label: '35-Shade Solitaire Rings', category: 'Loungers & Daybeds' },
  { label: 'Tennis Bracelets & Gift Sets', category: 'Outdoor lounge chairs' },
];

export const SearchModal: React.FC<SearchModalProps> = ({
  brandTheme = 'kora',
  open,
  products,
  currency,
  onClose,
  onSelectProduct,
  onNavigateCollection,
}) => {
  const isAc = brandTheme === 'absolutecollagen';
  const isKaleido = brandTheme === 'kaleido';
  const showDecimals = true;
  const [query, setQuery] = useState('');
  const exploreItems = isKaleido ? KALEIDO_EXPLORE : isAc ? AC_EXPLORE : KORA_EXPLORE;

  const trimmed = query.trim().toLowerCase();
  const matches = trimmed
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(trimmed) ||
          p.collection.toLowerCase().includes(trimmed) ||
          p.fabricMill.toLowerCase().includes(trimmed) ||
          p.category.toLowerCase().includes(trimmed) ||
          p.subType.toLowerCase().includes(trimmed)
      )
    : [];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-50 bg-black/45 flex flex-col"
          onClick={onClose}
        >
          <motion.div
            initial={{ y: -24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className={`w-full text-[#000000] border-b border-[#D7D4CF] pt-[86px] pb-12 px-5 md:px-8 shadow-xl max-h-[90vh] overflow-y-auto ${
              isAc || isKaleido ? 'bg-[#FFFFFF]' : 'bg-[#FBF7EF]'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="max-w-[1440px] mx-auto">
              <div className="flex items-center justify-between gap-4 pb-3 border-b border-[#D7D4CF]">
                <input
                  type="text"
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search"
                  aria-label="Search catalog"
                  className={`w-full bg-transparent text-[38px] md:text-[48px] text-[#262525] placeholder:text-[#B4B0A8] focus:outline-none ${
                    isAc
                      ? 'font-serif-editorial italic'
                      : isKaleido
                      ? 'font-serif-editorial text-[#1C1B19]'
                      : 'font-normal tracking-[-0.025em]'
                  }`}
                />
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close search"
                  className="p-2 text-[#5C5951] hover:text-[#000000] shrink-0 cursor-pointer"
                >
                  <X className="w-6 h-6 stroke-[1.25]" />
                </button>
              </div>

              <div className="pt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-5 space-y-4">
                  <p className="text-[10px] uppercase tracking-[0.07em] font-medium text-[#5C5951]">
                    EXPLORE COLLECTIONS
                  </p>
                  <ul className="space-y-2 text-[14px] text-[#262525] pl-0 list-none m-0">
                    {exploreItems.map((col) => (
                      <li key={col.label}>
                        <button
                          type="button"
                          onClick={() => {
                            onNavigateCollection(col.category);
                            onClose();
                          }}
                          className="hover:opacity-65 transition-opacity text-left cursor-pointer"
                        >
                          {col.label}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="lg:col-span-7">
                  {!trimmed ? (
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => {
                          const first = products[0];
                          if (first) {
                            onSelectProduct(first);
                            onClose();
                          }
                        }}
                        className={`group aspect-[4/4.6] overflow-hidden p-4 cursor-pointer ${
                          isAc ? 'bg-[#F4F4F4]' : isKaleido ? 'bg-[#F5F3EE]' : 'bg-[#F3F0EA]'
                        }`}
                      >
                        <img
                          src={IMAGES.heroTerrace}
                          alt="Dr. Chilli Lumi & Mild Line"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                        />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          const second = products[1] || products[0];
                          if (second) {
                            onSelectProduct(second);
                            onClose();
                          }
                        }}
                        className="group aspect-[4/4.6] overflow-hidden p-4 cursor-pointer bg-[#F3F0EA]"
                      >
                        <img
                          src={IMAGES.productSolaceChair}
                          alt="Wanaseh Chili Olives"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                        />
                      </button>
                    </div>
                  ) : matches.length === 0 ? (
                    <p className="py-6 text-[14px] text-[#5C5951]">
                      {isKaleido
                        ? `No jewellery pieces matched “${query}”. Try searching for Huggies, Waterproof, Solitaire, or Tennis.`
                        : isAc
                        ? `No formulas matched “${query}”. Try searching for Marine, Powder, Hydrate, or Skin Pro.`
                        : `No sauces matched “${query}”. Try searching for Lumi, Toot Baharain, Mango Tango, Wanaseh, or Maabooch.`}
                    </p>
                  ) : (
                    <div className="space-y-4">
                      <p className="text-[10px] uppercase tracking-[0.07em] font-medium text-[#5C5951]">
                        RESULTS ({matches.length})
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                        {matches.map((item) => {
                          const imgProps = getVanceProductImageProps(item.id, item.image);
                          return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => {
                              onSelectProduct(item);
                              onClose();
                            }}
                            className={`group p-4 text-left transition-colors cursor-pointer flex flex-col justify-between aspect-[4/4.3] ${
                              isAc
                                ? 'bg-[#F4F4F4] hover:bg-[#F7E500]/30'
                                : isKaleido
                                ? 'bg-[#F5F3EE] hover:bg-[#EBE6DC]'
                                : 'bg-[#F3F0EA] hover:bg-[#EFEBE5]'
                            }`}
                          >
                            <div className="flex-1 w-full overflow-hidden my-2 bg-[#EFEBE5]">
                              <img
                                src={item.image}
                                alt={item.name}
                                referrerPolicy="no-referrer"
                                style={imgProps.style}
                                className={`w-full h-full group-hover:scale-[1.03] transition-transform duration-300 ${imgProps.className}`}
                              />
                            </div>
                            <div className="flex items-end justify-between gap-2 pt-2">
                              <div className="min-w-0">
                                <p className="text-[13px] text-[#262525] truncate">{item.name}</p>
                                <p className="text-[10px] uppercase tracking-[0.05em] text-[#5C5951] truncate">
                                  {item.collection}
                                </p>
                              </div>
                              <span className="text-[12px] text-[#111111] font-semibold tabular-nums shrink-0">
                                {formatPrice(item.priceUsd, currency, showDecimals)}
                              </span>
                            </div>
                          </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
