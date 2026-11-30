import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronRight, ChevronLeft } from 'lucide-react';
import { CollectionCategory } from '../../data/catalog';
import { VANCE_EDITORIAL_VISUALS } from '../../data/vanceVisuals';

interface VanceMegaMenuDrawerProps {
  open: boolean;
  lang?: 'en' | 'ar';
  onClose: () => void;
  onNavigateCollection: (cat: CollectionCategory) => void;
  onOpenAppointment: () => void;
}

type PrimarySectionKey = 'sauces' | 'mabooch' | 'spices' | 'achar' | 'intensity' | 'story';

interface SubLinkItem {
  label: string;
  labelAr: string;
  italic?: boolean;
  category: CollectionCategory;
}

const PRIMARY_ITEMS: Array<{
  key: PrimarySectionKey;
  label: string;
  labelAr: string;
  isRed?: boolean;
}> = [
  { key: 'sauces', label: 'Hot Sauces (15)', labelAr: 'الصلصات الحارة (١٥)', isRed: true },
  { key: 'mabooch', label: 'Mabooch', labelAr: 'المعبوج' },
  { key: 'spices', label: 'Spices', labelAr: 'التوابل والبهارات' },
  { key: 'achar', label: 'Achar', labelAr: 'الأجار والمخللات' },
  { key: 'intensity', label: 'Shop by Intensity', labelAr: 'حسب درجة الحرارة' },
  { key: 'story', label: 'Our Story', labelAr: 'قصتنا' },
];

const SUB_MENU_MAP: Record<PrimarySectionKey, SubLinkItem[]> = {
  sauces: [
    { label: 'All Hot Sauces (15 Items)', labelAr: 'جميع الصلصات الحارة (١٥ منتج)', italic: true, category: 'Loungers & Daybeds' },
    { label: 'Lumi · Isbar Bahrini · Toot Baharain', labelAr: 'لومي · إصبار بحريني · توت بحريني', category: 'Hammocks' },
    { label: 'Mango Tango · Red Habanero · Cayenne', labelAr: 'مانجو تانجو · هابينيرو · كايين', category: 'Loungers & Daybeds' },
    { label: 'Ghost · Cobra · Volcano · Madness Reaper', labelAr: 'شبح الفلفل · كوبرا · بركان · مادنس', category: 'Bean bags' },
    { label: 'All Products', labelAr: 'جميع المنتجات', category: 'All' },
  ],
  mabooch: [
    { label: 'All Mabooch Jars', labelAr: 'جميع أنواع المعبوج', italic: true, category: 'Ottomans & footstools' },
    { label: 'Maabooch Shagra', labelAr: 'معبوج شقراء', category: 'Ottomans & footstools' },
    { label: 'Ala Kyfik Crushed Chilli', labelAr: 'معبوج على كيفك', category: 'Ottomans & footstools' },
    { label: 'Green Chilli & Madness Mabooch', labelAr: 'معبوج أخضر ومعبوج مادنس', category: 'Ottomans & footstools' },
  ],
  spices: [
    { label: 'All Spices & Seasonings', labelAr: 'جميع التوابل والبهارات', italic: true, category: 'Side Tables' },
    { label: 'Bahraini Crushed Chilli Flakes', labelAr: 'رقائق الفلفل البحريني', category: 'Side Tables' },
    { label: 'Shagra Chilli Spice Powder', labelAr: 'بودرة فلفل شقراء', category: 'Side Tables' },
    { label: 'Smoked Chilli BBQ Rub & Lumi Seasoning', labelAr: 'بهارات الشواء وتتيلة اللومي', category: 'Side Tables' },
  ],
  achar: [
    { label: 'All Achar & Pickles', labelAr: 'جميع أنواع الأجار والمخللات', italic: true, category: 'Outdoor lounge chairs' },
    { label: 'Wanaseh Chili Olives', labelAr: 'أجار زيتون وناسة', category: 'Outdoor lounge chairs' },
    { label: 'Mango Chilli & Spiced Lumi Achar', labelAr: 'أجار مانجو حار وأجار لومي', category: 'Outdoor lounge chairs' },
    { label: 'Mixed Fiery Achar', labelAr: 'أجار مشكل حار جداً', category: 'Outdoor lounge chairs' },
  ],
  intensity: [
    { label: 'Mild — Everyday Flavor', labelAr: 'معتدل — نكهة يومية', category: 'Hammocks' },
    { label: 'Hot — Classic Bahraini Kick', labelAr: 'حار — حرارة متوازنة', category: 'Loungers & Daybeds' },
    { label: 'Extreme & Madness — Maximum Heat', labelAr: 'حار جداً وجنوني — أقصى حرارة', category: 'Bean bags' },
  ],
  story: [
    { label: 'Flavor Is the Best Medicine', labelAr: 'النكهة هي أفضل دواء', italic: true, category: 'All' },
    { label: 'Small-Batch Craft in Bahrain', labelAr: 'صناعة يدوية في البحرين', category: 'All' },
    { label: 'Bahrain Stockists & Contact', labelAr: 'مواقعنا في البحرين', category: 'All' },
  ],
};

