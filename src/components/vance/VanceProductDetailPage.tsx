import React, { useEffect, useState } from 'react';
import {
  Heart,
  ChevronRight,
  ChevronLeft,
  ChevronDown,
  ShoppingBag,
  Zap,
} from 'lucide-react';
import {
  Product,
  CollectionCategory,
  CurrencyConfig,
  formatPrice,
} from '../../data/catalog';
import {
  VANCE_PRODUCT_META,
  DR_CHILLI_SIZES,
  DR_CHILLI_INTENSITIES,
  VanceIntensity,
  getVanceProductImageProps,
} from '../../data/vanceCatalog';
import { VANCE_EDITORIAL_VISUALS } from '../../data/vanceVisuals';
import { VanceExclusiveServices } from './VanceExclusiveServices';
import { VanceFooter } from './VanceFooter';

interface VanceProductDetailPageProps {
  product: Product;
  products: Product[];
  initialSwatchName?: string;
  currency: CurrencyConfig;
  lang?: 'en' | 'ar';
  savedIds: string[];
  recentlyViewedIds: string[];
  onToggleSave: (productId: string) => void;
  onAddToCart: (
    product: Product,
    swatchName: string,
    variantName: string,
    quantity: number
  ) => void;
  onExpressCheckout: (
    product: Product,
    swatchName: string,
    variantName: string
  ) => void;
  onSelectProduct: (product: Product, swatchName?: string) => void;
  onSelectCollection: (cat: CollectionCategory) => void;
  onOpenModal: (modal: 'trade' | 'account' | 'materials') => void;
}

