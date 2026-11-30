import React, { useState, useEffect } from 'react';
import {
  Search,
  User,
  ShoppingBag,
  Bookmark,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
} from 'lucide-react';
import { CollectionCategory, CURRENCIES, CurrencyConfig } from '../../data/catalog';

interface KaleidoHeaderProps {
  cartCount: number;
  savedCount: number;
  currency: CurrencyConfig;
  onChangeCurrency: (currency: CurrencyConfig) => void;
  onNavigateHome: () => void;
  onNavigateCollection: (cat: CollectionCategory) => void;
  onNavigateStandard: () => void;
  onOpenSearch: () => void;
  onOpenSaved: () => void;
  onOpenAccount: () => void;
  onOpenCart: () => void;
}

const ANNOUNCEMENTS = [
  'FREE LOCAL DELIVERY IN SINGAPORE OVER S$30 · HYPOALLERGENIC & SENSITIVE SKIN FRIENDLY',
  'BUNDLE OFFER: PICK ANY 2 PIECES FOR 10% OFF · COMPLIMENTARY JEWELLERY BOX OVER S$80',
  'SHOP THE WATERPROOF 316L PVD COLLECTION — RAIN, SWEAT & SHOWER READY',
];

export const KaleidoHeader: React.FC<KaleidoHeaderProps> = ({
  cartCount,
  savedCount,
  currency,
  onChangeCurrency,
  onNavigateHome,
  onNavigateCollection,
  onNavigateStandard,
  onOpenSearch,
  onOpenSaved,
  onOpenAccount,
  onOpenCart,
}) => {
  const [tickerIdx, setTickerIdx] = useState(0);
  const [shopOpen, setShopOpen] = useState(false);

  useEffect(() => {
    const id = window.setInterval(() => {
      setTickerIdx((prev) => (prev + 1) % ANNOUNCEMENTS.length);
    }, 4500);
    return () => window.clearInterval(id);
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#FFFFFF] text-[#1C1B19]">
      {/* Delicate Warm Charcoal Announcement Bar */}
      <div className="bg-[#1C1B19] text-[#F5F3EE] px-4 py-2">
        <div className="max-w-[1440px] mx-auto flex items-center justify-between gap-3">
          <button
            type="button"
            aria-label="Previous announcement"
            onClick={() =>
              setTickerIdx((p) => (p - 1 + ANNOUNCEMENTS.length) % ANNOUNCEMENTS.length)
            }
            className="p-0.5 text-white/60 hover:text-white cursor-pointer shrink-0"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
          </button>

          <p className="text-[10px] tracking-[0.12em] uppercase text-center truncate font-medium">
            {ANNOUNCEMENTS[tickerIdx]}
          </p>

          <button
            type="button"
            aria-label="Next announcement"
            onClick={() => setTickerIdx((p) => (p + 1) % ANNOUNCEMENTS.length)}
            className="p-0.5 text-white/60 hover:text-white cursor-pointer shrink-0"
          >
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Main Minimalist Sticky White Navigation */}
      <div
        className="border-b border-[#E8E4DC] bg-white/95 backdrop-blur-md relative"
        onMouseLeave={() => setShopOpen(false)}
      >
        <div className="max-w-[1440px] mx-auto px-4 md:px-10 h-[62px] grid grid-cols-3 items-center">
          {/* Left Category Links */}
          <nav className="flex items-center gap-5 lg:gap-6 text-[11px] uppercase tracking-[0.09em] font-medium text-[#2A2825]">
            <button
              type="button"
              onMouseEnter={() => setShopOpen(true)}
              onClick={() => setShopOpen((p) => !p)}
              className="inline-flex items-center gap-1 hover:text-[#B69156] transition-colors cursor-pointer"
            >
              <span>Shop</span>
              <ChevronDown className="w-3 h-3" />
            </button>

            <button
              type="button"
              onClick={() => onNavigateCollection('All')}
              className="hidden sm:inline-block hover:text-[#B69156] transition-colors cursor-pointer whitespace-nowrap"
            >
              New In
            </button>

            <button
              type="button"
              onClick={() => onNavigateCollection('Ottomans & footstools')}
              className="hidden md:inline-block hover:text-[#B69156] transition-colors cursor-pointer whitespace-nowrap"
            >
              Waterproof
            </button>

            <button
              type="button"
              onClick={() => onNavigateCollection('Loungers & Daybeds')}
              className="hidden lg:inline-block hover:text-[#B69156] transition-colors cursor-pointer"
            >
              Rings
            </button>

            <button
              type="button"
              onClick={onNavigateStandard}
              className="hidden xl:inline-block hover:text-[#B69156] transition-colors cursor-pointer whitespace-nowrap"
            >
              Boutiques
            </button>
          </nav>

          {/* Centered KALEIDO Wordmark */}
          <div className="flex justify-center">
            <button
              type="button"
              onClick={onNavigateHome}
              className="text-center cursor-pointer group"
            >
              <span className="block font-serif-editorial text-[24px] sm:text-[28px] tracking-[0.18em] leading-none text-[#1C1B19] font-normal">
                KALEIDO
              </span>
              <span className="block text-[8px] uppercase tracking-[0.34em] text-[#8A8279] mt-0.5">
                SINGAPORE
              </span>
            </button>
          </div>

          {/* Right Currency + Utility Icons */}
          <div className="flex items-center justify-end gap-3.5 sm:gap-4 text-[#1C1B19]">
            <select
              aria-label="Select store currency"
              value={currency.label}
              onChange={(e) => {
                const found = CURRENCIES.find((c) => c.label === e.target.value);
                if (found) onChangeCurrency(found);
              }}
              className="hidden md:block bg-transparent text-[10px] uppercase tracking-[0.08em] text-[#6B655E] focus:outline-none cursor-pointer pr-1"
            >
              {CURRENCIES.map((c) => (
                <option key={c.label} value={c.label}>
                  {c.code} ({c.symbol})
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Search jewellery"
              className="p-1 hover:text-[#B69156] transition-colors cursor-pointer"
            >
              <Search className="w-[17px] h-[17px] stroke-[1.5]" />
            </button>

            <button
              type="button"
              onClick={onOpenSaved}
              aria-label="Saved pieces"
              className="hidden sm:inline-flex relative p-1 hover:text-[#B69156] transition-colors cursor-pointer"
            >
              <Bookmark className="w-[17px] h-[17px] stroke-[1.5]" />
              {savedCount > 0 && (
                <span className="absolute -top-0.5 -right-1 min-w-[15px] h-[15px] px-1 rounded-full bg-[#B69156] text-white text-[9px] font-medium flex items-center justify-center tabular-nums">
                  {savedCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={onOpenAccount}
              aria-label="Account"
              className="hidden sm:inline-flex p-1 hover:text-[#B69156] transition-colors cursor-pointer"
            >
              <User className="w-[17px] h-[17px] stroke-[1.5]" />
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              aria-label="Open bag"
              className="relative p-1 hover:text-[#B69156] transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-[17px] h-[17px] stroke-[1.5]" />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-1.5 min-w-[16px] h-[16px] px-1 rounded-full bg-[#1C1B19] text-white text-[9px] font-medium flex items-center justify-center tabular-nums">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Clean Minimalist Mega Menu Dropdown */}
        {shopOpen && (
          <div className="absolute left-0 right-0 top-full bg-white border-b border-[#E3DED5] shadow-xl z-40">
            <div className="max-w-[1440px] mx-auto px-5 md:px-10 py-6 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3 text-[11px]">
              {[
                { label: 'Shop All', cat: 'All' as CollectionCategory },
                { label: 'Earrings & Huggies', cat: 'Bean bags' as CollectionCategory },
                { label: 'Necklaces & Chains', cat: 'Hammocks' as CollectionCategory },
                { label: 'Rings & Solitaires', cat: 'Loungers & Daybeds' as CollectionCategory },
                { label: 'Bracelets & Tennis', cat: 'Outdoor lounge chairs' as CollectionCategory },
                { label: 'Waterproof PVD', cat: 'Ottomans & footstools' as CollectionCategory },
                { label: 'Gift Sets & Stacks', cat: 'Side Tables' as CollectionCategory },
                { label: 'Jewellery Boxes', cat: 'Accessories' as CollectionCategory },
              ].map((link) => (
                <button
                  key={link.label}
                  type="button"
                  onClick={() => {
                    setShopOpen(false);
                    onNavigateCollection(link.cat);
                  }}
                  className="p-3 bg-[#F5F3EE] hover:bg-[#1C1B19] hover:text-white text-left uppercase tracking-[0.07em] font-medium transition-colors cursor-pointer"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
