import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SlidersHorizontal, X, Plus, Minus, Bookmark, Check } from 'lucide-react';
import {
  Product,
  CurrencyConfig,
  CollectionCategory,
  COLLECTION_META,
  formatPrice,
} from '../data/catalog';
import type { BrandTheme } from '../data/absoluteCollagenCatalog';
import { getVanceProductImageProps, VANCE_PRODUCT_META } from '../data/vanceCatalog';

interface CollectionPageProps {
  brandTheme?: BrandTheme;
  category: CollectionCategory;
  products: Product[];
  currency: CurrencyConfig;
  savedIds: string[];
  onToggleSave: (productId: string) => void;
  onSelectProduct: (product: Product, swatchName?: string) => void;
  onAddToCart: (product: Product, swatchName: string, variantName: string) => void;
}

interface FilterState {
  products: string[];
  usage: string[];
  texture: string[];
  priceRanges: string[];
  collections: string[];
  sizes: string[];
  loungeStyle: string[];
}

const EMPTY_FILTERS: FilterState = {
  products: [],
  usage: [],
  texture: [],
  priceRanges: [],
  collections: [],
  sizes: [],
  loungeStyle: [],
};

const KORA_PRICE_BUCKETS = [
  { id: 'under-11', label: 'Under BHD 4.000', test: (p: number) => p < 10.7 },
  { id: '11-16', label: 'BHD 4.000 – BHD 6.000', test: (p: number) => p >= 10.7 && p <= 16 },
  { id: 'over-16', label: 'BHD 6.000+', test: (p: number) => p > 16 },
];

const AC_PRICE_BUCKETS = [
  { id: 'under-25', label: 'Under £25', test: (p: number) => p < 31.6 },
  { id: '25-40', label: '£25 – £40', test: (p: number) => p >= 31.6 && p <= 50.6 },
  { id: 'over-40', label: '£40+', test: (p: number) => p > 50.6 },
];

const KALEIDO_PRICE_BUCKETS = [
  { id: 'under-30', label: 'Under S$30', test: (p: number) => p < 22.5 },
  { id: '30-55', label: 'S$30 – S$55', test: (p: number) => p >= 22.5 && p <= 41.5 },
  { id: 'over-55', label: 'S$55+', test: (p: number) => p > 41.5 },
];

