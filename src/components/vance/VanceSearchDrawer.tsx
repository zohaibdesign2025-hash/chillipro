import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, X, ArrowLeft, ArrowRight } from 'lucide-react';
import { Product, CurrencyConfig, formatPrice, CollectionCategory } from '../../data/catalog';
import { VANCE_PRODUCT_META, getVanceProductImageProps } from '../../data/vanceCatalog';

interface VanceSearchDrawerProps {
  open: boolean;
  lang?: 'en' | 'ar';
  products: Product[];
  recentlyViewedIds: string[];
  currency: CurrencyConfig;
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
  onNavigateCollection: (cat: CollectionCategory) => void;
}

const TRENDING_QUERIES = [
  'Hot Sauces',
  'Mabooch',
  'Spices',
  'Achar',
  'Lumi',
];

export const VanceSearchDrawer: React.FC<VanceSearchDrawerProps> = ({
  open,
  lang = 'en',
  products,
  recentlyViewedIds,
  currency,
  onClose,
  onSelectProduct,
  onNavigateCollection,
}) => {
  const isAr = lang === 'ar';
  const [query, setQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'popular' | 'recent'>('popular');
  const [carouselOffset, setCarouselOffset] = useState(0);

  const normalizedQuery = query.trim().toLowerCase();

  const searchResults = useMemo(() => {
    if (!normalizedQuery) return [];
    return products.filter((p) => {
      const meta = VANCE_PRODUCT_META[p.id];
      return (
        p.name.toLowerCase().includes(normalizedQuery) ||
        p.collection.toLowerCase().includes(normalizedQuery) ||
        p.description.toLowerCase().includes(normalizedQuery) ||
        (meta?.arabicName.includes(query.trim()) ?? false) ||
        (meta?.filterCategory.toLowerCase().includes(normalizedQuery) ?? false) ||
        (meta?.intensity.toLowerCase().includes(normalizedQuery) ?? false) ||
        (meta?.subtitle.toLowerCase().includes(normalizedQuery) ?? false)
      );
    });
  }, [products, normalizedQuery, query]);

  const tabProducts = useMemo(() => {
    if (activeTab === 'recent') {
      const matched = recentlyViewedIds
        .map((id) => products.find((p) => p.id === id))
        .filter((p): p is Product => Boolean(p));
      if (matched.length > 0) return matched;
    }
    return [
      products.find((p) => p.id === 'dc-lumi'),
      products.find((p) => p.id === 'dc-toot-bahrini'),
      products.find((p) => p.id === 'dc-mango-tango'),
      products.find((p) => p.id === 'dc-red-habanero'),
      products.find((p) => p.id === 'dc-wanaseh'),
      products.find((p) => p.id === 'dc-maabooch-shagra'),
    ].filter((p): p is Product => Boolean(p));
  }, [activeTab, products, recentlyViewedIds]);

  const maxOffset = Math.max(0, tabProducts.length - 3);
  const visibleSlice = tabProducts.slice(carouselOffset, carouselOffset + 3);

  const handleTrendingClick = (term: string) => {
    if (term === 'Hot Sauces') {
      onClose();
      onNavigateCollection('Loungers & Daybeds');
      return;
    }
    if (term === 'Mabooch') {
      onClose();
      onNavigateCollection('Ottomans & footstools');
      return;
    }
    if (term === 'Spices') {
      onClose();
      onNavigateCollection('Side Tables');
      return;
    }
    if (term === 'Achar') {
      onClose();
      onNavigateCollection('Outdoor lounge chairs');
      return;
    }
    setQuery(term);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-50 bg-black/45 flex"
          onClick={onClose}
        >
          <motion.aside
            aria-label="Search store"
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="bg-[#FFFFFF] text-[#111111] w-full max-w-[440px] h-full flex flex-col justify-between shadow-2xl overflow-y-auto px-6 py-5"
          >
            <div>
              {/* Top Search Underline Bar */}
              <div className="flex items-center gap-3 pb-3 border-b border-[#D9D9D9]">
                <Search className="w-4 h-4 text-[#111111] stroke-[1.5] shrink-0" />
                <input
                  type="text"
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={isAr ? 'ابحث عن صلصة، زيتون، أو حرارة...' : 'Search sauces, olives, or heat level'}
                  className="flex-1 text-[13px] text-[#111111] placeholder:text-[#9A9A9A] bg-transparent outline-none"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    className="text-[11px] text-[#767676] hover:text-[#111111] cursor-pointer"
                  >
                    {isAr ? 'مسح' : 'Clear'}
                  </button>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close search drawer"
                  className="p-1 text-[#111111] hover:opacity-65 cursor-pointer"
                >
                  <X className="w-5 h-5 stroke-[1.35]" />
                </button>
              </div>

              {normalizedQuery ? (
                <div className="pt-6 space-y-4">
                  <p className="text-[11px] uppercase tracking-[0.06em] text-[#767676]">
                    {searchResults.length} Result{searchResults.length === 1 ? '' : 's'} for &ldquo;{query}&rdquo;
                  </p>

                  {searchResults.length === 0 ? (
                    <div className="py-10 text-[13px] text-[#666666] space-y-3">
                      <p>
                        {isAr ? 'لم يتم العثور على نتائج مطابقة.' : 'No prescriptions matched your search.'}
                      </p>
                      <button
                        type="button"
                        onClick={() => setQuery('')}
                        className="underline text-[#111111] cursor-pointer"
                      >
                        {isAr ? 'إعادة البحث' : 'Reset search'}
                      </button>
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 gap-3">
                      {searchResults.map((product) => {
                        const imgProps = getVanceProductImageProps(product.id, product.image);
                        return (
                          <button
                            key={product.id}
                            type="button"
                            onClick={() => {
                              onClose();
                              onSelectProduct(product);
                            }}
                            className="text-left group cursor-pointer"
                          >
                            <div className="aspect-[3/4] bg-[#F5F5F5] overflow-hidden">
                              <img
                                src={product.image}
                                alt={product.name}
                                style={imgProps.style}
                                className={`w-full h-full transition-transform duration-300 ${imgProps.className}`}
                              />
                            </div>
                            <p className="mt-2 text-[12px] font-semibold text-[#111111] truncate">
                              {product.name}
                            </p>
                            <p className="text-[11px] text-[#555555] tabular-nums">
                              {formatPrice(product.priceUsd, currency, false)}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              ) : (
                <>
                  {/* Trending Quick Searches */}
                  <div className="pt-6 pb-8">
                    <h3 className="text-[12px] font-semibold text-[#111111] mb-4">
                      {isAr ? 'الأكثر بحثاً' : 'Trending'}
                    </h3>
                    <ul className="space-y-3.5">
                      {TRENDING_QUERIES.map((term) => (
                        <li key={term}>
                          <button
                            type="button"
                            onClick={() => handleTrendingClick(term)}
                            className="text-[13px] text-[#111111] hover:underline underline-offset-4 cursor-pointer"
                          >
                            {term}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Popular Products / Recently Viewed Tabs */}
                  <div className="pt-2">
                    <div className="flex items-center gap-6 border-b border-[#EBEBEB] pb-2.5">
                      <button
                        type="button"
                        onClick={() => {
                          setActiveTab('popular');
                          setCarouselOffset(0);
                        }}
                        className={`text-[12px] pb-2.5 -mb-[11px] border-b-2 transition-colors cursor-pointer ${
                          activeTab === 'popular'
                            ? 'border-[#111111] font-semibold text-[#111111]'
                            : 'border-transparent text-[#666666] hover:text-[#111111]'
                        }`}
                      >
                        {isAr ? 'الأكثر طلباً' : 'Best Sellers'}
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setActiveTab('recent');
                          setCarouselOffset(0);
                        }}
                        className={`text-[12px] pb-2.5 -mb-[11px] border-b-2 transition-colors cursor-pointer ${
                          activeTab === 'recent'
                            ? 'border-[#111111] font-semibold text-[#111111]'
                            : 'border-transparent text-[#666666] hover:text-[#111111]'
                        }`}
                      >
                        {isAr ? 'شاهدت مؤخراً' : 'Recently Viewed'}
                      </button>
                    </div>

                    {/* Horizontal 3-up Mini Strip */}
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.div
                        key={`${activeTab}-${carouselOffset}`}
                        initial={{ opacity: 0, x: 16 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -16 }}
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                        className="mt-4 grid grid-cols-3 gap-2"
                      >
                        {visibleSlice.map((product) => {
                          const imgProps = getVanceProductImageProps(product.id, product.image);
                          return (
                            <button
                              key={product.id}
                              type="button"
                              onClick={() => {
                                onClose();
                                onSelectProduct(product);
                              }}
                              className="text-left group cursor-pointer"
                            >
                              <div className="aspect-[3/4] bg-[#F5F5F5] overflow-hidden">
                                <img
                                  src={product.image}
                                  alt={product.name}
                                  style={imgProps.style}
                                  className={`w-full h-full transition-transform duration-300 group-hover:scale-105 ${imgProps.className}`}
                                />
                              </div>
                              <p className="mt-2 text-[11px] font-semibold text-[#111111] truncate">
                                {product.name}
                              </p>
                              <p className="text-[11px] text-[#333333] tabular-nums">
                                {formatPrice(product.priceUsd, currency, false)}
                              </p>
                            </button>
                          );
                        })}
                      </motion.div>
                    </AnimatePresence>

                    {/* Modern Circular Slider Navigation Arrows */}
                    <div className="mt-4 flex items-center justify-end gap-2">
                      <motion.button
                        type="button"
                        aria-label="Previous suggestions"
                        whileHover={carouselOffset > 0 ? { scale: 1.07 } : undefined}
                        whileTap={carouselOffset > 0 ? { scale: 0.92 } : undefined}
                        disabled={carouselOffset === 0}
                        onClick={() => setCarouselOffset((prev) => Math.max(0, prev - 1))}
                        className="w-8 h-8 rounded-full border border-[#E5E5E5] bg-white text-[#111111] hover:bg-[#111111] hover:text-white hover:border-[#111111] disabled:opacity-35 disabled:hover:bg-white disabled:hover:text-[#111111] disabled:hover:border-[#E5E5E5] flex items-center justify-center transition-colors cursor-pointer disabled:cursor-default"
                      >
                        <ArrowLeft className={`w-3.5 h-3.5 stroke-[1.75] ${isAr ? 'rotate-180' : ''}`} />
                      </motion.button>
                      <motion.button
                        type="button"
                        aria-label="Next suggestions"
                        whileHover={carouselOffset < maxOffset ? { scale: 1.07 } : undefined}
                        whileTap={carouselOffset < maxOffset ? { scale: 0.92 } : undefined}
                        disabled={carouselOffset >= maxOffset}
                        onClick={() => setCarouselOffset((prev) => Math.min(maxOffset, prev + 1))}
                        className="w-8 h-8 rounded-full border border-[#E5E5E5] bg-white text-[#111111] hover:bg-[#111111] hover:text-white hover:border-[#111111] disabled:opacity-35 disabled:hover:bg-white disabled:hover:text-[#111111] disabled:hover:border-[#E5E5E5] flex items-center justify-center transition-colors cursor-pointer disabled:cursor-default"
                      >
                        <ArrowRight className={`w-3.5 h-3.5 stroke-[1.75] ${isAr ? 'rotate-180' : ''}`} />
                      </motion.button>
                    </div>
                  </div>
                </>
              )}
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
