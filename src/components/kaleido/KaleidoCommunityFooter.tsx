import React, { useState } from 'react';
import { MapPin, Star, Check, ArrowRight, Plus, Minus } from 'lucide-react';
import { CollectionCategory } from '../../data/catalog';
import {
  KALEIDO_BOUTIQUES,
  KALEIDO_REVIEWS,
  KALEIDO_STANDARDS,
} from '../../data/kaleidoCatalog';
import { KALEIDO_VISUALS } from '../../data/kaleidoVisuals';

interface KaleidoCommunityFooterProps {
  onSelectCategory: (cat: CollectionCategory) => void;
  onOpenStandard: () => void;
}

export const KaleidoCommunityFooter: React.FC<KaleidoCommunityFooterProps> = ({
  onSelectCategory,
  onOpenStandard,
}) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [openFooterSection, setOpenFooterSection] = useState<string | null>('shop');

  return (
    <div className="bg-white text-[#1C1B19]">
      {/* The Kaleido Standard — Materials & Craftsmanship Section */}
      <section className="bg-[#FAF8F5] border-y border-[#EAE5DC] py-16 md:py-20">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-lg">
              <p className="text-[10px] uppercase tracking-[0.18em] text-[#B69156] font-semibold">
                THE KALEIDO STANDARD
              </p>
              <h2 className="font-serif-editorial text-[30px] md:text-[36px] text-[#1C1B19] mt-1 leading-tight">
                Accessible Luxury Without Compromise
              </h2>
            </div>
            <button
              type="button"
              onClick={onOpenStandard}
              className="self-start md:self-auto px-6 py-2.5 border border-[#1C1B19] text-[10px] uppercase tracking-[0.12em] font-semibold hover:bg-[#1C1B19] hover:text-white transition-colors cursor-pointer"
            >
              MATERIALS &amp; CARE GUIDE
            </button>
          </div>

          <div className="flex md:grid md:grid-cols-3 gap-5 overflow-x-auto md:overflow-visible no-scrollbar snap-x snap-mandatory -mx-5 px-5 md:mx-0 md:px-0 pb-2">
            {KALEIDO_STANDARDS.map((item) => (
              <div
                key={item.number}
                className="w-[78vw] sm:w-[54vw] md:w-auto shrink-0 snap-start bg-white border border-[#E5E0D7] p-7 space-y-3"
              >
                <span className="font-serif-editorial text-[26px] text-[#B69156] block leading-none">
                  {item.number}
                </span>
                <h3 className="text-[15px] font-medium text-[#1C1B19]">
                  {item.title}
                </h3>
                <p className="text-[13px] leading-[1.65] text-[#5C5951]">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Visit Our Singapore Boutiques Horizontal Scroller */}
      <section className="max-w-[1440px] mx-auto px-5 md:px-10 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-[10px] uppercase tracking-[0.18em] text-[#8A8279]">
              SINGAPORE RETAIL BOUTIQUES
            </p>
            <h2 className="font-serif-editorial text-[30px] md:text-[36px] leading-[1.1] text-[#1C1B19]">
              Try Your Stack In Person Across Singapore
            </h2>
            <p className="text-[13px] leading-[1.65] text-[#5C5951]">
              Visit our boutiques along Orchard Road and island-wide to get custom ear-stack styling or browse our 35-colour solitaire ring wall in daylight.
            </p>

            <div className="pt-2 space-y-2.5 max-h-[260px] overflow-y-auto pr-1">
              {KALEIDO_BOUTIQUES.map((store) => (
                <div
                  key={store.mall}
                  className="p-3.5 bg-[#F5F3EE] border border-[#E7E2D8] flex items-start justify-between gap-3"
                >
                  <div>
                    <p className="text-[13px] font-semibold text-[#1C1B19] flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#B69156]" />
                      <span>
                        {store.mall} · {store.unit}
                      </span>
                    </p>
                    <p className="text-[11px] text-[#6B655E] mt-0.5">
                      {store.highlight}
                    </p>
                  </div>
                  <span className="text-[10px] text-[#8A8279] whitespace-nowrap">
                    {store.hours}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 aspect-[16/11] bg-[#F5F3EE] overflow-hidden relative">
            <img
              src={KALEIDO_VISUALS.boutiqueFlatlay}
              alt="Kaleido linen travel jewellery case and gold pieces"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-4 left-4 right-4 sm:right-auto bg-white/95 backdrop-blur-xs p-5 max-w-sm border border-[#E3DED5] shadow-md">
              <p className="text-[10px] uppercase tracking-[0.12em] text-[#B69156] font-semibold">
                COMPLIMENTARY GIFT PERK
              </p>
              <p className="font-serif-editorial text-[20px] text-[#1C1B19] mt-0.5">
                Free Signature Linen Jewellery Box Over S$80
              </p>
              <button
                type="button"
                onClick={() => onSelectCategory('Accessories')}
                className="mt-2 inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.12em] font-semibold underline underline-offset-4 cursor-pointer"
              >
                <span>SEE CARE &amp; BOXES</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Love & @wearkaleido Social Feed */}
      <section className="border-t border-[#EAE5DC] py-16 bg-white">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10">
          <div className="text-center max-w-xl mx-auto mb-10 space-y-2">
            <p className="text-[10px] uppercase tracking-[0.18em] text-[#B69156] font-semibold">
              @WEARKALEIDO COMMUNITY
            </p>
            <h2 className="font-serif-editorial text-[28px] md:text-[34px] text-[#1C1B19]">
              Loved By Thousands Of Sensitive Ears
            </h2>
          </div>

          {/* 4 Customer Review Cards — Horizontal Scroller on Mobile */}
          <div className="flex md:grid md:grid-cols-4 gap-4 overflow-x-auto md:overflow-visible no-scrollbar snap-x snap-mandatory -mx-5 px-5 md:mx-0 md:px-0 pb-2">
            {KALEIDO_REVIEWS.map((rev) => (
              <article
                key={rev.author}
                className="w-[74vw] sm:w-[46vw] md:w-auto shrink-0 snap-start bg-[#FAF8F5] border border-[#EAE5DC] p-6 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex gap-0.5 text-[#B69156]">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star key={idx} className="w-3.5 h-3.5 fill-[#B69156]" />
                    ))}
                  </div>
                  <p className="text-[13px] leading-[1.6] text-[#2A2825]">
                    &ldquo;{rev.quote}&rdquo;
                  </p>
                </div>
                <div className="pt-3 border-t border-[#E5E0D7]">
                  <p className="text-[10px] uppercase tracking-[0.08em] font-semibold text-[#1C1B19]">
                    {rev.author}
                  </p>
                  <p className="text-[11px] text-[#767068] mt-0.5 truncate">
                    {rev.product}
                  </p>
                </div>
              </article>
            ))}
          </div>

          {/* 5-Tile Styled Social Gallery */}
          <div className="mt-10 grid grid-cols-2 sm:grid-cols-5 gap-2.5">
            {[
              { img: KALEIDO_VISUALS.heroEditorial, alt: 'Layered gold necklace style' },
              { img: KALEIDO_VISUALS.earStackEdit, alt: 'Triple piercing ear stack' },
              { img: KALEIDO_VISUALS.prodSolitaireRing, alt: 'Olive peridot & clear solitaire stack' },
              { img: KALEIDO_VISUALS.heroWaterproof, alt: 'Waterproof herringbone gold duo' },
              { img: KALEIDO_VISUALS.boutiqueFlatlay, alt: 'Travel linen jewellery box' },
            ].map((tile, idx) => (
              <button
                key={tile.alt}
                type="button"
                onClick={() => onSelectCategory('All')}
                className={`aspect-square overflow-hidden bg-[#F5F3EE] group cursor-pointer ${
                  idx === 4 ? 'col-span-2 sm:col-span-1' : ''
                }`}
              >
                <img
                  src={tile.img}
                  alt={tile.alt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-[1.06] transition-transform duration-500"
                />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Kaleido Clean Minimalist Cream Footer */}
      <footer className="bg-[#FAF8F5] border-t border-[#E3DED5] text-[#1C1B19] pt-14 pb-16">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 space-y-12">
          {/* Newsletter Row */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-10 border-b border-[#E3DED5]">
            <div className="lg:col-span-6 space-y-1.5">
              <p className="text-[10px] uppercase tracking-[0.16em] text-[#B69156] font-semibold">
                JOIN THE KALEIDO LIST
              </p>
              <p className="font-serif-editorial text-[26px] sm:text-[30px] text-[#1C1B19] leading-tight">
                Unlock 10% off your first everyday stack &amp; early drops.
              </p>
            </div>

            <div className="lg:col-span-6">
              {subscribed ? (
                <div className="bg-white border border-[#E3DED5] px-4 py-3 text-[13px] flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#B69156]" />
                  <span>
                    Welcome to Kaleido — use code <strong>KORA10</strong> at checkout.
                  </span>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (email.trim()) setSubscribed(true);
                  }}
                  className="flex gap-2"
                >
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="flex-1 bg-white border border-[#DCD6CC] px-4 py-3 text-[13px] text-[#1C1B19] focus:outline-none focus:border-[#1C1B19]"
                  />
                  <button
                    type="submit"
                    className="bg-[#1C1B19] text-white hover:bg-[#B69156] px-6 py-3 text-[10px] font-semibold uppercase tracking-[0.12em] transition-colors cursor-pointer shrink-0"
                  >
                    SUBSCRIBE
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Mobile +/- Accordions */}
          <div className="sm:hidden divide-y divide-[#E3DED5] border-y border-[#E3DED5]">
            {[
              {
                id: 'shop',
                title: 'SHOP',
                content: (
                  <div className="pb-4 space-y-2.5 text-[13px] text-[#4A4640]">
                    {[
                      { label: 'New In', cat: 'All' as CollectionCategory },
                      { label: 'Earrings & Huggies', cat: 'Bean bags' as CollectionCategory },
                      { label: 'Necklaces & Chains', cat: 'Hammocks' as CollectionCategory },
                      { label: 'Rings & Solitaires', cat: 'Loungers & Daybeds' as CollectionCategory },
                      { label: 'Bracelets & Tennis', cat: 'Outdoor lounge chairs' as CollectionCategory },
                      { label: 'Waterproof PVD', cat: 'Ottomans & footstools' as CollectionCategory },
                    ].map((link) => (
                      <button
                        key={link.label}
                        type="button"
                        onClick={() => onSelectCategory(link.cat)}
                        className="block w-full text-left py-0.5 hover:text-[#1C1B19] cursor-pointer"
                      >
                        {link.label}
                      </button>
                    ))}
                  </div>
                ),
              },
              {
                id: 'curated',
                title: 'CURATED SETS',
                content: (
                  <div className="pb-4 space-y-2.5 text-[13px] text-[#4A4640]">
                    {[
                      { label: 'Signature Ear Stacks', cat: 'Side Tables' as CollectionCategory },
                      { label: '35-Shade Birthstone Rings', cat: 'Loungers & Daybeds' as CollectionCategory },
                      { label: 'Gift Sets & Bundles', cat: 'Side Tables' as CollectionCategory },
                      { label: 'Jewellery Boxes', cat: 'Accessories' as CollectionCategory },
                    ].map((link) => (
                      <button
                        key={link.label}
                        type="button"
                        onClick={() => onSelectCategory(link.cat)}
                        className="block w-full text-left py-0.5 hover:text-[#1C1B19] cursor-pointer"
                      >
                        {link.label}
                      </button>
                    ))}
                  </div>
                ),
              },
              {
                id: 'brand',
                title: 'THE BRAND',
                content: (
                  <div className="pb-4 space-y-2.5 text-[13px] text-[#4A4640]">
                    {[
                      'The Kaleido Standard',
                      'Our Boutiques (Singapore)',
                      'Sensitive Skin Guide',
                      'Waterproof Care',
                    ].map((label) => (
                      <button
                        key={label}
                        type="button"
                        onClick={onOpenStandard}
                        className="block w-full text-left py-0.5 hover:text-[#1C1B19] cursor-pointer"
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                ),
              },
              {
                id: 'care',
                title: 'CUSTOMER CARE',
                content: (
                  <div className="pb-4 space-y-1.5 text-[13px] text-[#4A4640]">
                    <p>hello@kaleidojewellery.com</p>
                    <p>ION Orchard #B2-68 · Wisma Atria #B1-54</p>
                    <p>Free SG Delivery over S$30</p>
                    <p className="pt-1 font-medium text-[#1C1B19]">@wearkaleido</p>
                  </div>
                ),
              },
            ].map((section) => {
              const isOpen = openFooterSection === section.id;
              return (
                <div key={section.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() =>
                      setOpenFooterSection(isOpen ? null : section.id)
                    }
                    className="w-full py-4 flex items-center justify-between text-left text-[11px] uppercase tracking-[0.14em] font-semibold text-[#1C1B19] cursor-pointer"
                  >
                    <span>{section.title}</span>
                    {isOpen ? (
                      <Minus className="w-4 h-4 text-[#1C1B19] stroke-[1.6]" />
                    ) : (
                      <Plus className="w-4 h-4 text-[#5C5951] stroke-[1.6]" />
                    )}
                  </button>
                  {isOpen && section.content}
                </div>
              );
            })}
          </div>

          {/* Desktop 4 Balanced Sitemap Columns */}
          <div className="hidden sm:grid sm:grid-cols-4 gap-8 text-[12px] text-[#4A4640] leading-[2.2]">
            <div>
              <p className="text-[10px] uppercase tracking-[0.14em] font-semibold text-[#1C1B19] mb-2">
                SHOP
              </p>
              {[
                { label: 'New In', cat: 'All' as CollectionCategory },
                { label: 'Earrings & Huggies', cat: 'Bean bags' as CollectionCategory },
                { label: 'Necklaces & Chains', cat: 'Hammocks' as CollectionCategory },
                { label: 'Rings & Solitaires', cat: 'Loungers & Daybeds' as CollectionCategory },
                { label: 'Bracelets & Tennis', cat: 'Outdoor lounge chairs' as CollectionCategory },
                { label: 'Waterproof PVD', cat: 'Ottomans & footstools' as CollectionCategory },
              ].map((link) => (
                <button
                  key={link.label}
                  type="button"
                  onClick={() => onSelectCategory(link.cat)}
                  className="block text-left hover:text-[#1C1B19] hover:underline cursor-pointer"
                >
                  {link.label}
                </button>
              ))}
            </div>

            <div>
              <p className="text-[10px] uppercase tracking-[0.14em] font-semibold text-[#1C1B19] mb-2">
                CURATED SETS
              </p>
              {[
                { label: 'Signature Ear Stacks', cat: 'Side Tables' as CollectionCategory },
                { label: '35-Shade Birthstone Rings', cat: 'Loungers & Daybeds' as CollectionCategory },
                { label: 'Gift Sets & Bundles', cat: 'Side Tables' as CollectionCategory },
                { label: 'Jewellery Boxes', cat: 'Accessories' as CollectionCategory },
              ].map((link) => (
                <button
                  key={link.label}
                  type="button"
                  onClick={() => onSelectCategory(link.cat)}
                  className="block text-left hover:text-[#1C1B19] hover:underline cursor-pointer"
                >
                  {link.label}
                </button>
              ))}
            </div>

            <div>
              <p className="text-[10px] uppercase tracking-[0.14em] font-semibold text-[#1C1B19] mb-2">
                THE BRAND
              </p>
              {[
                'The Kaleido Standard',
                'Our Boutiques (Singapore)',
                'Sensitive Skin Guide',
                'Waterproof Care',
              ].map((label) => (
                <button
                  key={label}
                  type="button"
                  onClick={onOpenStandard}
                  className="block text-left hover:text-[#1C1B19] hover:underline cursor-pointer"
                >
                  {label}
                </button>
              ))}
            </div>

            <div>
              <p className="text-[10px] uppercase tracking-[0.14em] font-semibold text-[#1C1B19] mb-2">
                CUSTOMER CARE
              </p>
              <p>hello@kaleidojewellery.com</p>
              <p>ION Orchard #B2-68 · Wisma Atria #B1-54</p>
              <p>Free SG Delivery over S$30</p>
              <p className="pt-1 font-medium text-[#1C1B19]">@wearkaleido</p>
            </div>
          </div>

          <div className="pt-6 border-t border-[#E3DED5] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[11px] text-[#767068]">
            <p>© 2026 Kaleido Jewellery Singapore. All rights reserved.</p>
            <p>Designed for Everyday Self-Expression · Hypoallergenic 18K &amp; 316L PVD</p>
          </div>
        </div>
      </footer>
    </div>
  );
};