export const CollectionPage: React.FC<CollectionPageProps> = ({
  brandTheme = 'kora',
  category,
  products,
  currency,
  savedIds,
  onToggleSave,
  onSelectProduct,
  onAddToCart,
}) => {
  const isAc = brandTheme === 'absolutecollagen';
  const isKaleido = brandTheme === 'kaleido';
  const showDecimals = true;
  const PRICE_BUCKETS = KORA_PRICE_BUCKETS;
  const [activeSubType, setActiveSubType] = useState<string>('ALL');
  const [viewColumns, setViewColumns] = useState<2 | 3>(3);
  const [filterDrawerOpen, setFilterDrawerOpen] = useState(false);

  const [draftFilters, setDraftFilters] = useState<FilterState>(EMPTY_FILTERS);
  const [appliedFilters, setAppliedFilters] = useState<FilterState>(EMPTY_FILTERS);
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({});

  React.useEffect(() => {
    setActiveSubType('ALL');
    setDraftFilters(EMPTY_FILTERS);
    setAppliedFilters(EMPTY_FILTERS);
  }, [category, brandTheme]);

  const meta = COLLECTION_META[category];

  const categoryBaseProducts = useMemo(() => {
    return category === 'All'
      ? products
      : products.filter((p) => p.category === category);
  }, [category, products]);

  const expandedCollectionItems = useMemo(() => {
    return categoryBaseProducts;
  }, [categoryBaseProducts]);

  const subTypes = useMemo(() => {
    const distinct = Array.from(new Set(expandedCollectionItems.map((p) => p.subType)));
    return distinct.length > 1 ? ['ALL', ...distinct] : distinct;
  }, [expandedCollectionItems]);

  const filteredProducts = useMemo(() => {
    return expandedCollectionItems.filter((p) => {
      if (activeSubType !== 'ALL' && p.subType !== activeSubType) return false;

      if (
        appliedFilters.products.length > 0 &&
        !appliedFilters.products.includes(p.category)
      ) {
        return false;
      }
      if (
        appliedFilters.usage.length > 0 &&
        !appliedFilters.usage.includes(p.usage)
      ) {
        return false;
      }
      if (
        appliedFilters.texture.length > 0 &&
        !appliedFilters.texture.includes(p.texture)
      ) {
        return false;
      }
      if (
        appliedFilters.collections.length > 0 &&
        !appliedFilters.collections.includes(p.collection)
      ) {
        return false;
      }
      if (
        appliedFilters.loungeStyle.length > 0 &&
        !appliedFilters.loungeStyle.includes(p.loungeStyle)
      ) {
        return false;
      }
      if (appliedFilters.sizes.length > 0) {
        const matchSize = appliedFilters.sizes.some(
          (sz) =>
            p.variants.some((v) => v.toLowerCase().includes(sz.toLowerCase())) ||
            p.name.toLowerCase().includes(sz.toLowerCase())
        );
        if (!matchSize) return false;
      }
      if (appliedFilters.priceRanges.length > 0) {
        const matchPrice = appliedFilters.priceRanges.some((id) => {
          const bucket = PRICE_BUCKETS.find((b) => b.id === id);
          return bucket ? bucket.test(p.priceUsd) : false;
        });
        if (!matchPrice) return false;
      }
      return true;
    });
  }, [expandedCollectionItems, activeSubType, appliedFilters, PRICE_BUCKETS]);

  const toggleGroup = (key: string) => {
    setOpenGroups((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleDraftValue = (group: keyof FilterState, value: string) => {
    setDraftFilters((prev) => {
      const exists = prev[group].includes(value);
      return {
        ...prev,
        [group]: exists
          ? prev[group].filter((v) => v !== value)
          : [...prev[group], value],
      };
    });
  };

  const activeFilterCount =
    appliedFilters.products.length +
    appliedFilters.usage.length +
    appliedFilters.texture.length +
    appliedFilters.priceRanges.length +
    appliedFilters.collections.length +
    appliedFilters.sizes.length +
    appliedFilters.loungeStyle.length;

  const FILTER_GROUPS: Array<{
    key: keyof FilterState;
    label: string;
    options: Array<{ label: string; value: string }>;
  }> = [
        {
          key: 'products',
          label: 'Category',
          options: [
            { label: 'Hot Sauces', value: 'Loungers & Daybeds' },
            { label: 'Mild Collection', value: 'Hammocks' },
            { label: 'Extreme Collection', value: 'Bean bags' },
            { label: 'Chili Olives', value: 'Outdoor lounge chairs' },
            { label: 'Chilli Pastes', value: 'Ottomans & footstools' },
            { label: 'Gift Sets', value: 'Side Tables' },
          ],
        },
        {
          key: 'priceRanges',
          label: 'Price Range',
          options: KORA_PRICE_BUCKETS.map((b) => ({ label: b.label, value: b.id })),
        },
        {
          key: 'collections',
          label: 'Collection',
          options: [
            'Hot Sauces',
            'Mild Collection',
            'Extreme Collection',
            'Chili Olives',
            'Chilli Pastes',
            'Gift Sets',
          ].map((v) => ({ label: v, value: v })),
        },
        {
          key: 'sizes',
          label: 'Bottle / Jar Size',
          options: ['148ml', '250ml', '250g', '350g', 'Gift'].map((v) => ({
            label: v === 'Gift' ? 'Gift Box' : v,
            value: v,
          })),
        },
      ];

  return (
    <div
      className={`min-h-screen text-[#000000] pb-24 ${
        isAc
          ? 'bg-[#FFFFFF] pt-10 md:pt-14'
          : isKaleido
          ? 'bg-[#FFFFFF] pt-10 md:pt-14 text-[#1C1B19]'
          : 'bg-[#FBF7EF] pt-10 md:pt-14'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-8">
        {/* Collection Header */}
        <div className="max-w-md space-y-3 pb-12 md:pb-16">
          <h1
            className={`text-[36px] md:text-[46px] leading-[1.05] text-[#111111] ${
              isAc
                ? 'font-serif-editorial italic uppercase tracking-[-0.01em]'
                : isKaleido
                ? 'font-serif-editorial font-normal tracking-[-0.01em] text-[#1C1B19]'
                : 'font-normal tracking-[-0.025em] text-[#262525]'
            }`}
          >
            {meta.title}
          </h1>
          <p className="text-[13px] leading-[1.55] text-[#5C5951]">
            {meta.description}
          </p>
        </div>

        {/* Filter Bar + Sub-type Tabs + View Switcher matching screenshot */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6">
          <div className="flex items-center gap-6 overflow-x-auto no-scrollbar">
            {subTypes.map((st) => {
              const isActive =
                activeSubType === st ||
                (subTypes.length === 1 && st === activeSubType);
              return (
                <button
                  key={st}
                  type="button"
                  onClick={() => setActiveSubType(st)}
                  className={`text-[10px] uppercase tracking-[0.07em] whitespace-nowrap cursor-pointer transition-colors ${
                    isActive
                      ? 'text-[#000000] font-medium'
                      : 'text-[#848484] hover:text-[#262525]'
                  }`}
                >
                  {st}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-6 text-[10px] uppercase tracking-[0.07em] text-[#262525]">
            <button
              type="button"
              onClick={() => {
                setDraftFilters(appliedFilters);
                setFilterDrawerOpen(true);
              }}
              className="inline-flex items-center gap-2 hover:opacity-70 transition-opacity cursor-pointer"
            >
              <span>
                FILTER{activeFilterCount > 0 ? ` (${activeFilterCount})` : ''}
              </span>
              <SlidersHorizontal className="w-3.5 h-3.5 stroke-[1.5]" />
            </button>

            <div className="hidden sm:flex items-center gap-2.5">
              <span className="text-[#5C5951]">VIEW</span>
              <button
                type="button"
                aria-label="2 column grid"
                onClick={() => setViewColumns(2)}
                className={`p-1 cursor-pointer transition-opacity ${
                  viewColumns === 2 ? 'opacity-100' : 'opacity-35 hover:opacity-70'
                }`}
              >
                <span className="grid grid-cols-2 gap-[2px] w-3.5 h-3.5">
                  <span className="border border-[#000000]" />
                  <span className="border border-[#000000]" />
                </span>
              </button>
              <button
                type="button"
                aria-label="3 column grid"
                onClick={() => setViewColumns(3)}
                className={`p-1 cursor-pointer transition-opacity ${
                  viewColumns === 3 ? 'opacity-100' : 'opacity-35 hover:opacity-70'
                }`}
              >
                <span className="grid grid-cols-3 gap-[2px] w-4 h-3.5">
                  <span className="border border-[#000000]" />
                  <span className="border border-[#000000]" />
                  <span className="border border-[#000000]" />
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Empty State if filters narrow to 0 */}
        {filteredProducts.length === 0 ? (
          <div className={`py-20 px-6 text-center space-y-4 ${isAc ? 'bg-[#F4F4F4]' : 'bg-[#F3F0EA]'}`}>
            <p className="text-[16px] text-[#262525]">
              No products matched those filter selections.
            </p>
            <button
              type="button"
              onClick={() => {
                setAppliedFilters(EMPTY_FILTERS);
                setDraftFilters(EMPTY_FILTERS);
                setActiveSubType('ALL');
              }}
              className={`px-7 py-2.5 rounded-full text-[10px] uppercase tracking-[0.07em] font-semibold cursor-pointer ${
                isAc ? 'bg-[#F7E500] text-[#000000]' : 'bg-[#000000] text-[#FBF7EF]'
              }`}
            >
              CLEAR FILTERS
            </button>
          </div>
        ) : (
          <div
            className={`grid gap-2.5 sm:gap-4 grid-cols-2 ${
              viewColumns === 2 ? 'sm:grid-cols-2' : 'lg:grid-cols-3'
            }`}
          >
            {filteredProducts.map((product, idx) => {
              const defaultSwatch = product.swatches[0];
              const isSaved = savedIds.includes(product.id);
              const metaItem = VANCE_PRODUCT_META[product.id];
              const imgProps = getVanceProductImageProps(product.id, product.image);
              return (
                <motion.article
                  key={product.id}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: (idx % 3) * 0.05, ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => onSelectProduct(product, defaultSwatch.name)}
                  className={`group relative flex flex-col justify-between p-3 sm:p-5 cursor-pointer overflow-hidden ${
                    isAc ? 'bg-[#F4F4F4]' : isKaleido ? 'bg-[#F5F3EE]' : 'bg-[#F3F0EA]'
                  }`}
                >
                  {/* Top Row: Tier tag + Quick actions */}
                  <div className="flex items-center justify-between h-6 gap-1 mb-2">
                    {metaItem?.heelHeight ? (
                      <span
                        className={`text-[8px] sm:text-[9px] uppercase tracking-[0.06em] font-semibold px-2 py-0.5 truncate ${
                          metaItem.heelHeight === 'Mild'
                            ? 'bg-[#C9A24B] text-[#141010]'
                            : metaItem.heelHeight === 'Extreme'
                            ? 'bg-[#141010] text-[#FF5A1F]'
                            : 'bg-[#D7191F] text-[#FFF8F2]'
                        }`}
                      >
                        {metaItem.heelHeight}
                      </span>
                    ) : product.isNew ? (
                      <span className="text-[9px] sm:text-[10px] uppercase tracking-[0.07em] font-medium text-[#262525]">
                        NEW
                      </span>
                    ) : (
                      <span />
                    )}

                    <div className="flex items-center gap-1 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 focus-within:opacity-100 transition-opacity shrink-0">
                      <button
                        type="button"
                        aria-label={isSaved ? 'Remove bookmark' : 'Save piece'}
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleSave(product.id);
                        }}
                        className="p-1 sm:p-1.5 rounded-full bg-white border border-[#D7D4CF] text-[#262525] hover:border-[#D7191F] cursor-pointer"
                      >
                        <Bookmark
                          className={`w-3 h-3 sm:w-3.5 sm:h-3.5 ${isSaved ? 'fill-[#D7191F] text-[#D7191F]' : ''}`}
                        />
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onAddToCart(
                            product,
                            defaultSwatch.name,
                            product.variants[0]
                          );
                        }}
                        className="px-2 sm:px-3.5 py-0.5 sm:py-1 rounded-full text-[9px] sm:text-[10px] uppercase tracking-[0.06em] cursor-pointer whitespace-nowrap font-semibold border border-[#5C5951]/60 text-[#262525] bg-[#FBF7EF] hover:bg-[#D7191F] hover:border-[#D7191F] hover:text-[#FFF8F2]"
                      >
                        Add
                      </button>
                    </div>
                  </div>

                  {/* Uniform Full-Bleed 3:4 Product Photo */}
                  <div className="w-full aspect-[3/4] overflow-hidden bg-[#EFEBE5]">
                    <img
                      src={product.image}
                      alt={product.name}
                      referrerPolicy="no-referrer"
                      style={imgProps.style}
                      className={`w-full h-full group-hover:scale-[1.04] transition-transform duration-500 ${imgProps.className}`}
                    />
                  </div>

                  {/* Bottom Details */}
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-0.5 sm:gap-4 pt-3">
                    <div className="min-w-0">
                      <h2 className="text-[12px] sm:text-[14px] font-medium text-[#111111] leading-snug truncate">
                        {product.name}
                        {metaItem?.arabicName ? ` · ${metaItem.arabicName}` : ''}
                      </h2>
                      <p className="mt-0.5 text-[10px] text-[#5C5951] truncate">
                        {metaItem?.subtitle || product.collection}
                      </p>
                    </div>

                    <span className="text-[12px] sm:text-[13px] font-semibold text-[#111111] tabular-nums shrink-0">
                      {formatPrice(product.priceUsd, currency, showDecimals)}
                    </span>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>

      {/* Right Slide-Out Filter Drawer */}
      <AnimatePresence>
        {filterDrawerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 bg-black/45 flex justify-end"
            onClick={() => setFilterDrawerOpen(false)}
          >
            <motion.aside
              aria-label="Filter collection"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
              className={`text-[#000000] w-full max-w-[440px] h-full flex flex-col justify-between shadow-2xl ${
                isAc ? 'bg-[#FFFFFF]' : 'bg-[#F3F0EA]'
              }`}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="px-7 py-6 flex items-center justify-between border-b border-[#D7D4CF]">
                <h2 className={`text-[20px] ${isAc ? 'font-serif-editorial italic text-[#111111]' : 'font-normal text-[#262525]'}`}>
                  Filter
                </h2>
                <button
                  type="button"
                  onClick={() => setFilterDrawerOpen(false)}
                  aria-label="Close filter drawer"
                  className="p-1 text-[#5C5951] hover:text-[#000000] cursor-pointer"
                >
                  <X className="w-5 h-5 stroke-[1.5]" />
                </button>
              </div>

              {/* Accordion Groups */}
              <div className="flex-1 overflow-y-auto px-7 divide-y divide-[#D7D4CF]">
                {FILTER_GROUPS.map((group) => {
                  const isOpen = !!openGroups[group.key];
                  const selectedCount = draftFilters[group.key].length;

                  return (
                    <div key={group.key} className="py-5">
                      <button
                        type="button"
                        onClick={() => toggleGroup(group.key)}
                        className="w-full flex items-center justify-between text-left text-[13px] font-medium text-[#262525] cursor-pointer"
                      >
                        <span>
                          {group.label}
                          {selectedCount > 0 ? ` (${selectedCount})` : ''}
                        </span>
                        {isOpen ? (
                          <Minus className="w-4 h-4 stroke-[1.5] text-[#5C5951]" />
                        ) : (
                          <Plus className="w-4 h-4 stroke-[1.5] text-[#5C5951]" />
                        )}
                      </button>

                      {isOpen && (
                        <div className="mt-4 space-y-2.5 pl-0.5">
                          {group.options.map((opt) => {
                            const checked = draftFilters[group.key].includes(opt.value);
                            return (
                              <label
                                key={opt.value}
                                className="flex items-center gap-3 text-[13px] text-[#5C5951] hover:text-[#000000] cursor-pointer"
                              >
                                <button
                                  type="button"
                                  role="checkbox"
                                  aria-checked={checked}
                                  onClick={() => toggleDraftValue(group.key, opt.value)}
                                  className={`w-4 h-4 border flex items-center justify-center transition-colors cursor-pointer ${
                                    checked
                                      ? isAc
                                        ? 'bg-[#F7E500] border-[#000000] text-[#000000]'
                                        : 'bg-[#000000] border-[#000000] text-[#FBF7EF]'
                                      : 'border-[#848484] bg-transparent'
                                  }`}
                                >
                                  {checked && <Check className="w-3 h-3" />}
                                </button>
                                <span
                                  onClick={() => toggleDraftValue(group.key, opt.value)}
                                >
                                  {opt.label}
                                </span>
                              </label>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Bottom Sticky Action Pills */}
              <div
                className={`px-7 py-6 border-t border-[#D7D4CF] grid grid-cols-2 gap-3 ${
                  isAc ? 'bg-[#F4F4F4]' : 'bg-[#F3F0EA]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => {
                    setAppliedFilters(draftFilters);
                    setFilterDrawerOpen(false);
                  }}
                  className={`py-3 rounded-full text-[10px] uppercase tracking-[0.08em] font-semibold transition-colors cursor-pointer ${
                    isAc
                      ? 'bg-[#F7E500] text-[#000000] border border-[#000000] hover:bg-[#000000] hover:text-[#F7E500]'
                      : 'bg-[#000000] text-[#FBF7EF] hover:bg-[#262525]'
                  }`}
                >
                  APPLY FILTERS
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setDraftFilters(EMPTY_FILTERS);
                    setAppliedFilters(EMPTY_FILTERS);
                    setActiveSubType('ALL');
                  }}
                  className="py-3 rounded-full border border-[#5C5951]/70 text-[#262525] text-[10px] uppercase tracking-[0.08em] font-medium hover:border-[#000000] transition-colors cursor-pointer"
                >
                  CLEAR
                </button>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
