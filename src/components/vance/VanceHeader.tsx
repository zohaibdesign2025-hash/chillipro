import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  MapPin,
  ChevronRight,
  Menu,
  Search,
  Heart,
  User,
  ShoppingBag,
} from 'lucide-react';
import { CURRENCIES, CurrencyConfig, CollectionCategory } from '../../data/catalog';
import { DrChilliLogo } from './DrChilliLogo';

interface VanceHeaderProps {
  isHomeOverlay: boolean;
  cartCount: number;
  savedCount: number;
  currency: CurrencyConfig;
  lang?: 'en' | 'ar';
  onToggleLang?: () => void;
  onChangeCurrency: (currency: CurrencyConfig) => void;
  onNavigateHome: () => void;
  onNavigateCollection: (cat: CollectionCategory) => void;
  onOpenMenu: () => void;
  onOpenSearch: () => void;
  onOpenSaved: () => void;
  onOpenAccount: () => void;
  onOpenCart: () => void;
  onOpenStoreLocator: () => void;
}

const TICKER_ITEMS: Array<{ textEn: string; textAr: string; category: CollectionCategory }> = [
  {
    textEn: 'Small-batch crafted in Bahrain — Fast local delivery',
    textAr: 'صُنع بكميات محدودة في البحرين — توصيل محلي سريع',
    category: 'All',
  },
  {
    textEn: 'Shop 15 Hot Sauces across Mild, Hot, Extreme & Madness',
    textAr: 'تسوّق ١٥ صلصة حارة بدرجات حرارة معتدلة، حارة، حار جداً وجنونية',
    category: 'Loungers & Daybeds',
  },
  {
    textEn: 'Explore Authentic Bahraini Mabooch, Spices & Achar',
    textAr: 'اكتشف المعبوج البحريني الأصيل والتوابل والأجار',
    category: 'Ottomans & footstools',
  },
];

