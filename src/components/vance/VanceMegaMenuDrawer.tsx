import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronRight, ChevronLeft, ArrowRight, MapPin } from 'lucide-react';
import {
  CollectionCategory,
  CurrencyConfig,
  Product,
  formatPrice,
} from '../../data/catalog';
import {
  VANCE_PRODUCT_META,
  VanceFilterCategory,
  VanceIntensity,
  getVanceProductImageProps,
} from '../../data/vanceCatalog';
import { DrChilliLogo } from './DrChilliLogo';

interface VanceMegaMenuDrawerProps {
  open: boolean;
  lang?: 'en' | 'ar';
  products: Product[];
  currency: CurrencyConfig;
  onClose: () => void;
  onNavigateCollection: (cat: CollectionCategory) => void;
  onSelectProduct: (product: Product) => void;
  onOpenAppointment: () => void;
}

type MenuCategoryKey = 'all' | 'sauces' | 'mabooch' | 'spices' | 'achar';

interface RealCategoryDef {
  key: MenuCategoryKey;
  label: string;
  labelAr: string;
  filterCategory?: VanceFilterCategory;
  collectionCat: CollectionCategory;
}

const REAL_CATEGORIES: RealCategoryDef[] = [
  {
    key: 'sauces',
    label: 'Hot Sauces',
    labelAr: 'الصلصات الحارة',
    filterCategory: 'Hot Sauces',
    collectionCat: 'Loungers & Daybeds',
  },
  {
    key: 'mabooch',
    label: 'Mabooch',
    labelAr: 'المعبوج',
    filterCategory: 'Mabooch',
    collectionCat: 'Ottomans & footstools',
  },
  {
    key: 'spices',
    label: 'Spices',
    labelAr: 'التوابل والبهارات',
    filterCategory: 'Spices',
    collectionCat: 'Side Tables',
  },
  {
    key: 'achar',
    label: 'Achar',
    labelAr: 'الأجار والمخللات',
    filterCategory: 'Achar',
    collectionCat: 'Outdoor lounge chairs',
  },
  {
    key: 'all',
    label: 'All Products',
    labelAr: 'جميع المنتجات',
    collectionCat: 'All',
  },
];

const INTENSITY_COLOR: Record<VanceIntensity, string> = {
  Mild: '#C9A24B',
  Hot: '#D7191F',
  Extreme: '#FF5A1F',
  Madness: '#141010',
};

