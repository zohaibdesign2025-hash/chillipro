import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Bookmark } from 'lucide-react';
import { Product, CurrencyConfig, formatPrice } from '../data/catalog';
import { BrandTheme } from '../data/absoluteCollagenCatalog';
import { getVanceProductImageProps } from '../data/vanceCatalog';

interface SavedDrawerProps {
  brandTheme?: BrandTheme;
  open: boolean;
  savedProducts: Product[];
  currency: CurrencyConfig;
  onClose: () => void;
  onRemoveSaved: (productId: string) => void;
  onOpenProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

export const SavedDrawer: React.FC<SavedDrawerProps> = ({
  brandTheme = 'kora',
  open,
  savedProducts,
  currency,
  onClose,
  onRemoveSaved,
  onOpenProduct,
  onAddToCart,
}) => {
  const isAc = brandTheme === 'absolutecollagen';
  const isKaleido = brandTheme === 'kaleido';
  const isVance = brandTheme === 'vance' || brandTheme === 'kora';
  const isPureVance = brandTheme === 'vance';
  const showDecimals = true;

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
            aria-label="Saved pieces"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
            className={`text-[#000000] w-full max-w-[460px] h-full flex flex-col justify-between shadow-2xl ${
              isAc || isKaleido || isPureVance ? 'bg-[#FFFFFF]' : 'bg-[#FBF7EF]'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-5 border-b border-[#D7D4CF] flex items-center justify-between">
              <h2
                className={`text-[18px] ${
                  isAc
                    ? 'font-serif-editorial italic text-[#111111]'
                    : isKaleido
                    ? 'font-serif-editorial text-[#1C1B19]'
                    : isPureVance
                    ? 'font-semibold tracking-[0.01em] text-[#111111]'
                    : 'font-normal tracking-[-0.01em] text-[#262525]'
                }`}
              >
                {isAc
                  ? `Saved formulas (${savedProducts.length})`
                  : isVance
                  ? `Wishlist (${savedProducts.length})`
                  : isKaleido
                  ? `Saved jewellery (${savedProducts.length})`
                  : `Saved sauces (${savedProducts.length})`}
              </h2>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close saved drawer"
                className="p-1 text-[#5C5951] hover:text-[#000000] cursor-pointer"
              >
                <X className="w-5 h-5 stroke-[1.5]" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-6">
              {savedProducts.length === 0 ? (
                <div className="py-12 space-y-3 text-center">
                  <Bookmark className="w-6 h-6 mx-auto text-[#848484] stroke-[1.25]" />
                  <p className="text-[15px] text-[#262525]">
                    {isAc
                      ? 'No saved formulas yet'
                      : isVance
                      ? 'Your Wishlist is currently empty'
                      : 'No saved sauces yet'}
                  </p>
                  <p className="text-[13px] text-[#5C5951] max-w-xs mx-auto leading-[1.6]">
                    {isVance
                      ? 'Bookmark any hot sauce, Wanaseh chili olives jar, or chilli paste to save your favorite prescriptions.'
                      : isKaleido
                      ? 'Bookmark huggies, waterproof chains, and solitaire shades to build your everyday jewellery stack.'
                      : 'Bookmark liquid shots, collagen powders, and skincare duos to compare daily doses later.'}
                  </p>
                </div>
              ) : (
                <div className="divide-y divide-[#D7D4CF]">
                  {savedProducts.map((product) => (
                    <div key={product.id} className="py-5 flex gap-4">
                      <button
                        type="button"
                        onClick={() => {
                          onOpenProduct(product);
                          onClose();
                        }}
                        className={`w-24 h-24 shrink-0 p-2 flex items-center justify-center overflow-hidden cursor-pointer ${
                          isAc ? 'bg-[#F4F4F4]' : isPureVance ? 'bg-[#EAEAEA]' : isKaleido ? 'bg-[#F5F3EE]' : 'bg-[#F3F0EA]'
                        }`}
                      >
                        {(() => {
                          const imgProps = isVance
                            ? getVanceProductImageProps(product.id, product.image)
                            : { className: 'object-contain', style: undefined };
                          return (
                            <img
                              src={product.image}
                              alt={product.name}
                              referrerPolicy="no-referrer"
                              style={imgProps.style}
                              className={`w-full h-full ${imgProps.className}`}
                            />
                          );
                        })()}
                      </button>

                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <button
                              type="button"
                              onClick={() => {
                                onOpenProduct(product);
                                onClose();
                              }}
                              className="text-[14px] text-[#262525] hover:underline text-left cursor-pointer"
                            >
                              {product.name}
                            </button>
                            <p className="text-[11px] uppercase tracking-[0.05em] text-[#5C5951] mt-0.5">
                              {product.collection}
                            </p>
                          </div>
                          <span className="text-[13px] tabular-nums text-[#262525] font-semibold">
                            {formatPrice(product.priceUsd, currency, showDecimals)}
                          </span>
                        </div>

                        <div className="flex items-center justify-between pt-3">
                          <button
                            type="button"
                            onClick={() => {
                              onAddToCart(product);
                              onClose();
                            }}
                            className={`px-4 py-1.5 text-[10px] uppercase tracking-[0.06em] font-semibold transition-colors cursor-pointer ${
                              isAc
                                ? 'rounded-full bg-[#F7E500] text-[#000000] border border-[#000000] hover:bg-[#000000] hover:text-[#F7E500]'
                                : isPureVance
                                ? 'rounded-none bg-[#D7191F] text-white hover:bg-[#9E0F14]'
                                : isKaleido
                                ? 'rounded-full bg-[#1C1B19] text-white hover:bg-[#B69156]'
                                : 'rounded-full bg-[#D7191F] text-[#FFF8F2] hover:bg-[#9E0F14]'
                            }`}
                          >
                            {isAc || isKaleido || isVance ? 'ADD TO BAG' : 'ADD TO CART'}
                          </button>
                          <button
                            type="button"
                            onClick={() => onRemoveSaved(product.id)}
                            className="text-[10px] uppercase tracking-[0.06em] text-[#5C5951] hover:text-[#000000] cursor-pointer"
                          >
                            REMOVE
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

