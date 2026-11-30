import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Home,
  LayoutGrid,
  Search,
  Bookmark,
  ShoppingBag,
  X,
  ArrowRight,
} from 'lucide-react';
import {
  CollectionCategory,
  CURRENCIES,
  CurrencyConfig,
} from '../data/catalog';
import { BrandTheme } from '../data/absoluteCollagenCatalog';

interface MobileBottomNavProps {
  brandTheme?: BrandTheme;
  activeView: 'home' | 'collection' | 'product' | 'cart';
  searchOpen: boolean;
  savedOpen: boolean;
  cartOpen: boolean;
  cartCount: number;
  savedCount: number;
  currency: CurrencyConfig;
  onChangeCurrency: (currency: CurrencyConfig) => void;
  onNavigateHome: () => void;
  onNavigateCollection: (cat: CollectionCategory) => void;
  onNavigateAbout: () => void;
  onOpenSearch: () => void;
  onOpenSaved: () => void;
  onOpenCart: () => void;
  onOpenModal: (modal: 'trade' | 'account' | 'materials') => void;
}

const KORA_SHOP_CATEGORIES: Array<{ label: string; category: CollectionCategory }> = [
  { label: 'All Prescriptions', category: 'All' },
  { label: 'Extreme Collection', category: 'Bean bags' },
  { label: 'Hot Sauces', category: 'Loungers & Daybeds' },
  { label: 'Mild Collection', category: 'Hammocks' },
  { label: 'Chili Olives', category: 'Outdoor lounge chairs' },
  { label: 'Chilli Pastes', category: 'Ottomans & footstools' },
  { label: 'Gift Sets', category: 'Side Tables' },
];

const AC_SHOP_CATEGORIES: Array<{ label: string; category: CollectionCategory }> = [
  { label: 'Liquid Collagen Drinks', category: 'Bean bags' },
  { label: 'Powder Collagen Pouches', category: 'Hammocks' },
  { label: 'Hydrate 2 Glow™ Electrolytes', category: 'Loungers & Daybeds' },
  { label: 'Deep Lift® Skincare', category: 'Outdoor lounge chairs' },
  { label: 'Thickening Haircare', category: 'Ottomans & footstools' },
  { label: 'Cyber Weekend Bundles', category: 'Side Tables' },
  { label: 'Discovery & Top-Ups', category: 'Accessories' },
];

const KALEIDO_SHOP_CATEGORIES: Array<{ label: string; category: CollectionCategory }> = [
  { label: 'Earrings & Huggies', category: 'Bean bags' },
  { label: 'Necklaces & Chains', category: 'Hammocks' },
  { label: 'Rings & Solitaires', category: 'Loungers & Daybeds' },
  { label: 'Bracelets & Tennis', category: 'Outdoor lounge chairs' },
  { label: 'Waterproof PVD', category: 'Ottomans & footstools' },
  { label: 'Gift Sets & Stacks', category: 'Side Tables' },
  { label: 'Jewellery Boxes', category: 'Accessories' },
];

const VANCE_SHOP_CATEGORIES: Array<{ label: string; category: CollectionCategory }> = [
  { label: 'All Products', category: 'All' },
  { label: 'Hot Sauces (15 Items)', category: 'Loungers & Daybeds' },
  { label: 'Mabooch', category: 'Ottomans & footstools' },
  { label: 'Spices', category: 'Side Tables' },
  { label: 'Achar', category: 'Outdoor lounge chairs' },
  { label: 'Extreme & Madness Heat', category: 'Bean bags' },
];