export const VanceMegaMenuDrawer: React.FC<VanceMegaMenuDrawerProps> = ({
  open,
  lang = 'en',
  products,
  currency,
  onClose,
  onNavigateCollection,
  onSelectProduct,
  onOpenAppointment,
}) => {
  const isAr = lang === 'ar';
  const [activeKey, setActiveKey] = useState<MenuCategoryKey>('sauces');
  const [mobileSubView, setMobileSubView] = useState(false);

  const categoryCounts = useMemo(() => {
    const counts: Record<MenuCategoryKey, number> = {
      all: products.length,
      sauces: 0,
      mabooch: 0,
      spices: 0,
      achar: 0,
    };
    for (const p of products) {
      const cat = VANCE_PRODUCT_META[p.id]?.filterCategory;
      if (cat === 'Hot Sauces') counts.sauces += 1;
      else if (cat === 'Mabooch') counts.mabooch += 1;
      else if (cat === 'Spices') counts.spices += 1;
      else if (cat === 'Achar') counts.achar += 1;
    }
    return counts;
  }, [products]);

  const activeCategory = useMemo(
    () => REAL_CATEGORIES.find((c) => c.key === activeKey) || REAL_CATEGORIES[0],
    [activeKey]
  );

  const activeProducts = useMemo(() => {
    if (!activeCategory.filterCategory) return products;
    return products.filter(
      (p) => VANCE_PRODUCT_META[p.id]?.filterCategory === activeCategory.filterCategory
    );
  }, [products, activeCategory]);

  const handleClose = () => {
    setMobileSubView(false);
    onClose();
  };

  const handleCategoryClick = (item: RealCategoryDef) => {
    setActiveKey(item.key);
    if (typeof window !== 'undefined' && window.innerWidth < 768) {
      setMobileSubView(true);
      return;
    }
    handleClose();
    onNavigateCollection(item.collectionCat);
  };

  const handleViewAllCategory = () => {
    handleClose();
    onNavigateCollection(activeCategory.collectionCat);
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
          onClick={handleClose}
        >
          <motion.aside
            aria-label="Navigation menu"
            dir={isAr ? 'rtl' : 'ltr'}
            initial={{ x: isAr ? '100%' : '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: isAr ? '100%' : '-100%' }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="bg-[#FFFFFF] text-[#141010] w-full md:w-[680px] h-full flex shadow-2xl overflow-hidden"
          >
            {/* Column 1: Real Categories */}
            <div
              className={`w-full md:w-[270px] shrink-0 h-full border-r border-[#EAEAEA] flex flex-col justify-between ${
                mobileSubView ? 'hidden md:flex' : 'flex'
              }`}
            >
              <div>
                <div className="px-5 py-4 border-b border-[#EAEAEA] flex items-center justify-between">
                  <DrChilliLogo className="scale-[0.85] origin-left" />
                  <button
                    type="button"
                    onClick={handleClose}
                    aria-label="Close navigation menu"
                    className="p-1.5 text-[#141010] hover:text-[#D7191F] transition-colors cursor-pointer"
                  >
                    <X className="w-5 h-5 stroke-[1.5]" />
                  </button>
                </div>

                <div className="px-5 pt-5 pb-2">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#7A7171]">
                    {isAr ? 'الأقسام' : 'Categories'}
                  </p>
                </div>

                <nav className="px-3 py-1 space-y-0.5">
                  {REAL_CATEGORIES.map((item) => {
                    const isActive = activeKey === item.key;
                    const count = categoryCounts[item.key];
                    return (
                      <button
                        key={item.key}
                        type="button"
                        onMouseEnter={() => setActiveKey(item.key)}
                        onFocus={() => setActiveKey(item.key)}
                        onClick={() => handleCategoryClick(item)}
                        className={`w-full flex items-center justify-between px-3 py-3 text-left text-[14px] rounded-[2px] transition-colors cursor-pointer ${
                          isActive
                            ? 'bg-[#F8F6F6] text-[#141010] font-semibold'
                            : 'text-[#141010] hover:bg-[#FAF9F9] font-normal'
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          {isActive && (
                            <span className="w-1.5 h-1.5 rounded-full bg-[#D7191F] shrink-0" />
                          )}
                          <span>{isAr ? item.labelAr : item.label}</span>
                        </span>

                        <span className="flex items-center gap-1.5 text-[12px] text-[#7A7171] font-normal tabular-nums">
                          <span>{count}</span>
                          <ChevronRight
                            className={`w-4 h-4 stroke-[1.5] transition-transform ${
                              isActive ? 'text-[#141010]' : 'text-[#A09898]'
                            } ${isAr ? 'rotate-180' : ''}`}
                          />
                        </span>
                      </button>
                    );
                  })}
                </nav>
              </div>

              {/* Clean Real Store Info Footer */}
              <div className="px-5 py-4 border-t border-[#EAEAEA] bg-[#FCFAFA]">
                <button
                  type="button"
                  onClick={() => {
                    handleClose();
                    onOpenAppointment();
                  }}
                  className="w-full flex items-center justify-between text-left text-[13px] font-medium text-[#141010] hover:text-[#D7191F] transition-colors cursor-pointer"
                >
                  <span className="inline-flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-[#D7191F] shrink-0" />
                    <span>{isAr ? 'نقاط البيع في البحرين' : 'Bahrain Stockists'}</span>
                  </span>
                  <ChevronRight className={`w-4 h-4 ${isAr ? 'rotate-180' : ''}`} />
                </button>
                <p className="mt-2 text-[11px] text-[#7A7171]">
                  {isAr ? 'للطلب السريع: ‎+973 37727227' : 'Direct Order: +973 37727227'}
                </p>
              </div>
            </div>

            {/* Column 2: Actual Products for Active Real Category */}
            <div
              className={`flex-1 h-full flex flex-col min-w-0 ${
                mobileSubView ? 'flex' : 'hidden md:flex'
              }`}
            >
              {/* Top Category Header */}
              <div className="px-6 py-4 border-b border-[#EAEAEA] flex items-center justify-between gap-3 shrink-0">
                <div className="flex items-center gap-2 min-w-0">
                  <button
                    type="button"
                    onClick={() => setMobileSubView(false)}
                    aria-label="Back to categories"
                    className="md:hidden p-1 -ml-1 text-[#141010] cursor-pointer"
                  >
                    <ChevronLeft className={`w-5 h-5 ${isAr ? 'rotate-180' : ''}`} />
                  </button>
                  <h2 className="text-[15px] font-semibold text-[#141010] truncate">
                    {isAr ? activeCategory.labelAr : activeCategory.label}
                  </h2>
                  <span className="text-[12px] text-[#7A7171] tabular-nums shrink-0">
                    ({activeProducts.length})
                  </span>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={handleViewAllCategory}
                    className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#D7191F] hover:underline underline-offset-4 cursor-pointer"
                  >
                    <span>{isAr ? 'عرض الكل' : 'Shop All'}</span>
                    <ArrowRight className={`w-3.5 h-3.5 ${isAr ? 'rotate-180' : ''}`} />
                  </button>
                  <button
                    type="button"
                    onClick={handleClose}
                    aria-label="Close navigation menu"
                    className="md:hidden p-1 text-[#141010]"
                  >
                    <X className="w-5 h-5 stroke-[1.5]" />
                  </button>
                </div>
              </div>

              {/* Actual Product List */}
              <div className="flex-1 overflow-y-auto px-5 py-3 divide-y divide-[#F2EFEF]">
                {activeProducts.map((product) => {
                  const meta = VANCE_PRODUCT_META[product.id];
                  const intensity = meta?.intensity || 'Hot';
                  const imgProps = getVanceProductImageProps(product.id, product.image);
                  return (
                    <button
                      key={product.id}
                      type="button"
                      onClick={() => {
                        handleClose();
                        onSelectProduct(product);
                      }}
                      className="w-full py-2.5 flex items-center gap-3.5 text-left group hover:bg-[#FAF9F9] px-2 -mx-2 rounded-[2px] transition-colors cursor-pointer"
                    >
                      <div className="w-11 h-11 shrink-0 bg-[#F7F6F5] overflow-hidden border border-[#EFECEC]">
                        <img
                          src={product.image}
                          alt={product.name}
                          style={imgProps.style}
                          className={`w-full h-full ${imgProps.className} transition-transform duration-300 group-hover:scale-105`}
                        />
                      </div>

                      <div className="flex-1 min-w-0">
                        <p className="text-[13px] font-medium text-[#141010] group-hover:text-[#D7191F] transition-colors truncate">
                          {isAr && meta?.arabicName ? meta.arabicName : product.name}
                        </p>
                        <div className="mt-0.5 flex items-center gap-2 text-[11px] text-[#7A7171]">
                          <span className="inline-flex items-center gap-1">
                            <span
                              className="w-1.5 h-1.5 rounded-full inline-block"
                              style={{ backgroundColor: INTENSITY_COLOR[intensity] }}
                            />
                            <span>{intensity}</span>
                          </span>
                          <span>·</span>
                          <span className="truncate">
                            {meta?.filterCategory || product.collection}
                          </span>
                        </div>
                      </div>

                      <span className="text-[12px] font-medium text-[#141010] tabular-nums shrink-0">
                        {formatPrice(product.priceUsd, currency)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
