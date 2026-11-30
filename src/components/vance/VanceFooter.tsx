import React, { useState } from 'react';
import { ChevronRight, Plus, Minus } from 'lucide-react';
import { CollectionCategory } from '../../data/catalog';
import { DrChilliMonogram } from './DrChilliLogo';

interface VanceFooterProps {
  lang?: 'en' | 'ar';
  onSelectCategory: (cat: CollectionCategory) => void;
  onOpenModal: (modal: 'trade' | 'account' | 'materials') => void;
}

const FOOTER_COLUMNS = [
  {
    headingEn: 'SHOP',
    headingAr: 'تسوّق',
    links: [
      { en: 'Hot Sauces (15)', ar: 'الصلصات الحارة (١٥)', cat: 'Loungers & Daybeds' as CollectionCategory },
      { en: 'Mabooch', ar: 'المعبوج', cat: 'Ottomans & footstools' as CollectionCategory },
      { en: 'Spices', ar: 'التوابل والبهارات', cat: 'Side Tables' as CollectionCategory },
      { en: 'Achar', ar: 'الأجار والمخللات', cat: 'Outdoor lounge chairs' as CollectionCategory },
      { en: 'All Products', ar: 'جميع المنتجات', cat: 'All' as CollectionCategory },
    ],
  },
  {
    headingEn: 'INTENSITY',
    headingAr: 'درجات الحرارة',
    links: [
      { en: 'Mild — Flavor First', ar: 'معتدل — النكهة أولاً', cat: 'Hammocks' as CollectionCategory },
      { en: 'Hot — Classic Kick', ar: 'حار — حرارة متوازنة', cat: 'Loungers & Daybeds' as CollectionCategory },
      { en: 'Extreme & Madness', ar: 'حار جداً وجنوني', cat: 'Bean bags' as CollectionCategory },
      { en: 'Recipes & Pairings', ar: 'وصفات وتقديم', modal: 'materials' as const },
    ],
  },
  {
    headingEn: 'COMPANY',
    headingAr: 'عن د. تشيلي',
    links: [
      { en: 'Our Story', ar: 'قصتنا', modal: 'materials' as const },
      { en: 'Small-Batch Craft', ar: 'صناعة يدوية محدودة', modal: 'materials' as const },
      { en: 'Bahrain Stockists', ar: 'مواقعنا في البحرين', modal: 'trade' as const },
      { en: 'Contact Us', ar: 'تواصل معنا', modal: 'trade' as const },
      { en: 'Restaurant & Wholesale', ar: 'توريد المطاعم', modal: 'trade' as const },
    ],
  },
  {
    headingEn: 'SUPPORT',
    headingAr: 'الدعم',
    links: [
      { en: 'Bahrain Delivery', ar: 'التوصيل في البحرين', modal: 'account' as const },
      { en: 'Check Order Status', ar: 'متابعة الطلب', modal: 'account' as const },
      { en: 'FAQs', ar: 'الأسئلة الشائعة', modal: 'materials' as const },
      { en: 'Terms & Conditions', ar: 'الشروط والأحكام', cat: 'All' as CollectionCategory },
      { en: 'Privacy Policy', ar: 'سياسة الخصوصية', cat: 'All' as CollectionCategory },
    ],
  },
];