export const VanceHeader: React.FC<VanceHeaderProps> = ({
  isHomeOverlay,
  cartCount,
  savedCount,
  currency,
  lang = 'en',
  onToggleLang,
  onChangeCurrency,
  onNavigateHome,
  onNavigateCollection,
  onOpenMenu,
  onOpenSearch,
  onOpenSaved,
  onOpenAccount,
  onOpenCart,
  onOpenStoreLocator,
}) => {
  const [tickerIdx, setTickerIdx] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const isAr = lang === 'ar';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTickerIdx((prev) => (prev + 1) % TICKER_ITEMS.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, []);

  const useTransparentHeader = isHomeOverlay && !scrolled;

  return (
    <header className="sticky top-0 left-0 right-0 z-40 bg-[#FFFFFF]">
      {/* Top Utility Bar */}
      <div className="bg-[#D7191F] text-[#FFFFFF] h-[30px] px-4 md:px-7 flex items-center justify-between text-[11px] tracking-[0.01em] border-b border-white/15">
        {/* Left: Bahrain Stockists */}
        <button
          type="button"
          onClick={onOpenStoreLocator}
          className="hidden sm:inline-flex items-center gap-1.5 text-white/95 hover:text-white pe-4 border-e border-white/25 h-full cursor-pointer"
        >
          <MapPin className="w-3 h-3 stroke-[1.7]" />
          <span>{isAr ? 'مواقعنا في البحرين' : 'Bahrain Stockists'}</span>
        </button>

        {/* Center: Rotating Announcement Ticker */}
        <div className="flex-1 flex items-center justify-center gap-2 min-w-0 px-2 overflow-hidden">
          <AnimatePresence mode="wait" initial={false}>
            <motion.button
              key={tickerIdx}
              type="button"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={() => onNavigateCollection(TICKER_ITEMS[tickerIdx].category)}
              className="truncate hover:underline cursor-pointer"
            >
              {isAr ? TICKER_ITEMS[tickerIdx].textAr : TICKER_ITEMS[tickerIdx].textEn}
            </motion.button>
          </AnimatePresence>
          <button
            type="button"
            aria-label="Next announcement"
            onClick={() => setTickerIdx((prev) => (prev + 1) % TICKER_ITEMS.length)}
            className="p-0.5 hover:opacity-80 cursor-pointer shrink-0"
          >
            <ChevronRight className={`w-3 h-3 stroke-[1.7] ${isAr ? 'rotate-180' : ''}`} />
          </button>
        </div>

        {/* Right: Country / Currency Selector */}
        <div className="hidden sm:flex items-center ps-4 border-s border-white/25 h-full">
          <select
            aria-label="Country and currency selector"
            value={currency.code}
            onChange={(e) => {
              const found = CURRENCIES.find((c) => c.code === e.target.value);
              if (found) {
                onChangeCurrency(
                  found.code === 'BHD'
                    ? { code: 'BHD', label: 'Bahrain (BHD)', rate: 0.377, symbol: 'BHD ' }
                    : found
                );
              }
            }}
            className="bg-[#D7191F] text-white text-[11px] outline-none cursor-pointer pr-1"
          >
            <option value="BHD">Bahrain (BHD)</option>
            <option value="USD">United States ($)</option>
            <option value="GBP">United Kingdom (£)</option>
            <option value="EUR">Europe (€)</option>
            <option value="SGD">Singapore (S$)</option>
          </select>
        </div>
      </div>

      {/* Main Editorial Navigation Bar */}
      <div
        className={`h-[56px] md:h-[60px] px-3 sm:px-4 md:px-7 flex items-center justify-between gap-2 transition-all duration-300 bg-[#FFFFFF] text-[#141010] border-b border-[#EBEBEB] ${
          isHomeOverlay && scrolled ? 'shadow-xs' : ''
        }`}
      >
        {/* Left: Menu + Search */}
        <div className="flex items-center gap-3 sm:gap-5 md:gap-7 shrink-0">
          <button
            type="button"
            onClick={onOpenMenu}
            aria-label="Open menu"
            className="inline-flex items-center gap-1.5 sm:gap-2 py-1.5 text-[12px] font-medium tracking-[0.01em] hover:text-[#D7191F] transition-colors cursor-pointer"
          >
            <Menu className="w-4 h-4 stroke-[1.6]" />
            <span className="hidden sm:inline">{isAr ? 'القائمة' : 'Menu'}</span>
          </button>

          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Open search"
            className="inline-flex items-center gap-1.5 sm:gap-2 py-1.5 text-[12px] font-medium tracking-[0.01em] hover:text-[#D7191F] transition-colors cursor-pointer"
          >
            <Search className="w-4 h-4 stroke-[1.6]" />
            <span className="hidden sm:inline">{isAr ? 'بحث' : 'Search'}</span>
          </button>
        </div>

        {/* Center Brand Wordmark: Dr. Chilli Handwritten Script + ECG Heartbeat + Red Chilli */}
        <button
          type="button"
          onClick={onNavigateHome}
          aria-label="Dr. Chilli home"
          className="hover:opacity-85 transition-opacity cursor-pointer scale-[0.88] sm:scale-100 origin-center shrink-0"
        >
          <DrChilliLogo />
        </button>

        {/* Right Utility Icons: EN/AR | Wishlist | Sign In | Bag */}
        <div className="flex items-center gap-2.5 sm:gap-4 md:gap-6 shrink-0">
          {onToggleLang && (
            <button
              type="button"
              onClick={onToggleLang}
              aria-label="Toggle language"
              className="py-1 text-[11px] font-semibold tracking-[0.03em] hover:text-[#D7191F] transition-colors cursor-pointer whitespace-nowrap"
            >
              {isAr ? 'EN' : 'عربي'}
            </button>
          )}

          <button
            type="button"
            onClick={onOpenSaved}
            aria-label="Wishlist"
            className="relative inline-flex items-center gap-1 py-1.5 text-[12px] font-medium tracking-[0.01em] hover:text-[#D7191F] transition-colors cursor-pointer"
          >
            <Heart className="w-4 h-4 stroke-[1.6]" />
            <span className="hidden lg:inline">{isAr ? 'المفضلة' : 'Wishlist'}</span>
            {savedCount > 0 && (
              <span className="text-[10px] font-semibold tabular-nums">
                ({savedCount})
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenAccount}
            aria-label="Sign In"
            className="hidden sm:inline-flex items-center gap-1.5 py-1.5 text-[12px] font-medium tracking-[0.01em] hover:text-[#D7191F] transition-colors cursor-pointer"
          >
            <User className="w-4 h-4 stroke-[1.6]" />
            <span className="hidden lg:inline">{isAr ? 'حسابي' : 'Sign In'}</span>
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label="Shopping Bag"
            className="relative inline-flex items-center gap-1.5 py-1.5 text-[12px] font-medium tracking-[0.01em] hover:text-[#D7191F] transition-colors cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4 stroke-[1.6]" />
            <span className="hidden lg:inline">{isAr ? 'الحقيبة' : 'Bag'}</span>
            {cartCount > 0 && (
              <span className="min-w-[16px] h-[16px] px-1 rounded-full bg-[#D7191F] text-white text-[9px] font-semibold flex items-center justify-center tabular-nums">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
