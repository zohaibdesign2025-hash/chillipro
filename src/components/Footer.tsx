import React, { useState } from 'react';
import { ChevronRight, Check, Plus, Minus, Instagram } from 'lucide-react';
import { CollectionCategory } from '../data/catalog';
import { BrandTheme } from '../data/absoluteCollagenCatalog';
import { DrChilliMonogram } from './vance/DrChilliLogo';

interface FooterProps {
  brandTheme?: BrandTheme;
  onNavigateCollection: (cat: CollectionCategory) => void;
  onNavigateHomeSection: (sectionId: string) => void;
  onOpenModal: (modal: 'trade' | 'account' | 'materials') => void;
}

const FOOTER_LINK_GROUPS: Array<{
  id: string;
  heading: string;
  items: Array<{
    label: string;
    cat?: CollectionCategory;
    section?: string;
    modal?: 'trade' | 'account' | 'materials';
    href?: string;
  }>;
}> = [
  {
    id: 'shop',
    heading: 'SHOP',
    items: [
      { label: 'Hot Sauces', cat: 'Loungers & Daybeds' },
      { label: 'Mild Sauces', cat: 'Hammocks' },
      { label: 'Extreme Collection', cat: 'Bean bags' },
      { label: 'Wanaseh Chili Olives', cat: 'Outdoor lounge chairs' },
      { label: 'Ala Kyfik & Maabooch', cat: 'Ottomans & footstools' },
      { label: 'Gift Sets', cat: 'Side Tables' },
    ],
  },
  {
    id: 'tiers',
    heading: 'HEAT LEVELS & CRAFT',
    items: [
      { label: 'Mild — Flavor First', cat: 'Hammocks' },
      { label: 'Hot — Serious Kick', cat: 'Loungers & Daybeds' },
      { label: 'Extreme — Handle With Care', cat: 'Bean bags' },
      { label: 'Heat & Recipes Guide', modal: 'materials' },
      { label: 'Our Story', section: 'our-story' },
      { label: 'Kitchen Journals', section: 'article-cards' },
    ],
  },
  {
    id: 'support',
    heading: 'BAHRAIN & SUPPORT',
    items: [
      { label: 'Bahrain Delivery & Stockists', modal: 'trade' },
      { label: 'Wholesale & Catering', modal: 'trade' },
      { label: 'Orders & Account', modal: 'account' },
      { label: '@dr.chilli.bh Instagram', section: 'socials' },
      { label: 'Call +973 37727227', href: 'tel:+97337727227' },
      { label: 'Landline +973 77989999', href: 'tel:+97377989999' },
    ],
  },
];

