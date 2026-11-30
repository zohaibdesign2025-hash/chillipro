import React, { useState, useEffect } from 'react';
import { Search, User, ShoppingBag, X, ChevronDown } from 'lucide-react';
import { CollectionCategory, CURRENCIES, CurrencyConfig } from '../../data/catalog';

interface AcHeaderProps {
  cartCount: number;
  currency: CurrencyConfig;
  onChangeCurrency: (currency: CurrencyConfig) => void;
  onNavigateHome: () => void;
  onNavigateCollection: (cat: CollectionCategory) => void;
  onNavigateScience: () => void;
  onOpenSearch: () => void;
  onOpenAccount: () => void;
  onOpenCart: () => void;
}

export function useCountdown() {
  const [secondsLeft, setSecondsLeft] = useState(
    3 * 86400 + 17 * 3600 + 32 * 60 + 13
  );

  useEffect(() => {
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 3 * 86400 + 17 * 3600));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const days = Math.floor(secondsLeft / 86400);
  const hrs = Math.floor((secondsLeft % 86400) / 3600);
  const mins = Math.floor((secondsLeft % 3600) / 60);
  const secs = secondsLeft % 60;
  const pad = (n: number) => String(n).padStart(2, '0');

  return {
    days: pad(days),
    hrs: pad(hrs),
    mins: pad(mins),
    secs: pad(secs),
  };
}