export const VanceMegaMenuDrawer: React.FC<VanceMegaMenuDrawerProps> = ({
  open,
  lang = 'en',
  onClose,
  onNavigateCollection,
  onOpenAppointment,
}) => {
  const isAr = lang === 'ar';
  const [activeKey, setActiveKey] = useState<PrimarySectionKey>('sauces');
  const [mobileSubView, setMobileSubView] = useState(false);

  const activeSubLinks = SUB_MENU_MAP[activeKey];

  const handleLinkClick = (cat: CollectionCategory, label: string) => {
    if (label === 'Bahrain Stockists & Contact') {
      onClose();
      onOpenAppointment();
      return;
    }
    onClose();
    onNavigateCollection(cat);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-50 bg-black/45 flex"
          onClick={onClose}
        >
          <motion.aside
            aria-label="Navigation menu"
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="bg-[#FFFFFF] text-[#111111] w-full md:w-[680px] h-full flex shadow-2xl overflow-hidden"
          >
            {/* Column 1: Featured Card + Primary Categories */}
            <div
              className={`w-full md:w-[300px] shrink-0 h-full overflow-y-auto border-r border-[#EAEAEA] flex flex-col justify-between ${
                mobileSubView ? 'hidden md:flex' : 'flex'
              }`}
            >
              <div>
                <div className="px-5 pt-4 pb-3 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close navigation menu"
                    className="p-1 text-[#111111] hover:opacity-65 cursor-pointer"
                  >
                    <X className="w-5 h-5 stroke-[1.35]" />
                  </button>
                </div>

                {/* Editorial Featured Card */}
                <div className="px-5 pb-6">
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onNavigateCollection('All');
                    }}
                    className="w-full text-left group cursor-pointer"
                  >
                    <div className="w-full aspect-[4/3] overflow-hidden bg-[#EAEAEA]">
                      <img
                        src={VANCE_EDITORIAL_VISUALS.edHotSaucesFort}
                        alt="Dr. Chilli Bahraini Sauces"
                        className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                    <p className="mt-2.5 text-[12px] font-semibold tracking-[0.01em] text-[#111111]">
                      {isAr ? 'وصفات د. تشيلي — البحرين' : 'Dr. Chilli — Spice Up Your Life'}
                    </p>
                  </button>
                </div>

                {/* Primary Navigation List */}
                <nav className="px-5 pb-8 space-y-5">
                  {PRIMARY_ITEMS.map((item) => {
                    const isActive = activeKey === item.key;
                    return (
                      <button
                        key={item.key}
                        type="button"
                        onMouseEnter={() => setActiveKey(item.key)}
                        onClick={() => {
                          setActiveKey(item.key);
                          setMobileSubView(true);
                        }}
                        className={`w-full flex items-center justify-between text-left text-[14px] transition-opacity hover:opacity-70 cursor-pointer ${
                          item.isRed
                            ? 'text-[#D7191F] font-normal'
                            : isActive
                            ? 'text-[#111111] font-semibold'
                            : 'text-[#111111] font-normal'
                        }`}
                      >
                        <span>{isAr ? item.labelAr : item.label}</span>
                        {isActive && (
                          <ChevronRight className={`w-4 h-4 stroke-[1.5] text-[#111111] ${isAr ? 'rotate-180' : ''}`} />
                        )}
                      </button>
                    );
                  })}
                </nav>
              </div>
            </div>

            {/* Column 2: Contextual Sub-Categories + Editorial Insert */}
            <div
              className={`flex-1 h-full overflow-y-auto px-7 md:px-9 py-5 flex flex-col justify-between ${
                mobileSubView ? 'flex' : 'hidden md:flex'
              }`}
            >
              <div>
                {/* Mobile Back Bar */}
                <div className="md:hidden flex items-center justify-between pb-4 mb-4 border-b border-[#EAEAEA]">
                  <button
                    type="button"
                    onClick={() => setMobileSubView(false)}
                    className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#111111] cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span className="capitalize">{activeKey}</span>
                  </button>
                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close navigation menu"
                    className="p-1 text-[#111111]"
                  >
                    <X className="w-5 h-5 stroke-[1.35]" />
                  </button>
                </div>

                <ul className="space-y-4 pt-1">
                  {activeSubLinks.map((sub) => (
                    <li key={sub.label}>
                      <button
                        type="button"
                        onClick={() => handleLinkClick(sub.category, sub.label)}
                        className={`text-left text-[13px] text-[#111111] hover:underline underline-offset-4 cursor-pointer ${
                          sub.italic ? 'italic' : ''
                        }`}
                      >
                        {isAr ? sub.labelAr : sub.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Bottom Editorial Visual */}
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onNavigateCollection('Bean bags');
                }}
                className="mt-8 block w-full aspect-[4/3] overflow-hidden bg-[#141010] group cursor-pointer shrink-0"
              >
                <img
                  src={VANCE_EDITORIAL_VISUALS.realJarsLineup}
                  alt="Dr. Chilli Wanaseh, Ala Kyfik & Maabooch Shagra"
                  className="w-full h-full object-cover object-center scale-[1.24] transition-transform duration-500 group-hover:scale-[1.28]"
                />
              </button>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