export const VanceFooter: React.FC<VanceFooterProps> = ({
  lang = 'en',
  onSelectCategory,
  onOpenModal,
}) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [openAccordion, setOpenAccordion] = useState<string | null>('SHOP');
  const isAr = lang === 'ar';

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="bg-[#FFFFFF] text-[#111111] border-t border-[#E8E8E8]">
      <div className="max-w-[1440px] mx-auto px-5 md:px-9 pt-10 pb-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-10">
          {/* Left Newsletter + Social Column */}
          <div className="lg:col-span-5 max-w-[390px] space-y-4">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#111111]">
              {isAr ? 'احصل على جرعتك اليومية من الحرارة' : 'GET YOUR DAILY DOSE OF HEAT'}
            </h3>
            <p className="text-[12px] leading-[1.6] text-[#333333]">
              {isAr
                ? 'انضم إلينا للنكهات الجديدة، الوصفات، والعروض الحصرية في البحرين.'
                : 'Join the list for small-batch drops, Bahrain recipes, and exclusive offers from Dr. Chilli.'}
            </p>

            {subscribed ? (
              <p className="py-2.5 text-[12px] text-[#D7191F] font-medium">
                {isAr
                  ? 'شكراً لك. تم تسجيلك في نشرة د. تشيلي.'
                  : 'Thank you. You are subscribed to Dr. Chilli updates.'}
              </p>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="flex items-center border-b border-[#BDBDBD] pb-2 pt-1"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={isAr ? 'أدخل بريدك الإلكتروني' : 'Enter your email address'}
                  className="flex-1 bg-transparent text-[12px] text-[#111111] placeholder:text-[#767676] outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to newsletter"
                  className="p-1 text-[#111111] hover:opacity-65 cursor-pointer"
                >
                  <ChevronRight className={`w-4 h-4 stroke-[1.4] ${isAr ? 'rotate-180' : ''}`} />
                </button>
              </form>
            )}

            <p className="text-[10px] leading-[1.55] text-[#666666]">
              {isAr
                ? '*بالمتابعة، فإنك توافق على شروط د. تشيلي وسياسة الخصوصية لتلقي التحديثات.'
                : '*By proceeding, you agree to the Dr. Chilli Terms & Conditions, have read our Privacy Policy, and consent to receiving brand updates.'}
            </p>

            {/* Minimal Social Icon Row */}
            <div className="pt-2 flex items-center gap-5 text-[#111111]">
              <a
                href="#instagram"
                onClick={(e) => {
                  e.preventDefault();
                  onSelectCategory('All');
                }}
                aria-label="Instagram @dr.chilli.bh"
                className="hover:opacity-65 inline-flex items-center gap-1.5 text-[11px] font-medium"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-none stroke-current stroke-[1.6]">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" className="fill-current stroke-none" />
                </svg>
                <span>@dr.chilli.bh</span>
              </a>
              <a
                href="#tiktok"
                onClick={(e) => {
                  e.preventDefault();
                  onSelectCategory('All');
                }}
                aria-label="TikTok"
                className="text-[13px] font-bold hover:opacity-65"
              >
                ♪
              </a>
              <a
                href="#whatsapp"
                onClick={(e) => {
                  e.preventDefault();
                  onOpenModal('trade');
                }}
                aria-label="WhatsApp"
                className="text-[11px] font-semibold hover:opacity-65"
              >
                WA
              </a>
            </div>

            {/* Mobile & Landline Contact Details */}
            <div className="pt-2 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-[11px] text-[#333333]">
              <a
                href="tel:+97337727227"
                className="hover:text-[#000000] hover:underline underline-offset-4"
              >
                {isAr ? 'الموبايل: ' : 'Mobile: '}
                <span dir="ltr" className="tabular-nums font-medium">
                  +973 37727227
                </span>
              </a>
              <a
                href="tel:+97377989999"
                className="hover:text-[#000000] hover:underline underline-offset-4"
              >
                {isAr ? 'الهاتف الثابت: ' : 'Landline: '}
                <span dir="ltr" className="tabular-nums font-medium">
                  +973 77989999
                </span>
              </a>
            </div>
          </div>

          {/* Right Link Columns: Desktop 4-col grid, Mobile +/- accordions */}
          <div className="lg:col-span-7">
            <div className="hidden md:grid md:grid-cols-4 gap-8">
              {FOOTER_COLUMNS.map((col) => (
                <div key={col.headingEn} className="space-y-3">
                  <h4 className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#111111]">
                    {isAr ? col.headingAr : col.headingEn}
                  </h4>
                  <ul className="space-y-2">
                    {col.links.map((item) => (
                      <li key={item.en}>
                        <button
                          type="button"
                          onClick={() =>
                            'modal' in item && item.modal
                              ? onOpenModal(item.modal)
                              : onSelectCategory(item.cat || 'All')
                          }
                          className="text-[11px] text-[#333333] hover:text-[#000000] hover:underline underline-offset-4 text-left cursor-pointer"
                        >
                          {isAr ? item.ar : item.en}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Mobile + / - Accordions */}
            <div className="md:hidden divide-y divide-[#DFDFDF] border-y border-[#DFDFDF]">
              {FOOTER_COLUMNS.map((col) => {
                const isOpen = openAccordion === col.headingEn;
                return (
                  <div key={col.headingEn}>
                    <button
                      type="button"
                      onClick={() =>
                        setOpenAccordion(isOpen ? null : col.headingEn)
                      }
                      className="w-full py-3.5 flex items-center justify-between text-left cursor-pointer"
                    >
                      <span className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#111111]">
                        {isAr ? col.headingAr : col.headingEn}
                      </span>
                      {isOpen ? (
                        <Minus className="w-4 h-4 text-[#111111] stroke-[1.5]" />
                      ) : (
                        <Plus className="w-4 h-4 text-[#111111] stroke-[1.5]" />
                      )}
                    </button>
                    {isOpen && (
                      <ul className="pb-4 space-y-2.5">
                        {col.links.map((item) => (
                          <li key={item.en}>
                            <button
                              type="button"
                              onClick={() =>
                                'modal' in item && item.modal
                                  ? onOpenModal(item.modal)
                                  : onSelectCategory(item.cat || 'All')
                              }
                              className="text-[12px] text-[#444444] hover:text-[#111111] text-left cursor-pointer"
                            >
                              {isAr ? item.ar : item.en}
                            </button>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Country Row + Custom Dr. Chilli ECG Monogram */}
        <div className="pt-5 border-t border-[#E5E5E5] flex items-center justify-between text-[11px] text-[#555555]">
          <button
            type="button"
            onClick={() => onOpenModal('trade')}
            className="inline-flex items-center gap-1.5 hover:text-[#111111] cursor-pointer"
          >
            <span>{isAr ? 'البحرين (BHD)' : 'Bahrain (BHD)'}</span>
            <ChevronRight className={`w-3 h-3 ${isAr ? 'rotate-180' : ''}`} />
          </button>

          <div className="flex items-center gap-4">
            <span>
              {isAr
                ? '© ٢٠٢٦ د. تشيلي. جميع الحقوق محفوظة.'
                : '© 2026 Dr. Chilli · Spice Up Your Life'}
            </span>
            <span
              aria-label="Dr. Chilli Heartbeat Chilli Mark"
              className="inline-flex items-center justify-center text-[#111111]"
            >
              <DrChilliMonogram className="w-8 h-5" />
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
