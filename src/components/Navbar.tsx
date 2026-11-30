import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Search, Bookmark, User, ShoppingBag } from 'lucide-react';
import {
  CurrencyConfig,
  IMAGES,
  CollectionCategory,
} from '../data/catalog';

import { DrChilliLogo } from './vance/DrChilliLogo';

const ANNOUNCEMENTS = [
  'Small-batch Bahraini hot sauces, chili olives & pastes',
  'Same-day Bahrain delivery · +973 37727227 | +973 77989999',
  'Three heat prescriptions: Mild, Hot & Extreme — Spice Up Your Life',
];

interface NavbarProps {
  solidHeader?: boolean;
  cartCount: number;
  savedCount: number;
  currency: CurrencyConfig;
  onChangeCurrency: (currency: CurrencyConfig) => void;
  onOpenCart: () => void;
  onOpenSaved: () => void;
  onNavigateHome: () => void;
  onNavigateCollection: (category: CollectionCategory) => void;
  onNavigateAbout: () => void;
  onOpenSearch: () => void;
  onOpenModal: (modal: 'trade' | 'account' | 'materials') => void;
}

const MEGAMENU_LINKS: Array<{ label: string; category: CollectionCategory }> = [
  { label: 'Hot Sauces', category: 'Loungers & Daybeds' },
  { label: 'Extreme Collection', category: 'Bean bags' },
  { label: 'Mild Collection', category: 'Hammocks' },
  { label: 'Chili Olives (Wanaseh)', category: 'Outdoor lounge chairs' },
  { label: 'Chilli Pastes (Ala Kyfik & Maabooch)', category: 'Ottomans & footstools' },
  { label: 'Gift Sets', category: 'Side Tables' },
  { label: 'Mini Trio & Add-Ons', category: 'Accessories' },
];