const EASE = [0.22, 1, 0.36, 1] as const;

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  brandTheme = 'kora',
  activeView,
  searchOpen,
  savedOpen,
  cartOpen,
  cartCount,
  savedCount,
  currency,
  onChangeCurrency,
  onNavigateHome,
  onNavigateCollection,
  onNavigateAbout,
  onOpenSearch,
  onOpenSaved,
  onOpenCart,
  onOpenModal,
}) => {
  const isAc = brandTheme === 'absolutecollagen';
  const isKaleido = brandTheme === 'kaleido';
  const isVance = brandTheme === 'vance';
  const categories = isAc
    ? AC_SHOP_CATEGORIES
    : isKaleido
    ? KALEIDO_SHOP_CATEGORIES
    : isVance
    ? VANCE_SHOP_CATEGORIES
    : KORA_SHOP_CATEGORIES;
  const [shopSheetOpen, setShopSheetOpen] = useState(false);

  const handleSelectCat = (cat: CollectionCategory) => {
    setShopSheetOpen(false);
    onNavigateCollection(cat);
  };

  const isHomeActive = activeView === 'home' && !shopSheetOpen && !searchOpen && !savedOpen && !cartOpen;
  const isShopActive = shopSheetOpen || ((activeView === 'collection' || activeView === 'product') && !searchOpen && !savedOpen && !cartOpen);
  const isSearchActive = searchOpen;
  const isSavedActive = savedOpen;
  const isBagActive = cartOpen || activeView === 'cart';

  const activePillCls = isAc
    ? 'bg-[#F7E500] text-[#000000] ring-1 ring-[#000000]'
    : isVance
    ? 'bg-[#D7191F] text-[#FFFFFF]'
    : isKaleido
    ? 'bg-[#1C1B19] text-[#FFFFFF]'
    : 'bg-[#262525] text-[#FBF7EF]';

  return (
    <>
      <AnimatePresence>
        {shopSheetOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setShopSheetOpen(false)}
            className="md:hidden fixed inset-0 z-40 bg-black/45 backdrop-blur-[2px] flex items-end pb-[64px]"
          >
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ duration: 0.34, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
              className={`w-full text-[#000000] border-t border-[#D7D4CF] rounded-t-2xl max-h-[78vh] overflow-y-auto px-5 pt-4 pb-6 shadow-2xl ${
                isAc || isKaleido || isVance ? 'bg-[#FFFFFF]' : 'bg-[#FBF7EF]'
              }`}
            >
              <div className={`w-10 h-1 rounded-full mx-auto mb-4 ${isAc ? 'bg-[#000000]' : isVance ? 'bg-[#D7191F]' : isKaleido ? 'bg-[#B69156]' : 'bg-[#D7D4CF]'}`} />

              <div className="flex items-center justify-between pb-3 border-b border-[#D7D4CF]">
                <span className="text-[11px] uppercase tracking-[0.09em] font-medium text-[#5C5951]">
                  {isAc
                    ? 'SHOP COLLAGEN'
                    : isVance
                    ? 'DR. CHILLI BAHRAIN'
                    : isKaleido
                    ? 'SHOP KALEIDO SINGAPORE'
                    : 'EXPLORE COLLECTIONS'}
                </span>
                <button
                  type="button"
                  onClick={() => setShopSheetOpen(false)}
                  aria-label="Close mobile shop menu"
                  className="p-1.5 text-[#5C5951] hover:text-[#000000] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="divide-y divide-[#D7D4CF]/70">
                {categories.map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => handleSelectCat(item.category)}
                    className="w-full py-3.5 flex items-center justify-between text-left text-[15px] text-[#262525] cursor-pointer"
                  >
                    <span>{item.label}</span>
                    <ArrowRight className="w-4 h-4 text-[#848484]" />
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => handleSelectCat('All')}
                  className="w-full py-3.5 flex items-center justify-between text-left text-[15px] font-medium text-[#000000] cursor-pointer"
                >
                  <span>
                    {isAc
                      ? 'Shop all supplements'
                      : isVance
                      ? 'Shop All Prescriptions'
                      : isKaleido
                      ? 'Shop all jewellery'
                      : 'Shop all pieces'}
                  </span>
                  <ArrowRight className="w-4 h-4 text-[#000000]" />
                </button>
              </div>

              <div className="mt-5 pt-4 border-t border-[#D7D4CF] grid grid-cols-2 gap-2.5 text-[12px]">
                <button
                  type="button"
                  onClick={() => {
                    setShopSheetOpen(false);
                    onNavigateAbout();
                  }}
                  className={`py-2.5 px-3 text-[#262525] text-left cursor-pointer ${isAc ? 'bg-[#F4F4F4]' : isVance ? 'bg-[#EAEAEA]' : isKaleido ? 'bg-[#F5F3EE]' : 'bg-[#F3F0EA]'}`}
                >
                  {isAc ? 'Clinical Science' : isVance ? 'Our Story' : isKaleido ? 'Boutique Craft' : 'Our Story'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShopSheetOpen(false);
                    onOpenModal('materials');
                  }}
                  className={`py-2.5 px-3 text-[#262525] text-left cursor-pointer ${isAc ? 'bg-[#F4F4F4]' : isVance ? 'bg-[#EAEAEA]' : isKaleido ? 'bg-[#F5F3EE]' : 'bg-[#F3F0EA]'}`}
                >
                  {isAc ? 'Peptide Quality' : isVance ? 'Heat & Recipes' : isKaleido ? 'Metals & PVD' : 'Material Library'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShopSheetOpen(false);
                    onOpenModal('trade');
                  }}
                  className={`py-2.5 px-3 text-[#262525] text-left cursor-pointer ${isAc ? 'bg-[#F4F4F4]' : isVance ? 'bg-[#EAEAEA]' : isKaleido ? 'bg-[#F5F3EE]' : 'bg-[#F3F0EA]'}`}
                >
                  {isAc ? 'Clinic Partners' : isVance ? 'Bahrain Stockists' : isKaleido ? 'SG Boutiques' : 'Trade Program'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShopSheetOpen(false);
                    onOpenModal('account');
                  }}
                  className={`py-2.5 px-3 text-[#262525] text-left cursor-pointer ${isAc ? 'bg-[#F4F4F4]' : isVance ? 'bg-[#EAEAEA]' : isKaleido ? 'bg-[#F5F3EE]' : 'bg-[#F3F0EA]'}`}
                >
                  {isAc ? 'Subscriptions' : isVance ? 'Sign In' : isKaleido ? 'Kaleido Circle' : 'Account'}
                </button>
              </div>

              <div className="mt-4 pt-3 border-t border-[#D7D4CF]/70 flex items-center justify-between text-[12px] text-[#5C5951]">
                <span>Currency</span>
                <select
                  aria-label="Bottom sheet currency"
                  value={currency.label}
                  onChange={(e) => {
                    const found = CURRENCIES.find((c) => c.label === e.target.value);
                    if (found) onChangeCurrency(found);
                  }}
                  className={`border border-[#D7D4CF] px-3 py-1.5 text-[12px] text-[#000000] ${isAc ? 'bg-[#F4F4F4]' : isVance ? 'bg-[#FFFFFF]' : isKaleido ? 'bg-[#FAF8F5]' : 'bg-[#F3F0EA]'}`}
                >
                  {CURRENCIES.map((c) => (
                    <option key={c.label} value={c.label}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Modern Fixed Mobile App Footer Tab Bar */}
      <nav
        aria-label="Mobile footer navigation"
        className={`md:hidden fixed bottom-0 left-0 right-0 z-40 backdrop-blur-md border-t shadow-[0_-6px_24px_rgba(0,0,0,0.08)] pb-[env(safe-area-inset-bottom)] ${
          isAc || isVance
            ? 'bg-white/95 border-[#E2E2E2]'
            : isKaleido
            ? 'bg-[#FAF8F5]/95 border-[#E6E2D8]'
            : 'bg-[#FBF7EF]/95 border-[#D7D4CF]'
        }`}
      >
        <div className="grid grid-cols-5 h-[62px] items-center px-1">
          <button
            type="button"
            onClick={() => {
              setShopSheetOpen(false);
              onNavigateHome();
            }}
            className="h-full flex flex-col items-center justify-center gap-0.5 cursor-pointer"
          >
            <span
              className={`px-3.5 py-1 rounded-full transition-colors ${
                isHomeActive ? activePillCls : 'text-[#5C5951]'
              }`}
            >
              <Home className="w-[17px] h-[17px] stroke-[1.7]" />
            </span>
            <span
              className={`text-[10px] tracking-[0.02em] ${
                isHomeActive ? 'text-[#000000] font-semibold' : 'text-[#5C5951]'
              }`}
            >
              Home
            </span>
          </button>

          <button
            type="button"
            onClick={() => setShopSheetOpen((prev) => !prev)}
            className="h-full flex flex-col items-center justify-center gap-0.5 cursor-pointer"
          >
            <span
              className={`px-3.5 py-1 rounded-full transition-colors ${
                isShopActive ? activePillCls : 'text-[#5C5951]'
              }`}
            >
              <LayoutGrid className="w-[17px] h-[17px] stroke-[1.7]" />
            </span>
            <span
              className={`text-[10px] tracking-[0.02em] ${
                isShopActive ? 'text-[#000000] font-semibold' : 'text-[#5C5951]'
              }`}
            >
              Shop
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              setShopSheetOpen(false);
              onOpenSearch();
            }}
            className="h-full flex flex-col items-center justify-center gap-0.5 cursor-pointer"
          >
            <span
              className={`px-3.5 py-1 rounded-full transition-colors ${
                isSearchActive ? activePillCls : 'text-[#5C5951]'
              }`}
            >
              <Search className="w-[17px] h-[17px] stroke-[1.7]" />
            </span>
            <span
              className={`text-[10px] tracking-[0.02em] ${
                isSearchActive ? 'text-[#000000] font-semibold' : 'text-[#5C5951]'
              }`}
            >
              Search
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              setShopSheetOpen(false);
              onOpenSaved();
            }}
            className="h-full flex flex-col items-center justify-center gap-0.5 cursor-pointer"
          >
            <span
              className={`relative px-3.5 py-1 rounded-full transition-colors ${
                isSavedActive ? activePillCls : 'text-[#5C5951]'
              }`}
            >
              <Bookmark className="w-[17px] h-[17px] stroke-[1.7]" />
              {savedCount > 0 && (
                <span className="absolute -top-0.5 right-1 min-w-[15px] h-[15px] px-1 rounded-full bg-[#000000] text-[#F7E500] text-[9px] flex items-center justify-center tabular-nums border border-white">
                  {savedCount}
                </span>
              )}
            </span>
            <span
              className={`text-[10px] tracking-[0.02em] ${
                isSavedActive ? 'text-[#000000] font-semibold' : 'text-[#5C5951]'
              }`}
            >
              Saved
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              setShopSheetOpen(false);
              onOpenCart();
            }}
            className="h-full flex flex-col items-center justify-center gap-0.5 cursor-pointer"
          >
            <span
              className={`relative px-3.5 py-1 rounded-full transition-colors ${
                isBagActive ? activePillCls : 'text-[#5C5951]'
              }`}
            >
              <ShoppingBag className="w-[17px] h-[17px] stroke-[1.7]" />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 right-1 min-w-[15px] h-[15px] px-1 rounded-full bg-[#000000] text-[#F7E500] text-[9px] flex items-center justify-center tabular-nums border border-white">
                  {cartCount}
                </span>
              )}
            </span>
            <span
              className={`text-[10px] tracking-[0.02em] ${
                isBagActive ? 'text-[#000000] font-semibold' : 'text-[#5C5951]'
              }`}
            >
              Bag
            </span>
          </button>
        </div>
      </nav>
    </>
  );
};