export const Footer: React.FC<FooterProps> = ({
  onNavigateCollection,
  onNavigateHomeSection,
  onOpenModal,
}) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [email, setEmail] = useState('');
  const [firstName, setFirstName] = useState('');
  const [openMobileGroup, setOpenMobileGroup] = useState<string | null>('shop');

  const handleStepSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 1) {
      if (!email.trim() || !email.includes('@')) return;
      setStep(2);
    } else if (step === 2) {
      setStep(3);
    }
  };

  const handleItemClick = (item: (typeof FOOTER_LINK_GROUPS)[number]['items'][number]) => {
    if (item.cat) {
      onNavigateCollection(item.cat);
    } else if (item.modal) {
      onOpenModal(item.modal);
    } else if (item.section) {
      onNavigateHomeSection(item.section);
    }
  };

  return (
    <footer className="bg-[#FFFFFF] text-[#141010] pt-16 pb-8 border-t border-[#E5E5E5]">
      <div className="max-w-[1440px] mx-auto px-5 md:px-8">
        {/* Newsletter Block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 pb-14">
          <div className="lg:col-start-2 lg:col-span-10 space-y-4">
            <p className="text-[10px] uppercase tracking-[0.08em] font-semibold text-[#D7191F]">
              GET YOUR DAILY DOSE OF HEAT
            </p>
            <p className="text-[13px] text-[#5C5951] max-w-xl">
              Subscribe for new small-batch sauce drops, limited Wanaseh olive jars, and Bahrain kitchen recipes.
            </p>

            {step === 3 ? (
              <div className="py-4 border-b border-[#D7D4CF] flex items-center gap-3 text-[18px] text-[#262525]">
                <Check className="w-5 h-5 text-[#D7191F]" />
                <span>
                  Thanks for subscribing{firstName ? `, ${firstName}` : ''}. Spice up your life!
                </span>
              </div>
            ) : (
              <form
                onSubmit={handleStepSubmit}
                className="flex items-center justify-between gap-4 border-b border-[#D7D4CF] pb-3.5"
              >
                {step === 1 ? (
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address*"
                    aria-label="Enter your email address"
                    className="w-full bg-transparent text-[26px] sm:text-[32px] md:text-[38px] font-normal tracking-[-0.02em] text-[#141010] placeholder:text-[#5C5951]/70 focus:outline-none"
                  />
                ) : (
                  <input
                    type="text"
                    required
                    autoFocus
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="Your first name*"
                    aria-label="Your first name"
                    className="w-full bg-transparent text-[26px] sm:text-[32px] md:text-[38px] font-normal tracking-[-0.02em] text-[#141010] placeholder:text-[#5C5951]/70 focus:outline-none"
                  />
                )}

                <button
                  type="submit"
                  aria-label="Next newsletter step"
                  className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#D7D4CF] text-[11px] text-[#5C5951] tabular-nums hover:border-[#D7191F] hover:text-[#D7191F] transition-colors shrink-0 cursor-pointer"
                >
                  <span>{step}/2</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Middle Contact, Kingdom Coverage & Navigation Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-4 pb-14">
          <div className="lg:col-start-2 lg:col-span-4 divide-y divide-[#D7D4CF]">
            <div className="pb-5 space-y-1.5">
              <p className="text-[13px] font-medium text-[#141010]">
                Dr. Chilli Bahrain Concierge
              </p>
              <p className="text-[12px] text-[#5C5951]">hello@drchilli.bh</p>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[12px] tabular-nums text-[#262525]">
                <a href="tel:+97337727227" className="hover:text-[#D7191F] underline underline-offset-4">
                  Mobile: +973 37727227
                </a>
                <a href="tel:+97377989999" className="hover:text-[#D7191F] underline underline-offset-4">
                  Landline: +973 77989999
                </a>
              </div>
            </div>

            <div className="py-5 space-y-1.5">
              <p className="text-[13px] font-medium text-[#141010]">
                Kingdom-Wide Dispatch &amp; Stockists
              </p>
              <p className="text-[12px] leading-[1.55] text-[#5C5951]">
                Same-day island delivery across Manama, Seef District, Adliya Block 338, Riffa, Muharraq &amp; Saar.
              </p>
            </div>

            <div className="pt-5 space-y-2">
              <p className="text-[13px] font-medium text-[#141010]">
                Three Calibrated Heat Tiers
              </p>
              <p className="text-[12px] leading-[1.55] text-[#5C5951]">
                Gold Mild (Lumi, Isbar Bahrini, Toot Baharain) · Chilli Red Hot (Red Habanero, Cayenne, Wanaseh) · Extreme (Ghost, Cobra, Maabooch Shagra).
              </p>
              <a
                href="https://www.instagram.com/dr.chilli.bh/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 pt-1 text-[12px] font-medium text-[#D7191F] hover:underline underline-offset-4"
              >
                <Instagram className="w-3.5 h-3.5" />
                <span>@dr.chilli.bh</span>
              </a>
            </div>
          </div>

          {/* Mobile +/- Accordions */}
          <div className="md:hidden divide-y border-t border-b divide-[#D7D4CF] border-[#D7D4CF]">
            {FOOTER_LINK_GROUPS.map((group) => {
              const isOpen = openMobileGroup === group.id;
              return (
                <div key={group.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenMobileGroup(isOpen ? null : group.id)}
                    className="w-full py-4 flex items-center justify-between text-left text-[11px] uppercase tracking-[0.09em] font-semibold text-[#141010] cursor-pointer"
                  >
                    <span>{group.heading}</span>
                    {isOpen ? (
                      <Minus className="w-4 h-4 stroke-[1.6]" />
                    ) : (
                      <Plus className="w-4 h-4 stroke-[1.6]" />
                    )}
                  </button>
                  {isOpen && (
                    <ul className="pb-4 space-y-2 text-[13px] text-[#262525] pl-0 list-none m-0">
                      {group.items.map((item) => (
                        <li key={item.label}>
                          {item.href ? (
                            <a href={item.href} className="hover:text-[#D7191F] hover:underline">
                              {item.label}
                            </a>
                          ) : (
                            <button
                              type="button"
                              onClick={() => handleItemClick(item)}
                              className="hover:text-[#D7191F] hover:underline cursor-pointer text-left"
                            >
                              {item.label}
                            </button>
                          )}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            })}
          </div>

          {/* Desktop 3-Column Dr. Chilli Sitemap */}
          <div className="hidden md:grid lg:col-start-6 lg:col-span-6 grid-cols-3 gap-8">
            {FOOTER_LINK_GROUPS.map((group) => (
              <div key={group.id} className="space-y-3">
                <p className="text-[10px] uppercase tracking-[0.08em] font-semibold text-[#D7191F]">
                  {group.heading}
                </p>
                <ul className="space-y-2 text-[12px] text-[#141010] pl-0 list-none m-0">
                  {group.items.map((item) => (
                    <li key={item.label}>
                      {item.href ? (
                        <a href={item.href} className="hover:text-[#D7191F] hover:underline">
                          {item.label}
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleItemClick(item)}
                          className="hover:text-[#D7191F] hover:underline cursor-pointer text-left"
                        >
                          {item.label}
                        </button>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-6 border-t border-[#D7D4CF] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[11px] text-[#5C5951]">
          <p>© 2026 Dr. Chilli Bahrain · Spice Up Your Life. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => onOpenModal('materials')}
              className="hover:text-[#141010] cursor-pointer"
            >
              Ingredients &amp; Heat Specs
            </button>
            <button
              type="button"
              onClick={() => onOpenModal('trade')}
              className="hover:text-[#141010] cursor-pointer"
            >
              Wholesale &amp; Delivery Terms
            </button>
            <span className="inline-flex items-center gap-2 text-[#141010] font-medium">
              <span>Bahrain (BHD) · Crafted in Bahrain</span>
              <DrChilliMonogram className="w-7 h-4" />
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