export const AcHeader: React.FC<AcHeaderProps> = ({
  cartCount,
  currency,
  onChangeCurrency,
  onNavigateHome,
  onNavigateCollection,
  onNavigateScience,
  onOpenSearch,
  onOpenAccount,
  onOpenCart,
}) => {
  const [countryBarOpen, setCountryBarOpen] = useState(true);
  const [selectedCountry, setSelectedCountry] = useState('United Kingdom');
  const [shopDropdownOpen, setShopDropdownOpen] = useState(false);
  const timer = useCountdown();

  const applyRegion = () => {
    const map: Record<string, string> = {
      'United Kingdom': 'GBP',
      'United States': 'USD',
      Australia: 'AUD',
      Europe: 'EUR',
    };
    const code = map[selectedCountry] || 'GBP';
    const found = CURRENCIES.find((c) => c.code === code);
    if (found) onChangeCurrency(found);
    setCountryBarOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white text-[#000000]">
      {/* Country Selector Bar matching screenshot */}
      {countryBarOpen && (
        <div className="bg-[#F5F5F5] border-b border-[#E5E5E5] px-4 md:px-10 py-2">
          <div className="max-w-[1440px] mx-auto flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#333333]">
            <p className="leading-snug max-w-md">
              Choose another country or region to see content specific to your location and shop online.
            </p>
            <div className="flex items-center gap-2 ml-auto">
              <select
                aria-label="Choose region"
                value={selectedCountry}
                onChange={(e) => setSelectedCountry(e.target.value)}
                className="bg-white border border-[#D4D4D4] px-3 py-1 text-[11px] text-[#111111] focus:outline-none cursor-pointer"
              >
                <option value="United Kingdom">United Kingdom</option>
                <option value="United States">United States</option>
                <option value="Australia">Australia</option>
                <option value="Europe">Europe</option>
              </select>
              <button
                type="button"
                onClick={applyRegion}
                className="bg-[#000000] text-white px-4 py-1 text-[10px] font-semibold uppercase tracking-[0.08em] hover:bg-[#222222] transition-colors cursor-pointer"
              >
                CONTINUE
              </button>
              <button
                type="button"
                onClick={() => setCountryBarOpen(false)}
                aria-label="Dismiss region bar"
                className="p-1 text-[#666666] hover:text-[#000000] cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Black Countdown Announcement Strip */}
      <div className="bg-[#000000] text-[#F7E500] px-4 py-1.5">
        <div className="max-w-[1440px] mx-auto flex items-center justify-center gap-3 md:gap-5 text-[11px] md:text-[12px]">
          <span className="font-serif-editorial italic font-normal uppercase tracking-[0.04em] truncate">
            DON&apos;T MISS! CYBER WEEKEND OFFER ENDS SOON
          </span>
          <div className="flex items-center gap-2.5 md:gap-3.5 tabular-nums leading-none shrink-0">
            <div className="text-center">
              <span className="block font-serif-editorial italic text-[13px] md:text-[14px]">{timer.days}</span>
              <span className="block text-[7px] text-white/85">Days</span>
            </div>
            <div className="text-center">
              <span className="block font-serif-editorial italic text-[13px] md:text-[14px]">{timer.hrs}</span>
              <span className="block text-[7px] text-white/85">Hrs</span>
            </div>
            <div className="text-center">
              <span className="block font-serif-editorial italic text-[13px] md:text-[14px]">{timer.mins}</span>
              <span className="block text-[7px] text-white/85">Mins</span>
            </div>
            <div className="text-center">
              <span className="block font-serif-editorial italic text-[13px] md:text-[14px]">{timer.secs}</span>
              <span className="block text-[7px] text-white/85">Secs</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Sticky White Header */}
      <div
        className="border-b border-[#ECECEC] bg-white relative"
        onMouseLeave={() => setShopDropdownOpen(false)}
      >
        <div className="max-w-[1440px] mx-auto px-4 md:px-10 h-[56px] grid grid-cols-3 items-center">
          {/* Left Navigation Links */}
          <nav className="flex items-center gap-5 md:gap-7 text-[11px] font-medium text-[#111111]">
            <button
              type="button"
              onMouseEnter={() => setShopDropdownOpen(true)}
              onClick={() => setShopDropdownOpen((p) => !p)}
              className="inline-flex items-center gap-1 hover:opacity-65 cursor-pointer"
            >
              <span>Shop</span>
              <ChevronDown className="w-3 h-3 md:hidden" />
            </button>
            <button
              type="button"
              onClick={() => onNavigateCollection('Side Tables')}
              className="hidden sm:inline-block hover:opacity-65 cursor-pointer whitespace-nowrap"
            >
              Black Friday Offers
            </button>
            <button
              type="button"
              onClick={onNavigateScience}
              className="hidden md:inline-block hover:opacity-65 cursor-pointer"
            >
              Science
            </button>
            <button
              type="button"
              onClick={onNavigateScience}
              className="hidden md:inline-block hover:opacity-65 cursor-pointer"
            >
              About Us
            </button>
          </nav>

          {/* Centered Brand Wordmark */}
          <div className="flex justify-center">
            <button
              type="button"
              onClick={onNavigateHome}
              className="font-serif-editorial italic font-semibold text-[21px] sm:text-[26px] tracking-[-0.025em] leading-none cursor-pointer whitespace-nowrap"
            >
              Absolute Collagen
            </button>
          </div>

          {/* Right Utility Icons */}
          <div className="flex items-center justify-end gap-4 text-[#111111]">
            <span className="hidden lg:inline-block text-[10px] font-medium text-[#666666] mr-1">
              {currency.code}
            </span>
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Search catalog"
              className="p-1 hover:opacity-65 cursor-pointer"
            >
              <Search className="w-[18px] h-[18px] stroke-[1.75]" />
            </button>
            <button
              type="button"
              onClick={onOpenAccount}
              aria-label="Account"
              className="hidden sm:inline-flex p-1 hover:opacity-65 cursor-pointer"
            >
              <User className="w-[18px] h-[18px] stroke-[1.75]" />
            </button>
            <button
              type="button"
              onClick={onOpenCart}
              aria-label="Open bag"
              className="relative p-1 hover:opacity-65 cursor-pointer"
            >
              <ShoppingBag className="w-[18px] h-[18px] stroke-[1.75]" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1.5 min-w-[16px] h-[16px] px-1 rounded-full bg-[#F7E500] text-[#000000] border border-[#000000] text-[9px] font-bold flex items-center justify-center tabular-nums">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Clean Dropdown Mega Menu for Shop */}
        {shopDropdownOpen && (
          <div className="absolute left-0 right-0 top-full bg-white border-b border-[#E5E5E5] shadow-lg z-40">
            <div className="max-w-[1440px] mx-auto px-5 md:px-10 py-6 grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-4 text-[12px]">
              {[
                { label: 'Shop All Collagen', cat: 'All' as CollectionCategory },
                { label: 'Liquid Collagen', cat: 'Bean bags' as CollectionCategory },
                { label: 'Powder Collagen', cat: 'Hammocks' as CollectionCategory },
                { label: 'Electrolytes & Collagen', cat: 'Loungers & Daybeds' as CollectionCategory },
                { label: 'Skincare (Deep Lift®)', cat: 'Outdoor lounge chairs' as CollectionCategory },
                { label: 'Haircare & Bundles', cat: 'Ottomans & footstools' as CollectionCategory },
              ].map((link) => (
                <button
                  key={link.label}
                  type="button"
                  onClick={() => {
                    setShopDropdownOpen(false);
                    onNavigateCollection(link.cat);
                  }}
                  className="p-3 bg-[#F7F7F7] hover:bg-[#F7E500] text-left font-medium transition-colors cursor-pointer"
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
