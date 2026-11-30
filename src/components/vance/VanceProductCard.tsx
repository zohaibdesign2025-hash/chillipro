import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Heart, ShoppingBag, Plus, Check } from 'lucide-react';
import { Product, CurrencyConfig, formatPrice } from '../../data/catalog';
import { VANCE_PRODUCT_META, getVanceProductImageProps } from '../../data/vanceCatalog';

interface VanceProductCardProps {
  product: Product;
  currency: CurrencyConfig;
  lang?: 'en' | 'ar';
  isSaved?: boolean;
  onToggleSave?: (productId: string) => void;
  onSelectProduct: (product: Product, swatchName?: string) => void;
  onAddToCart: (
    product: Product,
    intensityName: string,
    sizeName: string,
    quantity?: number
  ) => void;
  onExpressCheckout?: (
    product: Product,
    intensityName: string,
    sizeName: string
  ) => void;
}

export const VanceProductCard: React.FC<VanceProductCardProps> = ({
  product,
  currency,
  lang = 'en',
  isSaved = false,
  onToggleSave,
  onSelectProduct,
  onAddToCart,
}) => {
  const isAr = lang === 'ar';
  const meta = VANCE_PRODUCT_META[product.id];
  const imgProps = getVanceProductImageProps(product.id, product.image);
  const [justAdded, setJustAdded] = useState(false);

  const defaultIntensity = meta?.intensity || 'Hot';
  const defaultSize = product.variants.includes('150 ml')
    ? '150 ml'
    : product.variants[0] || '150 ml';

  const compareAtUsd = meta?.compareAtPriceUsd;
  const hasOffer = Boolean(compareAtUsd && compareAtUsd > product.priceUsd);
  const discountPct =
    hasOffer && compareAtUsd
      ? Math.round(((compareAtUsd - product.priceUsd) / compareAtUsd) * 100)
      : 0;

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart(product, defaultIntensity, defaultSize, 1);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1200);
  };

  const ribbonLabel = hasOffer
    ? isAr
      ? `عرض خاص -${discountPct}%`
      : `SPECIAL OFFER · -${discountPct}%`
    : meta?.ribbonTag || meta?.statusTag;

  const intensityBadgeCls =
    defaultIntensity === 'Mild'
      ? 'bg-[#C9A24B] text-[#141010]'
      : defaultIntensity === 'Extreme'
      ? 'bg-[#FF5A1F] text-white'
      : defaultIntensity === 'Madness'
      ? 'bg-[#141010] text-[#FF5A1F]'
      : 'bg-[#D7191F] text-white';

  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="relative bg-[#FFFFFF] flex flex-col justify-between group overflow-hidden border border-[#EFEFEF] hover:border-[#D4D4D4] hover:shadow-[0_12px_28px_rgba(20,16,16,0.08)] transition-all duration-300"
    >
      {/* Product Image Container */}
      <div className="relative w-full aspect-[3/4] bg-[#FFFFFF] overflow-hidden">
        {/* Top-Left Ribbon / Tag & Top-Right Wishlist Heart */}
        <div className="absolute top-2 start-2 end-2 sm:top-2.5 sm:start-2.5 sm:end-2.5 flex items-start justify-between gap-1.5 z-10 pointer-events-none">
          {ribbonLabel ? (
            <span
              className={`px-1.5 sm:px-2 py-0.5 sm:py-1 text-[8px] sm:text-[10px] font-bold uppercase tracking-[0.05em] sm:tracking-[0.06em] shadow-xs ${
                hasOffer || meta?.isBestSeller
                  ? 'bg-[#D7191F] text-white'
                  : defaultIntensity === 'Madness'
                  ? 'bg-[#141010] text-[#FF5A1F]'
                  : 'bg-[#141010] text-white'
              }`}
            >
              {ribbonLabel}
            </span>
          ) : (
            <span />
          )}

          {onToggleSave && (
            <button
              type="button"
              aria-label={isSaved ? 'Remove from wishlist' : 'Save to wishlist'}
              onClick={(e) => {
                e.stopPropagation();
                onToggleSave(product.id);
              }}
              className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/90 hover:bg-white text-[#141010] hover:text-[#D7191F] flex items-center justify-center shadow-xs transition-all cursor-pointer pointer-events-auto ${
                isSaved ? 'opacity-100' : 'md:opacity-0 md:group-hover:opacity-100'
              }`}
            >
              <Heart
                className={`w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[1.6] ${
                  isSaved ? 'fill-[#D7191F] text-[#D7191F]' : ''
                }`}
              />
            </button>
          )}
        </div>

        {/* Clickable Product Image */}
        <button
          type="button"
          onClick={() => onSelectProduct(product, defaultIntensity)}
          className="w-full h-full block cursor-pointer"
        >
          <img
            src={product.image}
            alt={product.name}
            referrerPolicy="no-referrer"
            style={imgProps.style}
            className={`w-full h-full transition-transform duration-700 ease-out group-hover:scale-[1.05] ${imgProps.className}`}
          />
        </button>

        {/* Bottom Overlay Row Above the White Box: Labels Left + Modern Shopping Bag Icon Right */}
        <div className="absolute bottom-2 start-2 end-2 sm:bottom-3 sm:start-3 sm:end-3 z-20 flex items-end justify-between gap-1.5 sm:gap-2 pointer-events-none">
          {/* Labels Above the White Box */}
          <div className="flex flex-wrap items-center gap-1 sm:gap-1.5">
            <span
              className={`px-1.5 sm:px-2.5 py-0.5 sm:py-1 text-[8px] sm:text-[10px] font-bold uppercase tracking-[0.05em] sm:tracking-[0.07em] shadow-xs ${intensityBadgeCls}`}
            >
              {defaultIntensity}
            </span>
            <span className="px-1.5 sm:px-2 py-0.5 sm:py-1 text-[8px] sm:text-[10px] font-semibold uppercase tracking-[0.04em] sm:tracking-[0.05em] bg-white/95 text-[#141010] shadow-xs">
              {defaultSize}
            </span>
          </div>

          {/* Modern Shopping Bag Icon Button */}
          <motion.button
            type="button"
            whileHover={{ scale: 1.09 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleQuickAdd}
            aria-label={`Add ${product.name} to bag`}
            title={isAr ? 'أضف إلى الحقيبة' : 'Add to Bag'}
            className={`pointer-events-auto relative w-9 h-9 sm:w-11 sm:h-11 rounded-full flex items-center justify-center shadow-[0_6px_18px_rgba(0,0,0,0.2)] transition-colors duration-200 cursor-pointer shrink-0 ${
              justAdded
                ? 'bg-[#141010] text-white'
                : 'bg-white/95 backdrop-blur-sm text-[#141010] border border-black/10 hover:bg-[#D7191F] hover:text-white hover:border-[#D7191F] md:group-hover:bg-[#D7191F] md:group-hover:text-white md:group-hover:border-[#D7191F]'
            }`}
          >
            {justAdded ? (
              <Check className="w-4 h-4 sm:w-[18px] sm:h-[18px] stroke-[2.3]" />
            ) : (
              <>
                <ShoppingBag className="w-4 h-4 sm:w-[18px] sm:h-[18px] stroke-[1.8]" />
                <span className="absolute -top-0.5 -end-0.5 w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full bg-[#D7191F] text-white border border-white flex items-center justify-center group-hover:bg-[#141010] transition-colors">
                  <Plus className="w-2 h-2 sm:w-2.5 sm:h-2.5 stroke-[2.8]" />
                </span>
              </>
            )}
          </motion.button>
        </div>
      </div>

      {/* Increased White Box at the Bottom: Same Clean Layout (Name Left, Bigger Price & Offer Price Right) */}
      <button
        type="button"
        onClick={() => onSelectProduct(product, defaultIntensity)}
        className="w-full bg-[#FFFFFF] px-2.5 py-3 sm:px-4 sm:py-4 md:py-5 flex items-center justify-between gap-1.5 sm:gap-3 text-left border-t border-[#EFEFEF] cursor-pointer"
      >
        <span className="text-[12px] sm:text-[13px] md:text-[14px] font-semibold text-[#141010] group-hover:text-[#D7191F] transition-colors truncate">
          {isAr && meta ? meta.arabicName : product.name}
          {!isAr && meta && (
            <span className="hidden sm:inline">{` · ${meta.arabicName}`}</span>
          )}
        </span>

        <span className="flex items-baseline gap-1 sm:gap-2 shrink-0">
          {hasOffer && compareAtUsd && (
            <span className="text-[10px] sm:text-[12px] text-[#888888] line-through tabular-nums">
              {formatPrice(compareAtUsd, currency, false)}
            </span>
          )}
          <span
            className={`text-[13px] sm:text-[15px] md:text-[16px] font-bold tabular-nums ${
              hasOffer ? 'text-[#D7191F]' : 'text-[#141010]'
            }`}
          >
            {formatPrice(product.priceUsd, currency, false)}
          </span>
        </span>
      </button>
    </motion.article>
  );
};
