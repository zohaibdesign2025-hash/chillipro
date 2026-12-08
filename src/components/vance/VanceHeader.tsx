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
  Globe,
} from 'lucide-react';
import { CURRENCIES, CurrencyConfig, CollectionCategory } from '../../data/catalog';
import { VanceFilterCategory } from '../../data/vanceCatalog';
import { DrChilliLogo } from './DrChilliLogo';
import { renderVanceCategoryIcon } from './VanceCategoryIcons';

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

const NAV_CATEGORIES: Array<{
  key: VanceFilterCategory;
  labelEn: string;
  labelAr: string;
  category: CollectionCategory;
}> = [
  { key: 'Hot Sauces', labelEn: 'Hot Sauces', labelAr: 'الصلصات الحارة', category: 'Loungers & Daybeds' },
  { key: 'Mabooch', labelEn: 'Mabooch', labelAr: 'المعبوج', category: 'Ottomans & footstools' },
  { key: 'Spices', labelEn: 'Spices', labelAr: 'التوابل', category: 'Side Tables' },
  { key: 'Achar', labelEn: 'Achar', labelAr: 'الأجار', category: 'Outdoor lounge chairs' },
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

  return (
    <header className="sticky top-0 left-0 right-0 z-40 bg-[#FFFFFF]">
      {/* Top Utility Bar */}
      <div className="bg-[#D7191F] text-[#FFFFFF] h-[32px] px-4 md:px-7 flex items-center justify-between text-[11px] tracking-[0.01em] border-b border-white/15">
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

        {/* Right: Prominent Language Switcher + Country / Currency Selector */}
        <div className="flex items-center gap-2.5 sm:gap-3 ps-2.5 sm:ps-4 border-s border-white/25 h-full shrink-0">
          {onToggleLang && (
            <button
              type="button"
              onClick={onToggleLang}
              aria-label="Toggle language"
              className="inline-flex items-center gap-1.5 h-[22px] px-2.5 rounded-[3px] bg-white text-[#D7191F] hover:bg-[#FFF2F2] text-[11px] font-bold tracking-[0.02em] shadow-xs transition-colors cursor-pointer whitespace-nowrap"
            >
              <Globe className="w-3 h-3 stroke-[2]" />
              <span>{isAr ? 'English' : 'عربي'}</span>
            </button>
          )}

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
            className="hidden sm:block bg-[#D7191F] text-white text-[11px] font-medium outline-none cursor-pointer pr-1"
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
        className={`h-[56px] md:h-[62px] px-3 sm:px-4 md:px-7 flex lg:grid lg:grid-cols-[1fr_auto_1fr] items-center justify-between gap-2 transition-all duration-300 bg-[#FFFFFF] text-[#141010] border-b border-[#EBEBEB] ${
          isHomeOverlay && scrolled ? 'shadow-xs' : ''
        }`}
      >
        {/* Left: Mobile Menu Icon + Desktop Expanded 4-Item Navigation Menu */}
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onOpenMenu}
            aria-label="Open menu"
            className="lg:hidden inline-flex items-center gap-1.5 py-1.5 text-[12px] font-medium tracking-[0.01em] hover:text-[#D7191F] transition-colors cursor-pointer shrink-0"
          >
            <Menu className="w-4 h-4 stroke-[1.7]" />
            <span className="hidden sm:inline">{isAr ? 'القائمة' : 'Menu'}</span>
          </button>

          <nav
            aria-label="Primary categories"
            className="hidden lg:flex items-center gap-3.5 xl:gap-5"
          >
            {NAV_CATEGORIES.map((item) => (
              <button
                key={item.labelEn}
                type="button"
                onClick={() => onNavigateCollection(item.category)}
                className="relative inline-flex items-center gap-1.5 py-1.5 text-[12px] xl:text-[13px] font-medium tracking-[0.01em] text-[#141010] hover:text-[#D7191F] whitespace-nowrap transition-colors cursor-pointer group"
              >
                <span className="text-[#D7191F] transition-transform duration-200 group-hover:scale-110 shrink-0">
                  {renderVanceCategoryIcon(item.key, 'w-3.5 h-3.5 xl:w-4 xl:h-4')}
                </span>
                <span>{isAr ? item.labelAr : item.labelEn}</span>
                <span className="absolute inset-x-0 bottom-0 h-[1.5px] bg-[#D7191F] scale-x-0 group-hover:scale-x-100 transition-transform duration-250 origin-left" />
              </button>
            ))}
          </nav>
        </div>

        {/* Center Brand Logo: Transparent Dr. Chilli Wordmark & Chilli Mark */}
        <button
          type="button"
          onClick={onNavigateHome}
          aria-label="Dr. Chilli home"
          className="hover:opacity-85 transition-opacity cursor-pointer shrink-0 justify-self-center flex items-center justify-center bg-transparent"
        >
          <DrChilliLogo className="[&_img]:h-[38px] sm:[&_img]:h-[44px] md:[&_img]:h-[48px]" />
        </button>

        {/* Right Utility Area: Search Bar -> Wishlist -> Sign In -> Bag -> Arabic Toggle */}
        <div className="flex items-center justify-end gap-2 sm:gap-3.5 xl:gap-4 shrink-0">
          {/* Search Bar (Desktop) & Search Trigger (Mobile) placed right before Wishlist */}
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search products"
            className="hidden md:flex items-center gap-2 w-[135px] lg:w-[145px] xl:w-[175px] h-[34px] px-3 rounded-full bg-[#F6F4F4] hover:bg-[#EFECEC] border border-[#E6E2E2] text-[#766E6E] text-[12px] text-left transition-colors cursor-pointer"
          >
            <Search className="w-3.5 h-3.5 text-[#141010] stroke-[1.6] shrink-0" />
            <span className="truncate">{isAr ? 'بحث...' : 'Search'}</span>
          </button>

          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Open search"
            className="md:hidden inline-flex items-center p-1.5 text-[#141010] hover:text-[#D7191F] transition-colors cursor-pointer"
          >
            <Search className="w-4 h-4 stroke-[1.6]" />
          </button>

          {/* Wishlist */}
          <button
            type="button"
            onClick={onOpenSaved}
            aria-label="Wishlist"
            className="relative inline-flex items-center gap-1 py-1.5 text-[12px] font-medium tracking-[0.01em] hover:text-[#D7191F] transition-colors cursor-pointer"
          >
            <Heart className="w-4 h-4 stroke-[1.6]" />
            <span className="hidden xl:inline">{isAr ? 'المفضلة' : 'Wishlist'}</span>
            {savedCount > 0 && (
              <span className="text-[10px] font-semibold tabular-nums">
                ({savedCount})
              </span>
            )}
          </button>

          {/* Sign In */}
          <button
            type="button"
            onClick={onOpenAccount}
            aria-label="Sign In"
            className="hidden sm:inline-flex items-center gap-1.5 py-1.5 text-[12px] font-medium tracking-[0.01em] hover:text-[#D7191F] transition-colors cursor-pointer"
          >
            <User className="w-4 h-4 stroke-[1.6]" />
            <span className="hidden xl:inline">{isAr ? 'حسابي' : 'Sign In'}</span>
          </button>

          {/* Shopping Bag */}
          <button
            type="button"
            onClick={onOpenCart}
            aria-label="Shopping Bag"
            className="relative inline-flex items-center gap-1.5 py-1.5 text-[12px] font-medium tracking-[0.01em] hover:text-[#D7191F] transition-colors cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4 stroke-[1.6]" />
            <span className="hidden xl:inline">{isAr ? 'الحقيبة' : 'Bag'}</span>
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
