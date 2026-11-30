import React, { useEffect, useMemo, useState } from 'react';
import { ChevronDown, X } from 'lucide-react';
import {
  Product,
  CollectionCategory,
  CurrencyConfig,
} from '../../data/catalog';
import {
  VANCE_COLLECTION_META,
  VANCE_PRODUCT_META,
} from '../../data/vanceCatalog';
import {
  VanceFilterDrawer,
  VanceFilterState,
  EMPTY_VANCE_FILTERS,
} from './VanceFilterDrawer';
import { VanceProductCard } from './VanceProductCard';
import { VanceExclusiveServices } from './VanceExclusiveServices';
import { VanceFooter } from './VanceFooter';

interface VanceCollectionPageProps {
  category: CollectionCategory;
  products: Product[];
  currency: CurrencyConfig;
  lang?: 'en' | 'ar';
  savedIds: string[];
  onToggleSave: (productId: string) => void;
  onSelectProduct: (product: Product, swatchName?: string) => void;
  onSelectCategory: (cat: CollectionCategory) => void;
  onAddToCart: (
    product: Product,
    intensityName: string,
    sizeName: string,
    quantity?: number
  ) => void;
  onExpressCheckout: (
    product: Product,
    intensityName: string,
    sizeName: string
  ) => void;
  onOpenModal: (modal: 'trade' | 'account' | 'materials') => void;
}

type SortKey = 'featured' | 'price-asc' | 'price-desc' | 'newest';

function deriveInitialFiltersFromCategory(cat: CollectionCategory): VanceFilterState {
  if (cat === 'Bean bags') {
    return { ...EMPTY_VANCE_FILTERS, intensities: ['Extreme', 'Madness'] };
  }
  if (cat === 'Hammocks') {
    return { ...EMPTY_VANCE_FILTERS, intensities: ['Mild'] };
  }
  if (cat === 'Loungers & Daybeds') {
    return { ...EMPTY_VANCE_FILTERS, categories: ['Hot Sauces'] };
  }
  if (cat === 'Outdoor lounge chairs') {
    return { ...EMPTY_VANCE_FILTERS, categories: ['Achar'] };
  }
  if (cat === 'Ottomans & footstools') {
    return { ...EMPTY_VANCE_FILTERS, categories: ['Mabooch'] };
  }
  if (cat === 'Side Tables') {
    return { ...EMPTY_VANCE_FILTERS, categories: ['Spices'] };
  }
  return EMPTY_VANCE_FILTERS;
}

function applyVanceFilters(list: Product[], filters: VanceFilterState): Product[] {
  return list.filter((item) => {
    const meta = VANCE_PRODUCT_META[item.id];
    if (!meta) return true;
    if (filters.categories.length > 0 && !filters.categories.includes(meta.filterCategory)) {
      return false;
    }
    if (
      filters.sizes.length > 0 &&
      !filters.sizes.some((sz) => meta.sizes.includes(sz))
    ) {
      return false;
    }
    if (
      filters.intensities.length > 0 &&
      !filters.intensities.includes(meta.intensity)
    ) {
      return false;
    }
    return true;
  });
}

