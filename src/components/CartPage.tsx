import React from 'react';
import { Plus, Minus, ArrowRight } from 'lucide-react';
import { CartItem } from './CartDrawer';
import {
  CurrencyConfig,
  Product,
  PRODUCTS,
  CollectionCategory,
  formatPrice,
} from '../data/catalog';
import { BrandTheme } from '../data/absoluteCollagenCatalog';
import { getVanceProductImageProps } from '../data/vanceCatalog';

interface CartPageProps {
  brandTheme?: BrandTheme;
  products?: Product[];
  items: CartItem[];
  orderNote: string;
  onChangeOrderNote: (note: string) => void;
  currency: CurrencyConfig;
  onUpdateQuantity: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onQuickAddCompanion: (product: Product) => void;
  onProceedToCheckout: () => void;
  onNavigateCollection: (cat: CollectionCategory) => void;
}

export const CartPage: React.FC<CartPageProps> = ({
  brandTheme = 'kora',
  products = PRODUCTS,
  items,
  orderNote,
  onChangeOrderNote,
  currency,
  onUpdateQuantity,
  onRemoveItem,
  onQuickAddCompanion,
  onProceedToCheckout,
  onNavigateCollection,
}) => {
  const isAc = brandTheme === 'absolutecollagen';
  const isKaleido = brandTheme === 'kaleido';
  const isVance = brandTheme === 'vance';
  const showDecimals = true;
  const subtotalUsd = items.reduce(
    (sum, item) => sum + item.product.priceUsd * item.quantity,
    0
  );

  const companionItems = products
    .filter((p) => p.category === 'Side Tables' || p.category === 'Accessories' || p.category === 'Outdoor lounge chairs')
    .slice(0, 3);

  return (
    <div
      className={`min-h-screen text-[#000000] pb-24 ${
        isAc || isKaleido || isVance ? 'bg-[#FFFFFF] pt-10 md:pt-14' : 'bg-[#FBF7EF] pt-10 md:pt-14'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-8">
        <div className="flex items-end justify-between border-b border-[#D7D4CF] pb-6 mb-10">
          <h1
            className={`text-[36px] md:text-[44px] ${
              isAc
                ? 'font-serif-editorial italic text-[#111111]'
                : isKaleido
                ? 'font-serif-editorial text-[#1C1B19]'
                : isVance
                ? 'font-semibold tracking-[-0.01em] text-[#111111]'
                : 'font-normal tracking-[-0.025em] text-[#262525]'
            }`}
          >
            Your bag
          </h1>
          <button
            type="button"
            onClick={() => onNavigateCollection('All')}
            className="text-[11px] uppercase tracking-[0.07em] text-[#5C5951] hover:text-[#D7191F] cursor-pointer"
          >
            CONTINUE SHOPPING
          </button>
        </div>

        {items.length === 0 ? (
          <div className={`py-16 text-center space-y-5 ${isAc ? 'bg-[#F4F4F4]' : isVance ? 'bg-[#F7F7F7]' : isKaleido ? 'bg-[#F5F3EE]' : 'bg-[#F3F0EA]'}`}>
            <p className="text-[18px] text-[#262525]">
              Your bag is empty.
            </p>
            <button
              type="button"
              onClick={() => onNavigateCollection('All')}
              className={`px-8 py-3 text-[10px] uppercase tracking-[0.08em] font-semibold cursor-pointer ${
                isAc
                  ? 'rounded-full bg-[#F7E500] text-[#000000] border border-[#000000]'
                  : isVance
                  ? 'rounded-none bg-[#D7191F] text-white hover:bg-[#9E0F14]'
                  : isKaleido
                  ? 'rounded-full bg-[#1C1B19] text-white hover:bg-[#B69156]'
                  : 'rounded-full bg-[#D7191F] text-[#FFF8F2] hover:bg-[#9E0F14]'
              }`}
            >
              EXPLORE HOT SAUCES
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-8 divide-y divide-[#D7D4CF]">
              {items.map((item) => {
                const subText = item.product.collection;

                return (
                  <div
                    key={item.key}
                    className="py-6 first:pt-0 flex flex-col sm:flex-row gap-6 items-start sm:items-center"
                  >
                    <div className={`w-28 h-28 shrink-0 p-2 flex items-center justify-center overflow-hidden ${isAc ? 'bg-[#F4F4F4]' : isVance ? 'bg-[#EAEAEA]' : isKaleido ? 'bg-[#F5F3EE]' : 'bg-[#F3F0EA]'}`}>
                      {(() => {
                        const imgProps = getVanceProductImageProps(item.product.id, item.product.image);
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

                    <div className="flex-1 min-w-0 space-y-1">
                      <h2 className="text-[18px] font-normal text-[#262525]">
                        {item.product.name}
                      </h2>
                      <p className="text-[12px] text-[#5C5951]">
                        {subText} · Intensity: {item.swatchName} · Size: {item.variantName}
                      </p>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.key)}
                        className="pt-2 text-[10px] uppercase tracking-[0.07em] text-[#5C5951] hover:text-[#000000] cursor-pointer"
                      >
                        REMOVE
                      </button>
                    </div>

                    <div className="flex items-center gap-8 self-end sm:self-center">
                      <div className="inline-flex items-center gap-4 border border-[#D7D4CF] px-3 py-1.5">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.key, -1)}
                          aria-label="Decrease quantity"
                          className="text-[#5C5951] hover:text-[#000000] cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="text-[13px] tabular-nums min-w-[16px] text-center">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.key, 1)}
                          aria-label="Increase quantity"
                          className="text-[#5C5951] hover:text-[#000000] cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <span className="text-[16px] tabular-nums min-w-[84px] text-right font-medium">
                        {formatPrice(item.product.priceUsd * item.quantity, currency, showDecimals)}
                      </span>
                    </div>
                  </div>
                );
              })}

              <div className="pt-8 space-y-2">
                <label className="block text-[10px] uppercase tracking-[0.07em] text-[#5C5951]">
                  ORDER NOTE / DELIVERY INSTRUCTIONS
                </label>
                <textarea
                  rows={3}
                  value={orderNote}
                  onChange={(e) => onChangeOrderNote(e.target.value)}
                  placeholder={
                    isVance
                      ? 'Add Bahrain delivery notes, spice gift message, or gate instructions...'
                      : isKaleido
                      ? 'Add complimentary gift message or boutique pickup preference...'
                      : isAc
                      ? 'Add gift note or letterbox delivery instructions...'
                      : 'Add gate code, terrace access notes, or preferred delivery schedule...'
                  }
                  className={`w-full p-4 border border-[#D7D4CF] text-[13px] focus:outline-none focus:border-[#000000] ${
                    isAc ? 'bg-[#F4F4F4]' : isVance ? 'bg-[#FFFFFF]' : isKaleido ? 'bg-[#F5F3EE]' : 'bg-[#F3F0EA]'
                  }`}
                />
              </div>
            </div>

            <div className={`lg:col-span-4 p-7 space-y-6 ${isAc ? 'bg-[#F4F4F4]' : isVance ? 'bg-[#F7F7F7]' : isKaleido ? 'bg-[#FAF8F5]' : 'bg-[#F3F0EA]'}`}>
              <h2 className="text-[18px] font-normal text-[#262525]">
                Order Summary
              </h2>

              <div className="space-y-3 text-[13px] border-t border-b border-[#D7D4CF] py-5">
                <div className="flex justify-between">
                  <span className="text-[#5C5951]">Subtotal</span>
                  <span className="tabular-nums font-medium">
                    {formatPrice(subtotalUsd, currency, showDecimals)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#5C5951]">Delivery</span>
                  <span className="text-[#5C5951]">
                    Fast local Bahrain delivery
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={onProceedToCheckout}
                className={`w-full py-4 text-[11px] uppercase tracking-[0.08em] font-bold transition-colors inline-flex items-center justify-center gap-2 cursor-pointer ${
                  isAc
                    ? 'rounded-full bg-[#F7E500] text-[#000000] border border-[#000000] hover:bg-[#000000] hover:text-[#F7E500]'
                    : isVance
                    ? 'rounded-none bg-[#D7191F] text-white hover:bg-[#9E0F14]'
                    : isKaleido
                    ? 'rounded-full bg-[#1C1B19] text-white hover:bg-[#B69156]'
                    : 'rounded-full bg-[#D7191F] text-[#FFF8F2] hover:bg-[#9E0F14]'
                }`}
              >
                <span>CHECKOUT – {formatPrice(subtotalUsd, currency, showDecimals)}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <p className="text-[11px] text-[#5C5951] leading-[1.6]">
                Small-batch crafted in Bahrain with real chillies and bold spices. Delivered fresh across the Kingdom.
              </p>
            </div>
          </div>
        )}

        <div className="mt-20 pt-12 border-t border-[#D7D4CF]">
          <h3 className="text-[22px] font-normal text-[#262525] mb-6">
            Often paired with
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {companionItems.map((comp) => (
              <div
                key={comp.id}
                className={`p-5 flex items-center gap-4 ${isAc ? 'bg-[#F4F4F4]' : isVance ? 'bg-[#EAEAEA]' : isKaleido ? 'bg-[#F5F3EE]' : 'bg-[#F3F0EA]'}`}
              >
                <div className="w-20 h-20 bg-white shrink-0 p-1.5 flex items-center justify-center overflow-hidden">
                  {(() => {
                    const compProps = getVanceProductImageProps(comp.id, comp.image);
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
                <div className="flex-1 min-w-0 space-y-1">
                  <p className="text-[14px] text-[#262525] truncate">{comp.name}</p>
                  <p className="text-[13px] text-[#5C5951] tabular-nums">
                    {formatPrice(comp.priceUsd, currency, showDecimals)}
                  </p>
                  <button
                    type="button"
                    onClick={() => onQuickAddCompanion(comp)}
                    className="pt-1 text-[10px] uppercase tracking-[0.07em] underline text-[#262525] cursor-pointer"
                  >
                    ADD TO CART
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