export const VanceProductDetailPage: React.FC<VanceProductDetailPageProps> = ({
  product,
  products,
  initialSwatchName,
  currency,
  lang = 'en',
  savedIds,
  recentlyViewedIds,
  onToggleSave,
  onAddToCart,
  onExpressCheckout,
  onSelectProduct,
  onSelectCollection,
  onOpenModal,
}) => {
  const isAr = lang === 'ar';
  const meta = VANCE_PRODUCT_META[product.id];
  const defaultIntensity: VanceIntensity =
    (DR_CHILLI_INTENSITIES.find((i) => i === initialSwatchName) as VanceIntensity | undefined) ||
    meta?.intensity ||
    'Hot';

  const [selectedIntensity, setSelectedIntensity] =
    useState<VanceIntensity>(defaultIntensity);
  const [selectedSize, setSelectedSize] = useState<string>(
    DR_CHILLI_SIZES.includes('150 ml') ? '150 ml' : DR_CHILLI_SIZES[0]
  );
  const [expandedRow, setExpandedRow] = useState<string | null>(null);
  const [recTab, setRecTab] = useState<'like' | 'recent'>('like');
  const [recOffset, setRecOffset] = useState(0);
  const [mobileSlide, setMobileSlide] = useState(0);

  useEffect(() => {
    const nextIntensity: VanceIntensity =
      (DR_CHILLI_INTENSITIES.find((i) => i === initialSwatchName) as VanceIntensity | undefined) ||
      VANCE_PRODUCT_META[product.id]?.intensity ||
      'Hot';
    setSelectedIntensity(nextIntensity);
    setSelectedSize('150 ml');
    setExpandedRow(null);
    setMobileSlide(0);
  }, [product, initialSwatchName]);

  const gallery = meta?.galleryImages || product.gallery || [product.image];
  const isSaved = savedIds.includes(product.id);
  const heatDots =
    selectedIntensity === 'Mild'
      ? 2
      : selectedIntensity === 'Hot'
      ? 3
      : selectedIntensity === 'Extreme'
      ? 4
      : 5;

  const compareAtUsd = meta?.compareAtPriceUsd;
  const hasOffer = Boolean(compareAtUsd && compareAtUsd > product.priceUsd);
  const discountPct =
    hasOffer && compareAtUsd
      ? Math.round(((compareAtUsd - product.priceUsd) / compareAtUsd) * 100)
      : 0;

  const infoRows = [
    {
      key: 'details',
      title: isAr ? 'المكونات والتفاصيل' : 'Ingredients & Product Details',
      body: `${product.description} Crafted from ${product.materials.join(' · ')}. Available in 90 ml, 150 ml & 250 ml.`,
    },
    {
      key: 'heat',
      title: isAr ? 'درجة الحرارة والنكهة' : 'Intensity & Flavor Profile',
      body: `Selected intensity: ${selectedIntensity} (${heatDots}/5 heat). Balanced with real chillies so heat never hides flavor.`,
    },
    {
      key: 'pairings',
      title: isAr ? 'أفكار للتقديم والوصفات' : 'Pair It With & Serving Ideas',
      body: 'Ideal over charcoal-grilled chicken, shawarma wraps, crispy breakfast eggs, machboos, and warm mezze platters.',
    },
    {
      key: 'delivery',
      title: isAr ? 'التوصيل في البحرين' : 'Bahrain Local Delivery',
      body: 'Same-day and next-day courier delivery across Manama, Riffa, Muharraq, Saar, Amwaj & all of Bahrain.',
    },
    {
      key: 'contact',
      title: isAr ? 'تواصل معنا' : 'Contact Dr. Chilli',
      body: isAr
        ? 'للاستفسارات، توريد المطاعم، أو طلبات الهدايا: hello@drchilli.bh · الموبايل: 37727227 973+ · الهاتف الثابت: 77989999 973+.'
        : 'Questions on wholesale or restaurant supply? Reach us at hello@drchilli.bh · Mobile: +973 37727227 · Landline: +973 77989999.',
    },
  ];

  const recommendationSource =
    recTab === 'recent'
      ? recentlyViewedIds
          .map((id) => products.find((p) => p.id === id))
          .filter((p): p is Product => Boolean(p))
          .filter((p) => p.id !== product.id)
      : products.filter((p) => p.id !== product.id);

  const fallbackList =
    recommendationSource.length > 0
      ? recommendationSource
      : products.filter((p) => p.id !== product.id);

  const maxOffset = Math.max(0, fallbackList.length - 4);
  const visibleRecs = fallbackList.slice(recOffset, recOffset + 4);

  return (
    <div className="bg-[#FFFFFF] text-[#111111]">
      {/* Breadcrumb Bar */}
      <nav
        aria-label="Breadcrumb"
        className="px-4 md:px-7 py-3 text-[11px] text-[#555555] flex items-center gap-2 border-b border-[#F2F2F2] overflow-x-auto no-scrollbar whitespace-nowrap"
      >
        <button
          type="button"
          onClick={() => onSelectCollection('All')}
          className="hover:text-[#111111] cursor-pointer"
        >
          {isAr ? 'الرئيسية' : 'Home'}
        </button>
        <span className="text-[#BBBBBB]">|</span>
        <button
          type="button"
          onClick={() => onSelectCollection('All')}
          className="hover:text-[#111111] cursor-pointer"
        >
          {isAr ? 'المتجر' : 'Shop'}
        </button>
        <span className="text-[#BBBBBB]">|</span>
        <button
          type="button"
          onClick={() => onSelectCollection(product.category)}
          className="hover:text-[#111111] cursor-pointer"
        >
          {product.collection}
        </button>
        <span className="text-[#BBBBBB]">|</span>
        <span className="text-[#111111] font-medium">
          {isAr && meta ? meta.arabicName : product.name}
        </span>
      </nav>

      {/* Main Two-Column PDP Showcase */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left: Vertical Stacked Studio Gallery on Desktop / Swipeable Strip on Mobile */}
        <div className="lg:col-span-6">
          <div className="hidden lg:flex flex-col gap-1 bg-white">
            {gallery.map((imgSrc, idx) => {
              const imgProps = getVanceProductImageProps(product.id, imgSrc);
              return (
                <div
                  key={`${product.id}-gal-${idx}`}
                  className="w-full bg-[#F5F5F5] aspect-[3/4] flex items-center justify-center overflow-hidden"
                >
                  <img
                    src={imgSrc}
                    alt={`${product.name} view ${idx + 1}`}
                    style={imgProps.style}
                    className={`w-full h-full ${imgProps.className}`}
                  />
                </div>
              );
            })}
          </div>

          <div className="lg:hidden relative bg-[#F5F5F5] aspect-[3/4] overflow-hidden">
            {(() => {
              const activeImg = gallery[mobileSlide % gallery.length];
              const imgProps = getVanceProductImageProps(product.id, activeImg);
              return (
                <img
                  src={activeImg}
                  alt={product.name}
                  style={imgProps.style}
                  className={`w-full h-full ${imgProps.className}`}
                />
              );
            })()}
            <div className="absolute bottom-3 left-0 right-0 flex items-center justify-center gap-1.5">
              {gallery.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  aria-label={`View angle ${idx + 1}`}
                  onClick={() => setMobileSlide(idx)}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    mobileSlide === idx ? 'w-5 bg-[#111111]' : 'w-1.5 bg-black/25'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Right: Sticky Purchase Module */}
        <div className="lg:col-span-6 px-4 sm:px-8 lg:px-16 py-5 sm:py-6 lg:py-8">
          <div className="lg:sticky lg:top-[104px] max-w-[500px] mx-auto space-y-5">
            {/* Ribbon Tag & 5-Dot Intensity Meter */}
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                {(hasOffer || meta?.ribbonTag || meta?.statusTag) && (
                  <span className="inline-block bg-[#D7191F] text-white text-[10px] font-bold uppercase px-2.5 py-1 tracking-[0.06em]">
                    {hasOffer
                      ? isAr
                        ? `عرض خاص -${discountPct}%`
                        : `SPECIAL OFFER · -${discountPct}%`
                      : meta?.ribbonTag || meta?.statusTag}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-1.5" aria-label={`Intensity ${selectedIntensity}`}>
                <span className="text-[10px] font-semibold uppercase tracking-[0.06em] text-[#555555] mr-1">
                  {selectedIntensity}
                </span>
                {[1, 2, 3, 4, 5].map((dot) => (
                  <span
                    key={dot}
                    className={`w-2 h-2 rounded-full ${
                      dot <= heatDots
                        ? selectedIntensity === 'Madness'
                          ? 'bg-[#141010]'
                          : selectedIntensity === 'Extreme'
                          ? 'bg-[#FF5A1F]'
                          : selectedIntensity === 'Mild'
                          ? 'bg-[#C9A24B]'
                          : 'bg-[#D7191F]'
                        : 'bg-[#DCDCDC]'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Title, Larger Price & Special Offer Pricing */}
            <div className="space-y-1.5">
              <div className="flex items-start justify-between gap-4">
                <h1 className="text-[22px] md:text-[25px] font-semibold tracking-[0.01em] text-[#111111] leading-snug">
                  {product.name}
                  {meta ? ` · ${meta.arabicName}` : ''}
                </h1>
                <button
                  type="button"
                  onClick={() => onToggleSave(product.id)}
                  aria-label={isSaved ? 'Remove from wishlist' : 'Add to wishlist'}
                  className="p-1.5 text-[#111111] hover:text-[#D7191F] cursor-pointer"
                >
                  <Heart
                    className={`w-5 h-5 stroke-[1.6] ${
                      isSaved ? 'fill-[#D7191F] text-[#D7191F]' : ''
                    }`}
                  />
                </button>
              </div>
              <p className="text-[13px] text-[#555555]">
                {isAr && meta ? meta.subtitleAr : meta?.subtitle || product.collection}
              </p>

              {/* Larger Price Display */}
              <div className="flex items-baseline gap-3 pt-1">
                <span className="text-[22px] md:text-[24px] font-bold text-[#D7191F] tabular-nums">
                  {formatPrice(product.priceUsd, currency, false)}
                </span>
                {hasOffer && compareAtUsd && (
                  <>
                    <span className="text-[15px] text-[#888888] line-through tabular-nums">
                      {formatPrice(compareAtUsd, currency, false)}
                    </span>
                    <span className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#D7191F]">
                      {isAr ? `وفر ${discountPct}%` : `SAVE ${discountPct}%`}
                    </span>
                  </>
                )}
              </div>
            </div>

            {/* SIZE Selector: 90 ml / 150 ml / 250 ml */}
            <div className="pt-2 space-y-2.5">
              <div className="flex items-center justify-between text-[12px]">
                <span className="font-bold uppercase tracking-[0.06em] text-[#111111]">
                  {isAr ? 'الحجم' : 'SIZE'}
                </span>
                <span className="text-[#555555] font-medium">{selectedSize}</span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {DR_CHILLI_SIZES.map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setSelectedSize(sz)}
                    className={`h-[42px] text-[13px] border transition-colors cursor-pointer ${
                      selectedSize === sz
                        ? 'border-[#141010] bg-[#141010] text-white font-semibold'
                        : 'border-[#DCDCDC] bg-white text-[#111111] hover:border-[#141010]'
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>

            {/* INTENSITY Selector: Mild / Hot / Extreme / Madness */}
            <div className="pt-1 space-y-2.5">
              <div className="flex items-center justify-between text-[12px]">
                <span className="font-bold uppercase tracking-[0.06em] text-[#111111]">
                  {isAr ? 'درجة الحرارة' : 'INTENSITY'}
                </span>
                <span className="text-[#D7191F] font-semibold">{selectedIntensity}</span>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {DR_CHILLI_INTENSITIES.map((level) => {
                  const active = selectedIntensity === level;
                  return (
                    <button
                      key={level}
                      type="button"
                      onClick={() => setSelectedIntensity(level)}
                      className={`h-[42px] text-[12px] border transition-colors cursor-pointer ${
                        active
                          ? level === 'Madness'
                            ? 'border-[#141010] bg-[#141010] text-[#FF5A1F] font-bold'
                            : level === 'Extreme'
                            ? 'border-[#FF5A1F] bg-[#FF5A1F] text-white font-bold'
                            : level === 'Mild'
                            ? 'border-[#C9A24B] bg-[#C9A24B] text-[#141010] font-bold'
                            : 'border-[#D7191F] bg-[#D7191F] text-white font-bold'
                          : 'border-[#DCDCDC] bg-white text-[#111111] hover:border-[#141010]'
                      }`}
                    >
                      {level}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quick Buy & Add to Cart CTAs */}
            <div className="space-y-2.5 pt-2">
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() =>
                    onAddToCart(product, selectedIntensity, selectedSize, 1)
                  }
                  className="h-[48px] bg-[#D7191F] text-white text-[12px] font-bold uppercase tracking-[0.08em] hover:bg-[#9E0F14] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4 stroke-[1.8]" />
                  <span>{isAr ? 'أضف إلى السلة' : 'ADD TO CART'}</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onExpressCheckout(product, selectedIntensity, selectedSize)
                  }
                  className="h-[48px] bg-[#141010] text-white text-[12px] font-bold uppercase tracking-[0.08em] hover:bg-[#333333] transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Zap className="w-4 h-4" />
                  <span>{isAr ? 'شراء سريع' : 'BUY NOW'}</span>
                </button>
              </div>
              <p className="text-center text-[11px] text-[#555555]">
                {isAr
                  ? 'توصيل سريع إلى جميع مناطق البحرين.'
                  : 'Fast local delivery across Bahrain · Small-batch crafted.'}
              </p>
            </div>

            {/* Expandable Info Rows */}
            <div className="pt-2 divide-y divide-[#EFEFEF] border-t border-b border-[#EFEFEF]">
              {infoRows.map((row) => {
                const isOpen = expandedRow === row.key;
                return (
                  <div key={row.key}>
                    <button
                      type="button"
                      onClick={() => setExpandedRow(isOpen ? null : row.key)}
                      className="w-full py-3 flex items-center justify-between text-left text-[12px] text-[#111111] hover:opacity-75 cursor-pointer"
                    >
                      <span>{row.title}</span>
                      {isOpen ? (
                        <ChevronDown className="w-3.5 h-3.5 stroke-[1.5]" />
                      ) : (
                        <ChevronRight className={`w-3.5 h-3.5 stroke-[1.5] ${isAr ? 'rotate-180' : ''}`} />
                      )}
                    </button>
                    {isOpen && (
                      <p className="pb-3 text-[12px] leading-[1.6] text-[#555555]">
                        {row.body}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Embedded "Pair It With / Recently viewed" Mini Grid */}
            <div className="pt-2">
              <div className="flex items-center gap-6 border-b border-[#EFEFEF] pb-2">
                <button
                  type="button"
                  onClick={() => {
                    setRecTab('like');
                    setRecOffset(0);
                  }}
                  className={`text-[12px] pb-2 -mb-[9px] border-b-2 transition-colors cursor-pointer ${
                    recTab === 'like'
                      ? 'border-[#111111] font-semibold text-[#111111]'
                      : 'border-transparent text-[#666666] hover:text-[#111111]'
                  }`}
                >
                  {isAr ? 'قد يعجبك أيضاً' : 'Pair It With'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setRecTab('recent');
                    setRecOffset(0);
                  }}
                  className={`text-[12px] pb-2 -mb-[9px] border-b-2 transition-colors cursor-pointer ${
                    recTab === 'recent'
                      ? 'border-[#111111] font-semibold text-[#111111]'
                      : 'border-transparent text-[#666666] hover:text-[#111111]'
                  }`}
                >
                  {isAr ? 'شاهدت مؤخراً' : 'Recently viewed'}
                </button>
              </div>

              <div className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-1.5">
                {visibleRecs.map((item) => {
                  const recImgProps = getVanceProductImageProps(item.id, item.image);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() =>
                        onSelectProduct(
                          item,
                          VANCE_PRODUCT_META[item.id]?.intensity || 'Hot'
                        )
                      }
                      className="text-left group cursor-pointer"
                    >
                      <div className="aspect-[3/4] bg-[#F5F5F5] overflow-hidden">
                        <img
                          src={item.image}
                          alt={item.name}
                          style={recImgProps.style}
                          className={`w-full h-full transition-transform duration-300 ${recImgProps.className}`}
                        />
                      </div>
                      <p className="mt-1.5 text-[11px] font-semibold text-[#111111] truncate">
                        {item.name}
                      </p>
                      <p className="text-[12px] font-bold text-[#D7191F] tabular-nums">
                        {formatPrice(item.priceUsd, currency, false)}
                      </p>
                    </button>
                  );
                })}
              </div>

              <div className="mt-3 flex items-center justify-end gap-4">
                <button
                  type="button"
                  aria-label="Previous recommendations"
                  disabled={recOffset === 0}
                  onClick={() => setRecOffset((prev) => Math.max(0, prev - 1))}
                  className="p-0.5 text-[#111111] disabled:text-[#CCCCCC] cursor-pointer disabled:cursor-default"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  aria-label="Next recommendations"
                  disabled={recOffset >= maxOffset}
                  onClick={() => setRecOffset((prev) => Math.min(maxOffset, prev + 1))}
                  className="p-0.5 text-[#111111] disabled:text-[#CCCCCC] cursor-pointer disabled:cursor-default"
                >
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Below Fold: "Discover More" 2-Banner Showcase */}
      <section className="pt-10 sm:pt-14 pb-2 bg-white">
        <h2 className="text-center text-[13px] font-semibold tracking-[0.02em] text-[#111111] mb-4">
          {isAr ? 'اكتشف المزيد' : 'Discover More'}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-1 md:gap-0">
          <button
            type="button"
            onClick={() => onSelectCollection('Loungers & Daybeds')}
            className="relative aspect-[16/10] sm:aspect-[4/3] w-full overflow-hidden bg-[#141010] group cursor-pointer"
          >
            <img
              src={VANCE_EDITORIAL_VISUALS.edHotSaucesFort}
              alt="Shop Hot Sauces"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <span className="absolute bottom-4 sm:bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap text-[#111111] bg-white/95 px-3 py-1.5 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.08em] underline underline-offset-4">
              {isAr ? 'تسوّق الصلصات الحارة (١٥)' : 'SHOP HOT SAUCES (15)'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => onSelectCollection('Outdoor lounge chairs')}
            className="relative aspect-[16/10] sm:aspect-[4/3] w-full overflow-hidden bg-[#D5CDC1] group cursor-pointer"
          >
            <img
              src={VANCE_EDITORIAL_VISUALS.edChiliOlives}
              alt="Shop Achar"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <span className="absolute bottom-4 sm:bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap text-white bg-black/70 px-3 py-1.5 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.08em] underline underline-offset-4">
              {isAr ? 'تسوّق الأجار والمخللات' : 'SHOP ACHAR'}
            </span>
          </button>
        </div>
      </section>

      <VanceExclusiveServices lang={lang} onOpenModal={onOpenModal} />
      <VanceFooter lang={lang} onSelectCategory={onSelectCollection} onOpenModal={onOpenModal} />
    </div>
  );
};