export const VanceCollectionPage: React.FC<VanceCollectionPageProps> = ({
  category,
  products,
  currency,
  lang = 'en',
  savedIds,
  onToggleSave,
  onSelectProduct,
  onSelectCategory,
  onAddToCart,
  onExpressCheckout,
  onOpenModal,
}) => {
  const isAr = lang === 'ar';
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [appliedFilters, setAppliedFilters] = useState<VanceFilterState>(() =>
    deriveInitialFiltersFromCategory(category)
  );
  const [draftFilters, setDraftFilters] = useState<VanceFilterState>(() =>
    deriveInitialFiltersFromCategory(category)
  );
  const [sortBy, setSortBy] = useState<SortKey>('featured');

  useEffect(() => {
    const next = deriveInitialFiltersFromCategory(category);
    setAppliedFilters(next);
    setDraftFilters(next);
  }, [category]);

  const draftMatchCount = useMemo(
    () => applyVanceFilters(products, draftFilters).length,
    [products, draftFilters]
  );

  const filteredAndSorted = useMemo(() => {
    const base = applyVanceFilters(products, appliedFilters);
    if (sortBy === 'price-asc') {
      return [...base].sort((a, b) => a.priceUsd - b.priceUsd);
    }
    if (sortBy === 'price-desc') {
      return [...base].sort((a, b) => b.priceUsd - a.priceUsd);
    }
    if (sortBy === 'newest') {
      return [...base].reverse();
    }
    return base;
  }, [products, appliedFilters, sortBy]);

  const activeFilterCount =
    appliedFilters.categories.length +
    appliedFilters.sizes.length +
    appliedFilters.intensities.length;

  const metaHeading = VANCE_COLLECTION_META[category] || VANCE_COLLECTION_META.All;

  const openFilterAt = (section?: string) => {
    setDraftFilters(appliedFilters);
    setDrawerOpen(true);
    if (section) {
      setTimeout(() => {
        document.getElementById(section)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 260);
    }
  };

  return (
    <div className="bg-[#FFFFFF] text-[#111111] min-h-screen">
      {/* Page Title */}
      <div className="py-6 md:py-7 px-5 text-center border-b border-[#EFEFEF] space-y-1.5">
        <h1 className="text-[18px] md:text-[22px] font-semibold tracking-[0.01em] text-[#111111]">
          {metaHeading.title}
        </h1>
        <p className="text-[12px] md:text-[13px] text-[#555555] max-w-[680px] mx-auto">
          {metaHeading.description}
        </p>
      </div>

      {/* Category Quick Tabs Bar + Filter Toolbar */}
      <div className="sticky top-[86px] md:top-[90px] z-30 bg-[#FFFFFF] border-b border-[#ECECEC] px-3 sm:px-4 md:px-7 py-2.5 sm:py-3 flex flex-wrap items-center justify-between gap-2.5 sm:gap-3">
        <div className="flex items-center gap-4 md:gap-6 overflow-x-auto no-scrollbar text-[12px]">
          <button
            type="button"
            onClick={() => openFilterAt()}
            className="font-semibold text-[#111111] hover:text-[#D7191F] shrink-0 cursor-pointer"
          >
            {isAr ? 'تصفية' : 'Filter by'}
            {activeFilterCount > 0 ? ` (${activeFilterCount})` : ''}
          </button>
          <button
            type="button"
            onClick={() => onSelectCategory('All')}
            className={`shrink-0 cursor-pointer ${
              category === 'All' && activeFilterCount === 0
                ? 'font-semibold text-[#D7191F] underline underline-offset-4'
                : 'text-[#333333] hover:text-[#111111]'
            }`}
          >
            {isAr ? 'الكل' : 'All'}
          </button>
          <button
            type="button"
            onClick={() => onSelectCategory('Loungers & Daybeds')}
            className={`shrink-0 cursor-pointer ${
              category === 'Loungers & Daybeds'
                ? 'font-semibold text-[#D7191F] underline underline-offset-4'
                : 'text-[#333333] hover:text-[#111111]'
            }`}
          >
            {isAr ? 'الصلصات الحارة (15)' : 'Hot Sauces (15)'}
          </button>
          <button
            type="button"
            onClick={() => onSelectCategory('Ottomans & footstools')}
            className={`shrink-0 cursor-pointer ${
              category === 'Ottomans & footstools'
                ? 'font-semibold text-[#D7191F] underline underline-offset-4'
                : 'text-[#333333] hover:text-[#111111]'
            }`}
          >
            {isAr ? 'المعبوج' : 'Mabooch'}
          </button>
          <button
            type="button"
            onClick={() => onSelectCategory('Side Tables')}
            className={`shrink-0 cursor-pointer ${
              category === 'Side Tables'
                ? 'font-semibold text-[#D7191F] underline underline-offset-4'
                : 'text-[#333333] hover:text-[#111111]'
            }`}
          >
            {isAr ? 'التوابل' : 'Spices'}
          </button>
          <button
            type="button"
            onClick={() => onSelectCategory('Outdoor lounge chairs')}
            className={`shrink-0 cursor-pointer ${
              category === 'Outdoor lounge chairs'
                ? 'font-semibold text-[#D7191F] underline underline-offset-4'
                : 'text-[#333333] hover:text-[#111111]'
            }`}
          >
            {isAr ? 'الأجار' : 'Achar'}
          </button>
          <button
            type="button"
            onClick={() => openFilterAt('mv-filter-intensity')}
            className="hidden md:inline-block text-[#333333] hover:text-[#111111] shrink-0 cursor-pointer"
          >
            {isAr ? 'درجة الحرارة' : 'Intensity'}
          </button>
          <button
            type="button"
            onClick={() => openFilterAt('mv-filter-size')}
            className="hidden md:inline-block text-[#333333] hover:text-[#111111] shrink-0 cursor-pointer"
          >
            {isAr ? 'الحجم' : 'Size'}
          </button>

          {activeFilterCount > 0 && (
            <button
              type="button"
              onClick={() => {
                setAppliedFilters(EMPTY_VANCE_FILTERS);
                setDraftFilters(EMPTY_VANCE_FILTERS);
                onSelectCategory('All');
              }}
              className="inline-flex items-center gap-1 text-[11px] text-[#767676] hover:text-[#111111] shrink-0 cursor-pointer"
            >
              <X className="w-3 h-3" />
              <span>{isAr ? 'مسح' : 'Clear'}</span>
            </button>
          )}
        </div>

        <div className="flex items-center gap-5 shrink-0 text-[12px]">
          <span className="text-[#666666] tabular-nums hidden sm:inline">
            {filteredAndSorted.length} {isAr ? 'منتج' : 'Products'}
          </span>

          <div className="relative inline-flex items-center">
            <select
              aria-label="Sort collection products"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortKey)}
              className="appearance-none bg-transparent pr-4 font-semibold text-[#111111] text-[12px] outline-none cursor-pointer"
            >
              <option value="featured">{isAr ? 'ترتيب حسب' : 'Sort By'}</option>
              <option value="price-asc">{isAr ? 'السعر: الأقل أولاً' : 'Price: Low to High'}</option>
              <option value="price-desc">{isAr ? 'السعر: الأعلى أولاً' : 'Price: High to Low'}</option>
              <option value="newest">{isAr ? 'الأحدث' : 'Newest Arrivals'}</option>
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-[#111111] pointer-events-none absolute right-0" />
          </div>
        </div>
      </div>

      {/* Main 4-Col Desktop / 2-Col Mobile Grid */}
      <div className="py-2 bg-white">
        {filteredAndSorted.length === 0 ? (
          <div className="py-24 px-6 text-center space-y-4">
            <p className="text-[15px] text-[#111111]">
              {isAr
                ? 'لا توجد منتجات مطابقة للتصفية المختارة.'
                : 'No Dr. Chilli products matched your selected filters.'}
            </p>
            <button
              type="button"
              onClick={() => {
                setAppliedFilters(EMPTY_VANCE_FILTERS);
                setDraftFilters(EMPTY_VANCE_FILTERS);
                onSelectCategory('All');
              }}
              className="px-6 py-3 bg-[#141010] text-white text-[11px] font-semibold uppercase tracking-[0.08em] cursor-pointer"
            >
              {isAr ? 'عرض جميع المنتجات' : 'VIEW ALL PRODUCTS'}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-1.5 sm:gap-1 bg-white px-1.5 sm:px-0.5">
            {filteredAndSorted.map((product) => (
              <VanceProductCard
                key={product.id}
                product={product}
                currency={currency}
                lang={lang}
                isSaved={savedIds.includes(product.id)}
                onToggleSave={onToggleSave}
                onSelectProduct={onSelectProduct}
                onAddToCart={onAddToCart}
                onExpressCheckout={onExpressCheckout}
              />
            ))}
          </div>
        )}
      </div>

      <VanceExclusiveServices lang={lang} onOpenModal={onOpenModal} />
      <VanceFooter lang={lang} onSelectCategory={onSelectCategory} onOpenModal={onOpenModal} />

      <VanceFilterDrawer
        open={drawerOpen}
        lang={lang}
        draftFilters={draftFilters}
        matchingCount={draftMatchCount}
        onChangeDraft={setDraftFilters}
        onClearAll={() => {
          setDraftFilters(EMPTY_VANCE_FILTERS);
        }}
        onApply={() => {
          setAppliedFilters(draftFilters);
          setDrawerOpen(false);
        }}
        onClose={() => setDrawerOpen(false)}
      />
    </div>
  );
};
