import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Plus, Minus } from 'lucide-react';
import {
  Product,
  CurrencyConfig,
  PRODUCTS,
  CollectionCategory,
  formatPrice,
} from '../data/catalog';
import { BrandTheme } from '../data/absoluteCollagenCatalog';
import { getVanceProductImageProps } from '../data/vanceCatalog';

export interface CartItem {
  key: string;
  product: Product;
  swatchName: string;
  variantName: string;
  quantity: number;
}

interface CartDrawerProps {
  brandTheme?: BrandTheme;
  products?: Product[];
  open: boolean;
  items: CartItem[];
  currency: CurrencyConfig;
  onClose: () => void;
  onUpdateQuantity: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onQuickAddCompanion: (product: Product) => void;
  onViewCartPage: () => void;
  onProceedToCheckout: () => void;
  onNavigateCollection: (cat: CollectionCategory) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  brandTheme = 'kora',
  products = PRODUCTS,
  open,
  items,
  currency,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onQuickAddCompanion,
  onViewCartPage,
  onProceedToCheckout,
  onNavigateCollection,
}) => {
  const isAc = brandTheme === 'absolutecollagen';
  const isKaleido = brandTheme === 'kaleido';
  const isVance = brandTheme === 'vance' || brandTheme === 'kora';
  const isPureVance = brandTheme === 'vance';
  const showDecimals = true;
  const [confidenceOpen, setConfidenceOpen] = useState(false);

  const subtotalUsd = items.reduce(
    (sum, item) => sum + item.product.priceUsd * item.quantity,
    0
  );
  // Kaleido Free Jewellery Box milestone ~S$80 (~$59.7 USD)
  const kaleidoGiftTargetUsd = 59.7;
  const kaleidoProgressPct = Math.min(100, Math.round((subtotalUsd / kaleidoGiftTargetUsd) * 100));

  const pairedIds = Array.from(
    new Set(items.flatMap((i) => i.product.pairsWithIds))
  ).filter((id) => !items.some((i) => i.product.id === id));

  const companionItems = (
    pairedIds.length > 0
      ? pairedIds.map((id) => products.find((p) => p.id === id)).filter((p): p is Product => Boolean(p))
      : products.slice(0, 2)
  ).slice(0, 2);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-50 bg-black/45 flex justify-end"
          onClick={onClose}
        >
          <motion.aside
            aria-label="Shopping cart"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
            className={`text-[#000000] w-full max-w-[460px] h-full flex flex-col justify-between shadow-2xl ${
              isAc || isKaleido || isPureVance ? 'bg-[#FFFFFF]' : 'bg-[#FBF7EF]'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-[#D7D4CF] flex items-center justify-between">
              <h2
                className={`text-[18px] ${
                  isAc
                    ? 'font-serif-editorial italic text-[#111111]'
                    : isKaleido
                    ? 'font-serif-editorial text-[#1C1B19]'
                    : isVance
                    ? 'font-semibold tracking-[0.01em] text-[#111111]'
                    : 'font-normal tracking-[-0.01em] text-[#262525]'
                }`}
              >
                {isAc || isKaleido || isVance ? 'Your bag' : 'Your cart'}
              </h2>
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onViewCartPage();
                  }}
                  className="text-[10px] uppercase tracking-[0.07em] text-[#262525] hover:opacity-70 cursor-pointer"
                >
                  {isAc || isKaleido || isVance ? 'VIEW BAG' : 'VIEW CART'}
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close cart drawer"
                  className="p-1 text-[#5C5951] hover:text-[#000000] cursor-pointer"
                >
                  <X className="w-5 h-5 stroke-[1.5]" />
                </button>
              </div>
            </div>

            {/* Kaleido Milestone Progress Bar */}
            {isKaleido && (
              <div className="px-6 py-3 bg-[#FAF8F5] border-b border-[#E3DED5] space-y-1.5">
                <p className="text-[11px] text-[#1C1B19] font-medium">
                  {subtotalUsd >= kaleidoGiftTargetUsd
                    ? 'Unlocked: Free Local Delivery + Complimentary Linen Jewellery Box!'
                    : `Add ${formatPrice(
                        Math.max(0, kaleidoGiftTargetUsd - subtotalUsd),
                        currency,
                        true
                      )} more for a complimentary Travel Jewellery Box`}
                </p>
                <div className="w-full h-1.5 bg-[#E3DED5] overflow-hidden">
                  <div
                    className="h-full bg-[#B69156] transition-all duration-300"
                    style={{ width: `${kaleidoProgressPct}%` }}
                  />
                </div>
              </div>
            )}

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto px-6 py-6 flex flex-col justify-between gap-8">
              {items.length === 0 ? (
                <div className="space-y-6 py-4">
                  <p className="text-[15px] text-[#5C5951]">
                    {isAc || isKaleido || isVance ? 'Your bag is currently empty.' : 'Your cart is currently empty.'}
                  </p>
                  <div className="pt-4 border-t border-[#D7D4CF] space-y-3">
                    <p className="text-[10px] uppercase tracking-[0.07em] font-medium text-[#5C5951]">
                      EXPLORE COLLECTIONS
                    </p>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => {
                          onNavigateCollection(
                            isVance ? 'Loungers & Daybeds' : isKaleido ? 'Bean bags' : isAc ? 'Bean bags' : 'Loungers & Daybeds'
                          );
                          onClose();
                        }}
                        className={`p-4 text-left text-[13px] transition-colors cursor-pointer ${
                          isAc
                            ? 'bg-[#F4F4F4] hover:bg-[#F7E500]'
                            : isVance
                            ? 'bg-[#EAEAEA] hover:bg-[#DCDCDC]'
                            : isKaleido
                            ? 'bg-[#F5F3EE] hover:bg-[#EBE6DC]'
                            : 'bg-[#F3F0EA] hover:bg-[#EFEBE5]'
                        }`}
                      >
                        {isVance ? 'Hot Sauces (15)' : isKaleido ? 'Earrings & Huggies' : isAc ? 'Liquid Collagen' : 'Daybeds & Loungers'}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          onNavigateCollection(
                            isVance ? 'Ottomans & footstools' : isKaleido ? 'Ottomans & footstools' : isAc ? 'Hammocks' : 'Bean bags'
                          );
                          onClose();
                        }}
                        className={`p-4 text-left text-[13px] transition-colors cursor-pointer ${
                          isAc
                            ? 'bg-[#F4F4F4] hover:bg-[#F7E500]'
                            : isVance
                            ? 'bg-[#EAEAEA] hover:bg-[#DCDCDC]'
                            : isKaleido
                            ? 'bg-[#F5F3EE] hover:bg-[#EBE6DC]'
                            : 'bg-[#F3F0EA] hover:bg-[#EFEBE5]'
                        }`}
                      >
                        {isVance ? 'Mabooch & Achar' : isKaleido ? 'Waterproof PVD' : isAc ? 'Powder Collagen' : 'Outdoor bean bags'}
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="divide-y divide-[#D7D4CF]">
                  {items.map((item) => {
                    const swatchObj = item.product.swatches.find(
                      (s) => s.name === item.swatchName
                    );
                    const subLabel = isAc || isKaleido || isVance
                      ? item.product.collection
                      : swatchObj?.mill === 'Source'
                      ? 'Source by Sunbrella'
                      : 'Ostuni by Mokum';

                    return (
                      <div key={item.key} className="py-5 first:pt-0 flex gap-4">
                        <div
                          className={`w-24 h-24 shrink-0 p-2 flex items-center justify-center overflow-hidden ${
                            isAc ? 'bg-[#F4F4F4]' : isVance ? 'bg-[#EAEAEA]' : isKaleido ? 'bg-[#F5F3EE]' : 'bg-[#F3F0EA]'
                          }`}
                        >
                          {(() => {
                            const imgProps = isVance
                              ? getVanceProductImageProps(item.product.id, item.product.image)
                              : { className: 'object-contain', style: undefined };
                            return (
                              <img
                                src={item.product.image}
                                alt={item.product.name}
                                referrerPolicy="no-referrer"
                                style={imgProps.style}
                                className={`w-full h-full ${imgProps.className}`}
                              />
                            );
                          })()}
                        </div>

                        <div className="flex-1 min-w-0 flex flex-col justify-between">
                          <div>
                            <div className="flex items-start justify-between gap-2">
                              <h3 className="text-[14px] font-medium text-[#111111] truncate">
                                {item.product.name}
                              </h3>
                              <span className="text-[14px] font-semibold text-[#D7191F] tabular-nums shrink-0">
                                {formatPrice(item.product.priceUsd * item.quantity, currency, showDecimals)}
                              </span>
                            </div>
                            <div className="mt-1 space-y-0.5 text-[11px] text-[#5C5951]">
                              <p>{subLabel}</p>
                              <p>Intensity: {item.swatchName}</p>
                              <p>Size: {item.variantName}</p>
                            </div>
                          </div>

                          <div className="pt-3 flex items-center justify-between">
                            <div className="inline-flex items-center gap-3 text-[12px]">
                              <button
                                type="button"
                                onClick={() => onUpdateQuantity(item.key, -1)}
                                aria-label="Decrease quantity"
                                className="p-1 text-[#5C5951] hover:text-[#000000] cursor-pointer"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="tabular-nums min-w-[14px] text-center">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => onUpdateQuantity(item.key, 1)}
                                aria-label="Increase quantity"
                                className="p-1 text-[#5C5951] hover:text-[#000000] cursor-pointer"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>

                            <button
                              type="button"
                              onClick={() => onRemoveItem(item.key)}
                              className="text-[10px] uppercase tracking-[0.06em] text-[#5C5951] hover:text-[#000000] cursor-pointer"
                            >
                              REMOVE
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Often paired with */}
              {companionItems.length > 0 && (
                <div className="space-y-3 pt-2">
                  <h3 className="text-[15px] font-normal text-[#262525]">
                    Often paired with
                  </h3>
                  <div className="grid grid-cols-2 gap-2.5">
                    {companionItems.map((comp) => (
                      <div
                        key={comp.id}
                        className={`p-3 flex items-center gap-3 ${isAc ? 'bg-[#F4F4F4]' : 'bg-[#F3F0EA]'}`}
                      >
                        <div className="w-14 h-14 bg-white/80 shrink-0 p-1 flex items-center justify-center overflow-hidden">
                          {(() => {
                            const compProps = isVance
                              ? getVanceProductImageProps(comp.id, comp.image)
                              : { className: 'object-contain', style: undefined };
                            return (
                              <img
                                src={comp.image}
                                alt={comp.name}
                                referrerPolicy="no-referrer"
                                style={compProps.style}
                                className={`w-full h-full ${compProps.className}`}
                              />
                            );
                          })()}
                        </div>
                        <div className="min-w-0 flex-1 space-y-1">
                          <p className="text-[11px] font-medium text-[#111111] truncate">
                            {comp.name}
                          </p>
                          <p className="text-[11px] text-[#5C5951] tabular-nums">
                            {formatPrice(comp.priceUsd, currency, showDecimals)}
                          </p>
                          <button
                            type="button"
                            onClick={() => onQuickAddCompanion(comp)}
                            className="pt-1 block text-[9px] uppercase tracking-[0.06em] font-semibold text-[#111111] hover:underline cursor-pointer"
                          >
                            ADD TO BAG
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Sticky Drawer Footer */}
            <div className={`border-t border-[#D7D4CF] ${isAc ? 'bg-[#F4F4F4]' : isVance ? 'bg-[#F7F7F7]' : isKaleido ? 'bg-[#FAF8F5]' : 'bg-[#EFEBE5]'}`}>
              <div className="px-6 py-4 border-b border-[#D7D4CF]">
                <button
                  type="button"
                  onClick={() => setConfidenceOpen((prev) => !prev)}
                  className="w-full flex items-center justify-between text-left text-[13px] text-[#262525] cursor-pointer"
                >
                  <span>
                    {isVance
                      ? 'Small-Batch Bahrain Craft & Fast Delivery'
                      : isKaleido
                      ? 'Hypoallergenic & Sensitive-Skin Friendly'
                      : isAc
                      ? 'Clinically proven. Flexible subscription.'
                      : 'Enduring design. Backed with confidence.'}
                  </span>
                  {confidenceOpen ? (
                    <Minus className="w-4 h-4 text-[#5C5951]" />
                  ) : (
                    <Plus className="w-4 h-4 text-[#5C5951]" />
                  )}
                </button>
                {confidenceOpen && (
                  <p className="mt-2.5 text-[12px] leading-[1.55] text-[#5C5951]">
                    {isVance
                  ? 'Every Dr. Chilli bottle and jar is crafted in small batches in Bahrain with 100% real chillies and delivered fast across the Kingdom (+973 37727227 | +973 77989999).'
                      : isKaleido
                      ? 'Nickel-safe 18K gold plating and 316L waterproof PVD steel crafted for sensitive skin. Free Singapore delivery above S$30.'
                      : isAc
                      ? 'Backed by a 130-woman clinical trial. Subscribers save 25% automatically with pause or cancel anytime, plus complimentary UK delivery.'
                      : 'Small-batch Bahraini hot sauces delivered fresh.'}
                  </p>
                )}
              </div>

              <div className="px-6 py-5 space-y-3">
                {items.length > 0 ? (
                  <>
                    <button
                      type="button"
                      onClick={onProceedToCheckout}
                      className={`w-full py-3.5 text-[10px] uppercase tracking-[0.08em] font-bold transition-colors tabular-nums cursor-pointer ${
                        isAc
                          ? 'rounded-full bg-[#F7E500] text-[#000000] border border-[#000000] hover:bg-[#000000] hover:text-[#F7E500]'
                          : isPureVance
                          ? 'rounded-none bg-[#D7191F] text-white hover:bg-[#9E0F14]'
                          : isKaleido
                          ? 'rounded-full bg-[#1C1B19] text-white hover:bg-[#B69156]'
                          : 'rounded-full bg-[#D7191F] text-[#FFF8F2] hover:bg-[#9E0F14]'
                      }`}
                    >
                      CHECKOUT – {formatPrice(subtotalUsd, currency, showDecimals)}
                    </button>
                    <p className="text-center text-[11px] text-[#5C5951]">
                      {isVance
                        ? 'Fast local delivery across Bahrain'
                        : isKaleido
                        ? 'Free local Singapore delivery over S$30'
                        : isAc
                        ? 'Complimentary UK delivery included'
                        : 'Fast local delivery across Bahrain'}
                    </p>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      onNavigateCollection('All');
                      onClose();
                    }}
                    className={`w-full py-3.5 text-[10px] uppercase tracking-[0.08em] font-bold transition-colors cursor-pointer ${
                      isAc
                        ? 'rounded-full bg-[#F7E500] text-[#000000] border border-[#000000] hover:bg-[#000000] hover:text-[#F7E500]'
                        : isPureVance
                        ? 'rounded-none bg-[#D7191F] text-white hover:bg-[#9E0F14]'
                        : isKaleido
                        ? 'rounded-full bg-[#1C1B19] text-white hover:bg-[#B69156]'
                        : 'rounded-full bg-[#D7191F] text-[#FFF8F2] hover:bg-[#9E0F14]'
                    }`}
                  >
                    {isVance
                      ? 'SHOP THE COLLECTION'
                      : isKaleido
                      ? 'SHOP ALL JEWELLERY'
                      : isAc
                      ? 'SHOP ALL COLLAGEN'
                      : 'SHOP ALL PIECES'}
                  </button>
                )}
              </div>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
