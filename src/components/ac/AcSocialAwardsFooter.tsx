import React, { useRef, useState } from 'react';
import { ChevronRight, Play, Volume2, VolumeX, Star, Check, Plus, Minus } from 'lucide-react';
import { CollectionCategory } from '../../data/catalog';
import {
  AC_AWARDS,
  AC_COMMUNITY_REELS,
  AC_CUSTOMER_STORIES,
} from '../../data/absoluteCollagenCatalog';
import { AC_EDITORIAL_VISUALS } from '../../data/acVisuals';

interface AcSocialAwardsFooterProps {
  onSelectCategory: (cat: CollectionCategory) => void;
  onOpenScience: () => void;
}

export const AcSocialAwardsFooter: React.FC<AcSocialAwardsFooterProps> = ({
  onSelectCategory,
  onOpenScience,
}) => {
  const storyScrollerRef = useRef<HTMLDivElement | null>(null);
  const [playingReelId, setPlayingReelId] = useState<string | null>(null);
  const [mutedReels, setMutedReels] = useState(true);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [openAcFooterCol, setOpenAcFooterCol] = useState<string | null>('shop');

  return (
    <div className="bg-white text-[#000000]">
      {/* 100,000+ HAPPY CUSTOMERS Social Proof Grid matching screenshot */}
      <section className="max-w-[1440px] mx-auto px-5 md:px-10 py-14 md:py-20 relative">
        <div className="text-center space-y-2.5 pb-10">
          <h2 className="font-serif-editorial italic font-normal uppercase text-[28px] sm:text-[34px] md:text-[38px] leading-tight text-[#111111]">
            100,000+ HAPPY CUSTOMERS.
          </h2>
          <p className="text-[12px] text-[#555555]">
            Real women. Real results. Week-by-week.
          </p>
          <div className="pt-1">
            <button
              type="button"
              onClick={() => onSelectCategory('All')}
              className="px-6 py-2.5 border border-[#111111] text-[10px] font-bold uppercase tracking-[0.09em] hover:bg-[#000000] hover:text-white transition-colors cursor-pointer"
            >
              SEE THE SUCCESS STORIES
            </button>
          </div>
        </div>

        <div className="relative">
          <div
            ref={storyScrollerRef}
            className="flex md:grid md:grid-cols-4 gap-4 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-5"
          >
            {AC_CUSTOMER_STORIES.map((card) =>
              card.type === 'video' ? (
                <article
                  key={card.id}
                  className="w-[74vw] sm:w-[46vw] md:w-auto shrink-0 snap-start flex flex-col"
                >
                  <div
                    className="relative aspect-[3/3.6] overflow-hidden"
                    style={{ backgroundColor: card.bgTone }}
                  >
                    <img
                      src={card.photo}
                      alt={card.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-top"
                    />
                    <button
                      type="button"
                      onClick={() => onSelectCategory('All')}
                      aria-label={`Play story from ${card.name}`}
                      className="absolute bottom-3 left-3 w-7 h-7 bg-white text-[#000000] flex items-center justify-center shadow-sm cursor-pointer"
                    >
                      <Play className="w-3.5 h-3.5 fill-[#000000]" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setMutedReels((m) => !m)}
                      aria-label="Toggle story volume"
                      className="absolute bottom-3 right-3 w-7 h-7 bg-white text-[#000000] flex items-center justify-center shadow-sm cursor-pointer"
                    >
                      {mutedReels ? (
                        <VolumeX className="w-3.5 h-3.5" />
                      ) : (
                        <Volume2 className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>

                  <div className="pt-4 text-center space-y-1.5 px-2">
                    <p className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#111111]">
                      {card.name}
                    </p>
                    <p className="text-[11px] text-[#555555]">{card.productTag}</p>
                    <p className="text-[12px] text-[#333333] leading-relaxed">
                      {card.quote}
                    </p>
                    <div className="pt-1 flex justify-center gap-0.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="w-3 h-3 fill-[#111111]" />
                      ))}
                    </div>
                  </div>
                </article>
              ) : (
                <article
                  key={card.id}
                  className="w-[74vw] sm:w-[46vw] md:w-auto shrink-0 snap-start bg-[#EFEFEF] p-6 aspect-[3/3.6] flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="flex gap-0.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="w-3 h-3 fill-[#111111]" />
                      ))}
                    </div>
                    <p className="text-[14px] leading-[1.45] text-[#111111]">
                      {card.quote}
                    </p>
                    <p className="text-[11px] text-[#555555] pt-2">
                      <span className="block font-semibold text-[#111111]">
                        {card.name}
                      </span>
                      {card.productTag}
                    </p>
                  </div>

                  {card.productImage && (
                    <div className="flex items-end gap-3 pt-4 border-t border-[#DCDCDC]">
                      <img
                        src={card.productImage}
                        alt={card.productTag}
                        className="w-12 h-12 object-contain bg-white p-1"
                      />
                      <span className="text-[11px] font-medium text-[#333333] leading-snug">
                        {card.productTag}
                      </span>
                    </div>
                  )}
                </article>
              )
            )}
          </div>

          <button
            type="button"
            aria-label="Scroll reviews"
            onClick={() =>
              storyScrollerRef.current?.scrollBy({ left: 320, behavior: 'smooth' })
            }
            className="hidden md:flex absolute -right-3 top-[32%] w-10 h-10 bg-[#000000] text-white items-center justify-center shadow-lg cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          <div className="h-[2px] w-full bg-[#E5E5E5] mt-1">
            <div className="h-full w-1/3 bg-[#000000]" />
          </div>
        </div>
      </section>

      {/* Ambassador Feature — "GAME CHANGER." matching screenshot */}
      <section className="max-w-[1440px] mx-auto px-5 md:px-10 py-10 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 aspect-[4/3.8] bg-[#ECE8E2] relative overflow-hidden">
            <img
              src={AC_EDITORIAL_VISUALS.emmaAmbassador}
              alt="Emma Willis holding Absolute Collagen yellow sachet"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-top"
            />
          </div>

          <div className="lg:col-span-6 text-center px-4 md:px-12 space-y-4">
            <h2 className="font-serif-editorial italic font-normal uppercase text-[32px] sm:text-[38px] text-[#111111]">
              GAME CHANGER.
            </h2>
            <p className="text-[13px] leading-[1.65] text-[#444444] max-w-md mx-auto">
              &ldquo;I&apos;m always on the move, whether it&apos;s for work or travel, and Absolute Collagen fits seamlessly into my lifestyle. It&apos;s such a game-changer! No need to measure anything, it&apos;s all ready to go.&rdquo;
            </p>
            <p className="text-[11px] font-medium text-[#111111]">
              Emma Willis – Chief Absoluter and TV presenter
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => onSelectCategory('Bean bags')}
                className="px-6 py-2.5 border border-[#111111] text-[10px] font-bold uppercase tracking-[0.09em] hover:bg-[#000000] hover:text-white transition-colors cursor-pointer"
              >
                SHOP EMMA&apos;S FAVES
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Trophy Cabinet Awards Section matching screenshot */}
      <section className="max-w-[1440px] mx-auto px-5 md:px-10 py-14 md:py-20 text-center">
        <div className="space-y-3 max-w-xl mx-auto">
          <h2 className="font-serif-editorial italic font-normal uppercase text-[28px] sm:text-[34px] leading-tight text-[#111111]">
            NOT TO BRAG BUT... WE NEED A BIGGER TROPHY CABINET.
          </h2>
          <p className="text-[12px] text-[#555555]">
            Discover award-winning, proven, pure, powerful collagen.
          </p>
          <div className="pt-1">
            <button
              type="button"
              onClick={() => onSelectCategory('Bean bags')}
              className="px-6 py-2.5 border border-[#111111] text-[10px] font-bold uppercase tracking-[0.09em] hover:bg-[#000000] hover:text-white transition-colors cursor-pointer"
            >
              SUBSCRIBE NOW
            </button>
          </div>
        </div>

        <div className="mt-12 flex md:grid md:grid-cols-4 gap-8 justify-start md:justify-center overflow-x-auto no-scrollbar pb-2">
          {AC_AWARDS.map((award) => (
            <div
              key={award.title}
              className={`w-28 h-28 mx-auto rounded-full shrink-0 flex flex-col items-center justify-center p-3 text-center border-2 ${
                award.dark
                  ? 'bg-[#111111] text-white border-[#111111]'
                  : 'bg-[#F5F5F5] text-[#111111] border-[#333333]'
              }`}
            >
              <span className="text-[9px] font-extrabold uppercase tracking-wider leading-tight">
                {award.title}
              </span>
              <span className="text-[7px] uppercase tracking-wider mt-1 opacity-80">
                {award.subtitle}
              </span>
              <span className="mt-1.5 text-[10px] font-bold border-t border-current pt-1">
                {award.year}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-12 text-left text-[9px] text-[#666666] space-y-0.5 max-w-2xl">
          <p className="font-semibold text-[#333333]">Disclaimer</p>
          <p>*30,000 data points, 14 clinical measurements, 130 participants.</p>
          <p>**Based on the world&apos;s largest collagen clinical trial with 130 women.</p>
        </div>
      </section>

      {/* #F7E500 Community Banner & Interactive Real Photographic Reel Strip matching screenshot */}
      <section className="bg-[#F7E500] text-[#000000] pt-14 pb-10">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 text-center space-y-3 pb-10">
          <p className="text-[10px] font-bold uppercase tracking-[0.12em]">
            THE #1 COLLAGEN EXPERTS
          </p>
          <h2 className="font-serif-editorial italic font-normal uppercase text-[30px] sm:text-[38px] md:text-[42px] leading-[1.06]">
            ONE SACHET A DAY.
            <br />
            THAT&apos;S ALL IT TOOK.
          </h2>
          <div className="pt-2">
            <button
              type="button"
              onClick={onOpenScience}
              className="px-6 py-2.5 border border-[#000000] text-[10px] font-bold uppercase tracking-[0.09em] hover:bg-[#000000] hover:text-[#F7E500] transition-colors cursor-pointer"
            >
              FOLLOW OUR COMMUNITY
            </button>
          </div>
        </div>

        <div className="max-w-[1440px] mx-auto px-5 md:px-10 flex gap-3.5 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-2">
          {AC_COMMUNITY_REELS.map((reel) => {
            const playing = playingReelId === reel.id;
            return (
              <div
                key={reel.id}
                onClick={() =>
                  setPlayingReelId((prev) => (prev === reel.id ? null : reel.id))
                }
                className="w-[56vw] sm:w-[34vw] md:w-[22%] shrink-0 snap-start aspect-[9/14] relative overflow-hidden cursor-pointer shadow-sm group"
                style={{ backgroundColor: reel.tone }}
              >
                <img
                  src={reel.photo}
                  alt={reel.caption}
                  referrerPolicy="no-referrer"
                  className={`w-full h-full object-cover transition-transform duration-500 ${
                    playing ? 'scale-105' : 'group-hover:scale-[1.03]'
                  }`}
                />
                <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/55 to-transparent pointer-events-none" />
                <p className="absolute bottom-12 inset-x-3 text-[11px] font-medium text-white drop-shadow-xs truncate">
                  {reel.caption}
                </p>

                <span className="absolute bottom-3 left-3 w-7 h-7 bg-white text-[#000000] flex items-center justify-center shadow">
                  <Play className={`w-3.5 h-3.5 ${playing ? 'fill-[#F7E500]' : 'fill-[#000000]'}`} />
                </span>
                <span className="absolute bottom-3 right-3 w-7 h-7 bg-white text-[#000000] flex items-center justify-center shadow">
                  {mutedReels ? (
                    <VolumeX className="w-3.5 h-3.5" />
                  ) : (
                    <Volume2 className="w-3.5 h-3.5" />
                  )}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* #F7E500 Exact Absolute Collagen Footer matching screenshot */}
      <footer className="bg-[#F7E500] text-[#000000] border-t border-black/15 pt-12 pb-16 px-5 md:px-10">
        <div className="max-w-[1440px] mx-auto space-y-10">
          {/* Newsletter Row */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-8 border-b border-black/15">
            <div className="lg:col-span-6">
              <p className="font-serif-editorial font-normal text-[22px] sm:text-[26px] leading-tight">
                Subscribe for the latest news,
                <br />
                special offers and first look at launches
              </p>
            </div>
            <div className="lg:col-span-6">
              {subscribed ? (
                <div className="bg-white/80 px-4 py-3 text-[12px] font-medium flex items-center gap-2">
                  <Check className="w-4 h-4" />
                  <span>Thank you — check your inbox for 10% off your first sachets.</span>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (newsletterEmail.trim()) setSubscribed(true);
                  }}
                  className="flex gap-2"
                >
                  <input
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="flex-1 bg-white px-4 py-3 text-[12px] text-[#000000] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="bg-[#000000] text-white px-6 py-3 text-[10px] font-bold uppercase tracking-[0.08em] hover:bg-[#222222] cursor-pointer shrink-0"
                  >
                    SIGN UP
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Mobile +/- Accordions */}
          <div className="sm:hidden divide-y divide-black/15 border-b border-black/15">
            {[
              {
                id: 'shop',
                title: 'SHOP COLLAGEN',
                items: [
                  { label: 'Liquid Collagen Supplements', action: () => onSelectCategory('Bean bags') },
                  { label: 'Powder Collagen Supplements', action: () => onSelectCategory('Hammocks') },
                  { label: 'Collagen for GLP-1', action: () => onSelectCategory('Loungers & Daybeds') },
                  { label: "UK's #1 Collagen", action: () => onSelectCategory('All') },
                  { label: 'Skincare', action: () => onSelectCategory('Outdoor lounge chairs') },
                  { label: 'Haircare', action: () => onSelectCategory('Ottomans & footstools') },
                  { label: 'Bundles', action: () => onSelectCategory('Side Tables') },
                  { label: 'Take our quiz', action: () => onSelectCategory('All') },
                ],
              },
              {
                id: 'support',
                title: 'CUSTOMER SUPPORT',
                items: [
                  { label: 'Manage My Account', action: () => onSelectCategory('All') },
                  { label: 'Offers', action: () => onSelectCategory('Side Tables') },
                  { label: 'Give £20 Get £20', action: () => onSelectCategory('All') },
                  { label: 'Absolute Rewards', action: () => onSelectCategory('All') },
                  { label: 'FAQs & Delivery', action: () => onSelectCategory('All') },
                  { label: 'Terms & Privacy Policy', action: () => onSelectCategory('All') },
                ],
              },
              {
                id: 'about',
                title: 'DISCOVER MORE',
                items: [
                  { label: 'Meet our Experts', action: onOpenScience },
                  { label: 'Absoluter Community', action: onOpenScience },
                  { label: 'Collagen Blogs', action: onOpenScience },
                  { label: 'Sustainability', action: onOpenScience },
                  { label: 'Awards & Accolades', action: onOpenScience },
                ],
              },
              {
                id: 'social',
                title: 'FOLLOW US',
                items: [
                  { label: 'Instagram', action: onOpenScience },
                  { label: 'YouTube', action: onOpenScience },
                  { label: 'X (Twitter)', action: onOpenScience },
                ],
              },
            ].map((group) => {
              const isOpen = openAcFooterCol === group.id;
              return (
                <div key={group.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() =>
                      setOpenAcFooterCol(isOpen ? null : group.id)
                    }
                    className="w-full py-4 flex items-center justify-between text-left text-[11px] font-bold uppercase tracking-[0.09em] text-[#000000] cursor-pointer"
                  >
                    <span>{group.title}</span>
                    {isOpen ? (
                      <Minus className="w-4 h-4 stroke-[1.8]" />
                    ) : (
                      <Plus className="w-4 h-4 stroke-[1.8]" />
                    )}
                  </button>
                  {isOpen && (
                    <div className="pb-4 space-y-2 text-[12px]">
                      {group.items.map((item) => (
                        <button
                          key={item.label}
                          type="button"
                          onClick={item.action}
                          className="block w-full text-left hover:underline cursor-pointer"
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Desktop 4 Sitemap Columns */}
          <div className="hidden sm:grid sm:grid-cols-4 gap-8 text-[11px] leading-[2.1]">
            <div>
              {[
                { label: 'Liquid Collagen Supplements', cat: 'Bean bags' as CollectionCategory },
                { label: 'Powder Collagen Supplements', cat: 'Hammocks' as CollectionCategory },
                { label: 'Collagen for GLP-1', cat: 'Loungers & Daybeds' as CollectionCategory },
                { label: "UK's #1 Collagen", cat: 'All' as CollectionCategory },
                { label: 'Skincare', cat: 'Outdoor lounge chairs' as CollectionCategory },
                { label: 'Haircare', cat: 'Ottomans & footstools' as CollectionCategory },
                { label: 'Bundles', cat: 'Side Tables' as CollectionCategory },
                { label: 'Take our quiz', cat: 'All' as CollectionCategory },
              ].map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => onSelectCategory(item.cat)}
                  className="block text-left hover:underline cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div>
              {[
                'Manage My Account',
                'Offers',
                'Give £20 Get £20',
                'Absolute Rewards',
                'FAQs',
                'Delivery & Returns',
                'Terms & Conditions of Sale',
                'Terms of Use',
                'Privacy Policy',
              ].map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => onSelectCategory('All')}
                  className="block text-left hover:underline cursor-pointer"
                >
                  {item}
                </button>
              ))}
            </div>

            <div>
              {[
                'Meet our Experts',
                'Ambassador & Influencer Programme',
                'Absoluter Community',
                'Collagen Blogs',
                'Sustainability',
                'Awards & Accolades',
                'Charity Partnership',
              ].map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={onOpenScience}
                  className="block text-left hover:underline cursor-pointer"
                >
                  {item}
                </button>
              ))}
            </div>

            <div>
              {['Instagram', 'Youtube', 'X (Twitter)'].map((item) => (
                <a
                  key={item}
                  href="#social"
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenScience();
                  }}
                  className="block text-left hover:underline"
                >
                  {item}
                </a>
              ))}
            </div>
          </div>

          <div className="pt-6 border-t border-black/15 space-y-2 text-[9px] text-[#222222]">
            <p className="font-semibold">
              Shipping to: <span className="underline">UNITED KINGDOM</span>
            </p>
            <p>
              © 2026 Absolute Collagen. All Rights Reserved. Certified B Corporation · Science-led daily collagen supplements.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};
