import React, { useRef, useState } from 'react';
import { motion } from 'motion/react';
import { IMAGES } from '../data/catalog';

const BENEFIT_CARDS = [
  {
    title: 'Lumi · Mild Citrus Kick',
    image: IMAGES.categoryBeanbag,
  },
  {
    title: 'Toot Baharain · Mulberry Heat',
    image: IMAGES.categoryHammock,
  },
  {
    title: 'Mango Tango · Tropical Fire',
    image: IMAGES.productTajHammock,
  },
  {
    title: 'Red Habanero · Classic Burn',
    image: IMAGES.productKyotoBeanbag,
  },
  {
    title: 'Wanaseh · Chili Olives',
    image: IMAGES.productSolaceChair,
  },
];

const EASE = [0.22, 1, 0.36, 1] as const;

export const BenefitsSection: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    if (max <= 0) return;
    setScrollProgress(el.scrollLeft / max);
  };

  return (
    <section id="benefits" className="bg-[#FFFFFF] text-[#000000] pt-10 pb-24">
      <div className="max-w-[1440px] mx-auto px-5 md:px-8">
        {/* Top Micro Kickers */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: EASE }}
          className="flex items-center gap-16 text-[10px] uppercase tracking-[0.08em] font-semibold text-[#D7191F]"
        >
          <span>SMALL-BATCH IN BAHRAIN</span>
          <span>SPICE UP YOUR LIFE</span>
        </motion.div>

        {/* Large 3-Line Editorial Statement */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75, delay: 0.08, ease: EASE }}
          className="mt-6 text-[28px] sm:text-[36px] md:text-[42px] font-normal tracking-[-0.02em] leading-[1.15] text-[#262525] max-w-4xl"
        >
          Bahrain’s doctor of heat—small-batch hot sauces, Wanaseh chili olives, and fiery Maabooch crafted so vibrant local flavor leads every drop.
        </motion.h2>

        {/* Horizontal 4-Card Row */}
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="mt-14 flex gap-4 md:gap-5 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-2"
        >
          {BENEFIT_CARDS.map((card, idx) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: idx * 0.07, ease: EASE }}
              className="group w-[75vw] sm:w-[44vw] md:w-[29vw] lg:w-[24.2%] shrink-0 snap-start"
            >
              <div className="aspect-[4/4.2] w-full overflow-hidden bg-[#FFFFFF]">
                <img
                  src={card.image}
                  alt={card.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                />
              </div>
              <p className="mt-3 text-[12px] text-[#262525]">{card.title}</p>
            </motion.div>
          ))}
        </div>

        {/* Centered Horizontal Progress Track */}
        <div className="mt-10 flex justify-center">
          <div className="w-40 h-[1px] bg-[#D7D4CF] relative overflow-hidden">
            <div
              className="absolute top-0 left-0 h-full w-16 bg-[#262525] transition-transform duration-150"
              style={{ transform: `translateX(${scrollProgress * 96}px)` }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};
