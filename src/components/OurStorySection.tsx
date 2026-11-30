import React, { useRef, useState } from 'react';
import { motion } from 'motion/react';
import { STORY_TABS, IMAGES } from '../data/catalog';
import { BrandTheme } from '../data/absoluteCollagenCatalog';

interface OurStorySectionProps {
  brandTheme?: BrandTheme;
  onOpenMaterials: () => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export const OurStorySection: React.FC<OurStorySectionProps> = ({
  onOpenMaterials,
}) => {
  const tabs = STORY_TABS;
  const heroImg = IMAGES.editorialSanctuary;
  const heroAlt = 'Dr. Chilli Bahrain small-batch hot sauces: Lumi, Isbar Bahrini, Toot Baharain, Mango Tango, Tamr Hindi, Cayenne';

  const [activeTabId, setActiveTabId] = useState<'story' | 'process' | 'materials'>('story');
  const mobileTrackRef = useRef<HTMLDivElement>(null);

  const handleSelectTab = (id: 'story' | 'process' | 'materials') => {
    setActiveTabId(id);
    const block = document.getElementById(`story-block-${id}`);
    if (block) {
      block.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const jumpMobileChapter = (idx: number, id: 'story' | 'process' | 'materials') => {
    setActiveTabId(id);
    const el = mobileTrackRef.current;
    if (!el) return;
    const child = el.children[idx] as HTMLElement | undefined;
    if (child) {
      child.scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' });
    }
  };

  return (
    <section
      id="our-story"
      className="bg-[#FFFFFF] text-[#141010] py-14 md:py-28"
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-8">
        {/* Mobile: Image + Pill Switcher + Horizontal Snap Story Cards */}
        <div className="lg:hidden space-y-6">
          <div className="aspect-[4/3] w-full overflow-hidden bg-[#FFFFFF]">
            <img
              src={heroImg}
              alt={heroAlt}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="flex items-center gap-5 overflow-x-auto no-scrollbar border-b border-[#D7D4CF] pb-2">
            {tabs.map((tab, idx) => {
              const active = tab.id === activeTabId;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => jumpMobileChapter(idx, tab.id)}
                  className={`py-1 text-[11px] uppercase tracking-[0.07em] whitespace-nowrap shrink-0 cursor-pointer ${
                    active ? 'text-[#D7191F] font-semibold underline underline-offset-8' : 'text-[#848484]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div
            ref={mobileTrackRef}
            className="flex gap-3.5 overflow-x-auto no-scrollbar snap-x snap-mandatory -mx-5 px-5 pb-2"
          >
            {tabs.map((tab) => (
              <div
                key={tab.id}
                className="w-[84vw] max-w-[360px] shrink-0 snap-start p-6 flex flex-col justify-between space-y-4 bg-[#FFFFFF]/85"
              >
                <div className="space-y-2.5">
                  <h2 className="text-[24px] text-[#141010] font-normal tracking-[-0.02em]">
                    {tab.label}
                  </h2>
                  <p className="text-[13px] leading-[1.6] text-[#5C5951]">
                    {tab.paragraphs[0]}
                  </p>
                </div>

                {tab.id === 'materials' && (
                  <div>
                    <button
                      type="button"
                      onClick={onOpenMaterials}
                      className="px-5 py-2 rounded-full text-[10px] uppercase tracking-[0.07em] font-semibold transition-colors cursor-pointer border border-[#5C5951]/60 text-[#262525] hover:bg-[#D7191F] hover:border-[#D7191F] hover:text-[#FFF8F2]"
                    >
                      EXPLORE HEAT &amp; RECIPES
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Desktop: 3-Column Sticky Editorial Layout */}
        <div className="hidden lg:grid lg:grid-cols-12 gap-8 items-start">
          {/* Column 1: Sticky Left Vertical Links */}
          <div className="lg:col-span-3 lg:sticky lg:top-28 space-y-2.5 text-[10px] uppercase tracking-[0.07em]">
            {tabs.map((tab) => {
              const active = tab.id === activeTabId;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleSelectTab(tab.id)}
                  className={`flex items-center gap-3 transition-colors duration-300 cursor-pointer ${
                    active ? 'text-[#D7191F] font-semibold' : 'text-[#848484] hover:text-[#262525]'
                  }`}
                >
                  <span
                    className={`inline-block w-3 h-[1.5px] transition-colors duration-300 ${
                      active ? 'bg-[#D7191F]' : 'bg-transparent'
                    }`}
                    aria-hidden="true"
                  />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Column 2: Middle Stacked Sections */}
          <div className="lg:col-span-4 space-y-24">
            {tabs.map((tab) => {
              const isHighlighted = tab.id === activeTabId || tab.id !== 'process';
              return (
                <motion.div
                  key={tab.id}
                  id={`story-block-${tab.id}`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.65, ease: EASE }}
                  onMouseEnter={() => setActiveTabId(tab.id)}
                  className={`space-y-4 transition-opacity duration-500 ${
                    tab.id === activeTabId
                      ? 'opacity-100'
                      : isHighlighted
                      ? 'opacity-90'
                      : 'opacity-45'
                  }`}
                >
                  <h2 className="text-[32px] text-[#141010] font-normal tracking-[-0.02em]">
                    {tab.label}
                  </h2>
                  <p className="text-[14px] leading-[1.6] text-[#5C5951]">
                    {tab.paragraphs[0]}
                  </p>

                  {tab.id === 'story' && (
                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={() => setActiveTabId('process')}
                        className="px-5 py-1.5 rounded-full text-[10px] uppercase tracking-[0.07em] font-semibold transition-colors cursor-pointer border border-[#5C5951]/60 text-[#262525] hover:bg-[#D7191F] hover:border-[#D7191F] hover:text-[#FFF8F2]"
                      >
                        READ MORE
                      </button>
                    </div>
                  )}

                  {tab.id === 'materials' && (
                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={onOpenMaterials}
                        className="px-5 py-1.5 rounded-full border text-[10px] uppercase tracking-[0.07em] font-semibold transition-colors cursor-pointer border-[#5C5951]/60 text-[#262525] hover:bg-[#D7191F] hover:border-[#D7191F] hover:text-[#FFF8F2]"
                      >
                        EXPLORE HEAT &amp; RECIPES
                      </button>
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>

          {/* Column 3: Sticky Right Tall Close-Up Photography */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: EASE }}
            className="lg:col-span-5 lg:sticky lg:top-24"
          >
            <div className="aspect-[3/4] w-full overflow-hidden bg-[#FFFFFF]">
              <img
                src={heroImg}
                alt={heroAlt}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
