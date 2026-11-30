import React, { useId, useState } from 'react';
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
  const igGradId = useId();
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

            {/* Full-Color Brand Social Logos & Links */}
            <div className="pt-2 flex flex-wrap items-center gap-4 text-[#111111]">
              {/* Instagram */}
              <a
                href="https://www.instagram.com/dr.chilli.bh/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Dr. Chilli on Instagram"
                className="inline-flex items-center gap-2 text-[12px] font-medium hover:text-[#DD2A7B] hover:-translate-y-0.5 transition-all"
              >
                <svg viewBox="0 0 24 24" className="w-6 h-6 shrink-0" aria-hidden="true">
                  <defs>
                    <linearGradient id={igGradId} x1="0%" y1="100%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#F58529" />
                      <stop offset="45%" stopColor="#DD2A7B" />
                      <stop offset="78%" stopColor="#8134AF" />
                      <stop offset="100%" stopColor="#515BD4" />
                    </linearGradient>
                  </defs>
                  <rect x="1.5" y="1.5" width="21" height="21" rx="6" fill={`url(#${igGradId})`} />
                  <rect
                    x="5.5"
                    y="5.5"
                    width="13"
                    height="13"
                    rx="4"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="1.7"
                  />
                  <circle cx="12" cy="12" r="3.1" fill="none" stroke="#FFFFFF" strokeWidth="1.7" />
                  <circle cx="16.2" cy="7.8" r="1" fill="#FFFFFF" />
                </svg>
                <span>@dr.chilli.bh</span>
              </a>

              {/* TikTok */}
              <a
                href="https://www.tiktok.com/@dr.chilli.bh"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Dr. Chilli on TikTok"
                className="inline-flex items-center gap-2 text-[12px] font-medium hover:text-[#111111] hover:-translate-y-0.5 transition-all"
              >
                <svg viewBox="0 0 24 24" className="w-6 h-6 shrink-0" aria-hidden="true">
                  <rect x="1.5" y="1.5" width="21" height="21" rx="6" fill="#111111" />
                  {/* Cyan Offset Note */}
                  <path
                    d="M14.2 5.4v8.2a3.3 3.3 0 1 1-2.5-3.2v1.9a1.5 1.5 0 1 0 1.1 1.4V5.4h1.4c.3 1.4 1.4 2.5 2.8 2.8v1.6a4.5 4.5 0 0 1-2.8-1.1z"
                    fill="#25F4EE"
                    transform="translate(-0.6 -0.5)"
                  />
                  {/* Magenta/Red Offset Note */}
                  <path
                    d="M14.2 5.4v8.2a3.3 3.3 0 1 1-2.5-3.2v1.9a1.5 1.5 0 1 0 1.1 1.4V5.4h1.4c.3 1.4 1.4 2.5 2.8 2.8v1.6a4.5 4.5 0 0 1-2.8-1.1z"
                    fill="#FE2C55"
                    transform="translate(0.6 0.5)"
                  />
                  {/* Crisp White Center Note */}
                  <path
                    d="M14.2 5.4v8.2a3.3 3.3 0 1 1-2.5-3.2v1.9a1.5 1.5 0 1 0 1.1 1.4V5.4h1.4c.3 1.4 1.4 2.5 2.8 2.8v1.6a4.5 4.5 0 0 1-2.8-1.1z"
                    fill="#FFFFFF"
                  />
                </svg>
                <span>TikTok</span>
              </a>

              {/* WhatsApp */}
              <a
                href="https://wa.me/97337727227"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with Dr. Chilli on WhatsApp"
                className="inline-flex items-center gap-2 text-[12px] font-medium hover:text-[#128C7E] hover:-translate-y-0.5 transition-all"
              >
                <svg viewBox="0 0 24 24" className="w-6 h-6 shrink-0" aria-hidden="true">
                  <path
                    d="M12 2C6.48 2 2 6.48 2 12c0 1.85.5 3.58 1.38 5.07L2.1 21.8l4.86-1.25A9.93 9.93 0 0 0 12 22c5.52 0 10-4.48 10-10S17.52 2 12 2z"
                    fill="#25D366"
                  />
                  <path
                    d="M16.95 14.55c-.26-.13-1.56-.77-1.8-.86-.24-.09-.42-.13-.59.13-.17.26-.68.86-.83 1.03-.15.17-.31.2-.57.07-.26-.13-1.11-.41-2.11-1.31-.78-.7-1.31-1.56-1.46-1.82-.15-.26-.02-.4.11-.53.12-.12.26-.31.4-.46.13-.15.17-.26.26-.44.09-.17.04-.33-.02-.46-.07-.13-.59-1.43-.81-1.95-.21-.51-.43-.44-.59-.45h-.51c-.17 0-.46.07-.7.33-.24.26-.92.9-.92 2.19s.94 2.54 1.08 2.71c.13.17 1.86 2.84 4.5 3.98.63.27 1.12.43 1.5.56.63.2 1.2.17 1.66.1.51-.08 1.56-.64 1.78-1.25.22-.61.22-1.14.15-1.25-.06-.11-.24-.17-.5-.3z"
                    fill="#FFFFFF"
                  />
                </svg>
                <span>WhatsApp</span>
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