export const Navbar: React.FC<NavbarProps> = ({
  solidHeader = false,
  cartCount,
  savedCount,
  currency,
  onChangeCurrency,
  onOpenCart,
  onOpenSaved,
  onNavigateHome,
  onNavigateCollection,
  onNavigateAbout,
  onOpenSearch,
  onOpenModal,
}) => {
  const [announcementIndex, setAnnouncementIndex] = useState(0);
  const [showAnnouncement, setShowAnnouncement] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setAnnouncementIndex((prev) => (prev + 1) % ANNOUNCEMENTS.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isLightOverlay = false;

  const handleSelectCollection = (cat: CollectionCategory) => {
    setMegaMenuOpen(false);
    setMobileMenuOpen(false);
    onNavigateCollection(cat);
  };

  return (
    <div className="sticky top-0 left-0 right-0 z-40">
      {/* Announcement Strip */}
      {showAnnouncement && (
        <div className="relative h-[30px] bg-[#D7191F] text-[#FFF8F2] flex items-center justify-center px-8 text-[11px] tracking-[0.03em]">
          <p className="truncate text-center font-medium">
            {ANNOUNCEMENTS[announcementIndex]}
          </p>
          <button
            type="button"
            onClick={() => setShowAnnouncement(false)}
            aria-label="Dismiss announcement"
            className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-white/80 hover:text-white cursor-pointer"
          >
            <X className="w-3 h-3" />
          </button>
        </div>
      )}

      {/* 56px Main Navbar */}
      <header
        onMouseLeave={() => setMegaMenuOpen(false)}
        className={`relative transition-colors duration-200 ${
          isLightOverlay
            ? 'bg-transparent text-[#FFFFFF]'
            : 'bg-[#FFFFFF] text-[#141010] border-b border-[#D7D4CF]'
        }`}
      >
        <div className="max-w-[1440px] mx-auto h-[56px] px-5 md:px-8 flex items-center justify-between gap-6">
          {/* Left Group: Brand Logo + Shop, About, Heat & Recipes */}
          <div className="flex items-center gap-10 lg:gap-16">
            <button
              type="button"
              onClick={() => {
                setMegaMenuOpen(false);
                setMobileMenuOpen(false);
                onNavigateHome();
              }}
              aria-label="Dr. Chilli Home"
              className="whitespace-nowrap shrink-0 cursor-pointer flex items-center"
            >
              <DrChilliLogo />
            </button>

            <nav className="hidden md:flex items-center gap-7 text-[13px] font-normal">
              <button
                type="button"
                onMouseEnter={() => setMegaMenuOpen(true)}
                onClick={() => setMegaMenuOpen((prev) => !prev)}
                className="whitespace-nowrap shrink-0 hover:text-[#D7191F] transition-colors cursor-pointer"
              >
                Shop
              </button>
              <button
                type="button"
                onClick={() => {
                  setMegaMenuOpen(false);
                  onNavigateAbout();
                }}
                className="whitespace-nowrap shrink-0 hover:text-[#D7191F] transition-colors cursor-pointer"
              >
                About
              </button>
              <button
                type="button"
                onClick={() => {
                  setMegaMenuOpen(false);
                  onOpenModal('materials');
                }}
                className="whitespace-nowrap shrink-0 hover:text-[#D7191F] transition-colors cursor-pointer"
              >
                Heat &amp; Recipes
              </button>
            </nav>
          </div>

          {/* Right Group: Search, Bookmark/Saved, Account, Cart */}
          <div className="flex items-center gap-4 md:gap-5 shrink-0 text-[12px]">

            <button
              type="button"
              onClick={() => {
                setMegaMenuOpen(false);
                onOpenSearch();
              }}
              aria-label="Search products"
              className="hidden md:inline-flex p-2 hover:opacity-70 transition-opacity cursor-pointer"
            >
              <Search className="w-[18px] h-[18px] stroke-[1.5]" />
            </button>

            <button
              type="button"
              onClick={() => {
                setMegaMenuOpen(false);
                onOpenSaved();
              }}
              aria-label="Saved pieces"
              className="hidden md:inline-flex relative p-2 items-center hover:opacity-70 transition-opacity cursor-pointer"
            >
              <Bookmark className="w-[18px] h-[18px] stroke-[1.5]" />
              {savedCount > 0 && (
                <span className="ml-0.5 text-[10px] font-medium tabular-nums">
                  {savedCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                setMegaMenuOpen(false);
                onOpenModal('account');
              }}
              aria-label="Account"
              className="p-2 hover:opacity-70 transition-opacity cursor-pointer"
            >
              <User className="w-[18px] h-[18px] stroke-[1.5]" />
            </button>

            <button
              type="button"
              onClick={() => {
                setMegaMenuOpen(false);
                onOpenCart();
              }}
              aria-label="Open shopping cart"
              className="hidden md:inline-flex relative p-2 items-center gap-1 hover:opacity-70 transition-opacity cursor-pointer"
            >
              <ShoppingBag className="w-[18px] h-[18px] stroke-[1.5]" />
              {cartCount > 0 && (
                <span className="text-[11px] font-medium tabular-nums">
                  ({cartCount})
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="md:hidden p-2 -mr-2 cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Desktop Shop Megamenu matching reference screenshot exact layout */}
        <AnimatePresence>
          {megaMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="hidden md:block absolute left-0 right-0 top-[56px] bg-[#FFFFFF] text-[#000000] border-b border-[#D7D4CF] shadow-sm"
            >
              <div className="max-w-[1440px] mx-auto px-8 py-12 grid grid-cols-12 gap-8 items-start">
                {/* Left Vertical Category Stack */}
                <div className="col-span-5 space-y-2.5 text-[14px] text-[#262525]">
                  <ul className="space-y-2.5 pl-0 list-none m-0">
                    {MEGAMENU_LINKS.map((item) => (
                      <li key={item.label}>
                        <button
                          type="button"
                          onClick={() => handleSelectCollection(item.category)}
                          className="hover:opacity-65 transition-opacity text-left cursor-pointer"
                        >
                          {item.label}
                        </button>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-5">
                    <button
                      type="button"
                      onClick={() => handleSelectCollection('All')}
                      className="hover:opacity-65 transition-opacity text-left cursor-pointer"
                    >
                      Shop all
                    </button>
                  </div>
                </div>

                {/* Right 2 Editorial Portrait Cards */}
                <div className="col-span-7 grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => handleSelectCollection('Outdoor lounge chairs')}
                    className="group text-left cursor-pointer"
                  >
                    <div className="aspect-[4/4.6] w-full overflow-hidden bg-[#FFFFFF]">
                      <img
                        src={IMAGES.productSolaceChair}
                        alt="Wanaseh Chili Olives"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                      />
                    </div>
                    <p className="mt-2.5 text-[12px] text-[#262525]">Wanaseh Chili Olives</p>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setMegaMenuOpen(false);
                      onNavigateAbout();
                    }}
                    className="group text-left cursor-pointer"
                  >
                    <div className="aspect-[4/4.6] w-full overflow-hidden bg-[#FFFFFF]">
                      <img
                        src={IMAGES.editorialSanctuary}
                        alt="About Dr. Chilli"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                      />
                    </div>
                    <p className="mt-2.5 text-[12px] text-[#262525]">About Dr. Chilli</p>
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="md:hidden bg-[#FFFFFF] text-[#000000] border-b border-[#D7D4CF] px-5 py-5 space-y-1 max-h-[calc(100vh-86px)] overflow-y-auto"
            >
              {MEGAMENU_LINKS.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleSelectCollection(item.category)}
                  className="block w-full text-left py-2.5 border-b border-[#D7D4CF]/60 text-[15px]"
                >
                  {item.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => handleSelectCollection('All')}
                className="block w-full text-left py-2.5 border-b border-[#D7D4CF]/60 text-[15px] font-medium"
              >
                Shop all
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenModal('materials');
                }}
                className="block w-full text-left py-2.5 border-b border-[#D7D4CF]/60 text-[15px]"
              >
                Heat &amp; Recipes
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenModal('account');
                }}
                className="block w-full text-left py-2.5 border-b border-[#D7D4CF]/60 text-[15px]"
              >
                Account Login
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </div>
  );
};
