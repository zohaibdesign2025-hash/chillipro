import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  Instagram,
  ArrowUpRight,
} from 'lucide-react';
import {
  JOURNALS,
  IMAGES,
  JournalArticle,
  Product,
} from '../data/catalog';

interface TestimonialsAndJournalsProps {
  products?: Product[];
  onSelectProduct?: (product: Product, swatchName?: string) => void;
}

const SOCIAL_GALLERY = [
  {
    src: IMAGES.editorialSanctuary,
    alt: 'Dr. Chilli full Bahraini hot sauce lineup',
    productId: 'dc-prescription-trio',
    caption: 'Our Bahraini lineup — Lumi, Isbar Bahrini, Toot Baharain & Mango Tango.',
  },
  {
    src: IMAGES.categoryBeanbag,
    alt: 'Lumi Bahraini citrus hot sauce bottle',
    productId: 'dc-lumi',
    caption: 'Sun-ripened Bahraini lime with a golden mild kick.',
  },
  {
    src: IMAGES.productSolaceChair,
    alt: 'Wanaseh Chili Olives red-lid glass jars',
    productId: 'dc-wanaseh',
    caption: 'Hand-packed Wanaseh Chili Olives with red chillies & thyme.',
  },
  {
    src: IMAGES.categoryHammock,
    alt: 'Toot Baharain mulberry hot sauce bottle',
    productId: 'dc-toot-bahrini',
    caption: 'Deep Bahraini mulberry sweetness meets warm spice.',
  },
  {
    src: IMAGES.realJarsLineup,
    alt: 'Ala Kyfik and Maabooch Shagra red-lid jars',
    productId: 'dc-ala-kyfik',
    caption: 'Ala Kyfik & Maabooch Shagra sealed fresh under our red lid.',
  },
  {
    src: IMAGES.productTajHammock,
    alt: 'Mango Tango hot sauce bottle with fresh mangos',
    productId: 'dc-mango-tango',
    caption: 'Tropical ripe mango balanced with habanero heat.',
  },
];

const EASE = [0.22, 1, 0.36, 1] as const;

export const TestimonialsAndJournals: React.FC<TestimonialsAndJournalsProps> = ({
  products = [],
  onSelectProduct,
}) => {
  const [selectedJournal, setSelectedJournal] = useState<JournalArticle | null>(null);

  const handleInstagramTileClick = (productId: string) => {
    if (!onSelectProduct || products.length === 0) return;
    const found = products.find((p) => p.id === productId);
    if (found) {
      onSelectProduct(found, found.swatches[0].name);
    }
  };

  return (
    <>
      {/* Kitchen Journals Section */}
      <section id="article-cards" className="bg-[#FFFFFF] text-[#141010] py-12 md:py-16 border-t border-[#D7D4CF]">
        <div className="max-w-[1440px] mx-auto px-5 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          <div className="lg:col-span-2 flex items-center justify-between">
            <h2 className="text-[10px] uppercase tracking-[0.07em] font-semibold text-[#D7191F]">
              KITCHEN JOURNALS
            </h2>
            <button
              type="button"
              onClick={() => setSelectedJournal(JOURNALS[0])}
              className="lg:hidden px-4 py-1.5 rounded-full border border-[#5C5951]/60 text-[10px] uppercase tracking-[0.07em] font-medium text-[#262525]"
            >
              VIEW ALL
            </button>
          </div>

          {/* Mobile: Horizontal Snap Scroller | Desktop: 2-Column Editorial Cards */}
          <div className="lg:col-span-8 flex md:grid md:grid-cols-2 gap-4 md:gap-6 overflow-x-auto md:overflow-visible no-scrollbar snap-x snap-mandatory -mx-5 px-5 md:mx-0 md:px-0 pb-2 md:pb-0">
            {JOURNALS.map((article, idx) => (
              <motion.article
                key={article.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, delay: idx * 0.1, ease: EASE }}
                onClick={() => setSelectedJournal(article)}
                className="group bg-[#FFFFFF] border border-[#EBEBEB] p-7 md:p-14 flex flex-col justify-between min-h-[340px] md:min-h-[420px] cursor-pointer w-[80vw] sm:w-[62vw] md:w-auto shrink-0 snap-start"
              >
                <div className="w-full max-w-[180px] md:max-w-[200px] mx-auto aspect-[4/5] overflow-hidden bg-[#FFFFFF]">
                  <img
                    src={article.image}
                    alt={article.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500 ease-out"
                  />
                </div>

                <div className="mt-7 md:mt-10 space-y-2">
                  <h3 className="text-[16px] md:text-[17px] font-normal tracking-[-0.01em] leading-snug text-[#262525] group-hover:text-[#D7191F] transition-colors">
                    {article.title}
                  </h3>
                  <span className="inline-block text-[12px] text-[#5C5951] group-hover:text-[#D7191F] group-hover:underline underline-offset-4">
                    Read article
                  </span>
                </div>
              </motion.article>
            ))}
          </div>

          <div className="hidden lg:flex lg:col-span-2 lg:justify-end">
            <button
              type="button"
              onClick={() => setSelectedJournal(JOURNALS[0])}
              className="px-5 py-1.5 rounded-full border border-[#5C5951]/60 text-[10px] uppercase tracking-[0.07em] font-medium text-[#262525] hover:bg-[#D7191F] hover:border-[#D7191F] hover:text-[#FFF8F2] transition-colors whitespace-nowrap cursor-pointer"
            >
              VIEW ALL
            </button>
          </div>
        </div>
      </section>

      {/* Instagram Section (@dr.chilli.bh) */}
      <section id="socials" className="bg-[#FFFFFF] text-[#141010] py-12 md:py-16 border-t border-b border-[#D7D4CF]">
        <div className="max-w-[1440px] mx-auto px-5 md:px-8 space-y-7">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1">
              <p className="font-script-chilli text-[21px] text-[#D7191F] leading-none">
                Spice Up Your Feed
              </p>
              <h2 className="text-[22px] md:text-[28px] font-normal tracking-[-0.02em] text-[#141010] flex items-center gap-2.5">
                <Instagram className="w-5 h-5 text-[#D7191F] stroke-[1.75]" />
                <span>On Instagram @dr.chilli.bh</span>
              </h2>
              <p className="text-[12px] text-[#5C5951]">
                Tap any post from our Bahrain kitchen to shop the bottle or red-lid jar.
              </p>
            </div>

            <a
              href="https://www.instagram.com/dr.chilli.bh/"
              target="_blank"
              rel="noreferrer"
              className="self-start sm:self-auto inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#141010] text-[#FFF8F2] hover:bg-[#D7191F] transition-colors text-[10px] font-semibold uppercase tracking-[0.1em]"
            >
              <Instagram className="w-3.5 h-3.5" />
              <span>Follow @dr.chilli.bh</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Mobile: Horizontal Snap Gallery | Desktop: 6 Columns */}
          <div className="flex sm:grid sm:grid-cols-3 lg:grid-cols-6 gap-2.5 sm:gap-3 overflow-x-auto sm:overflow-visible no-scrollbar snap-x snap-mandatory -mx-5 px-5 sm:mx-0 sm:px-0">
            {SOCIAL_GALLERY.map((item, idx) => (
              <motion.button
                key={item.productId}
                type="button"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.05, ease: EASE }}
                onClick={() => handleInstagramTileClick(item.productId)}
                className="group relative aspect-[4/5] overflow-hidden bg-[#FFFFFF] w-[52vw] sm:w-auto shrink-0 snap-start text-left cursor-pointer"
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                />
                <span className="absolute top-2.5 right-2.5 w-6 h-6 rounded-full bg-[#141010]/60 text-white flex items-center justify-center group-hover:bg-[#D7191F] transition-colors">
                  <Instagram className="w-3 h-3" />
                </span>
                <div className="absolute inset-0 bg-[#141010]/72 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-3.5 text-[#FFF8F2]">
                  <div className="space-y-1.5">
                    <p className="text-[11px] leading-[1.4] line-clamp-3 text-[#FFF8F2]/95">
                      {item.caption}
                    </p>
                    <span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.09em] text-[#C9A24B]">
                      Shop Post
                      <ArrowUpRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Journal Reader Modal */}
      <AnimatePresence>
        {selectedJournal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 md:p-8"
            onClick={() => setSelectedJournal(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ duration: 0.35, ease: EASE }}
              className="bg-[#FFFFFF] text-[#141010] max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 md:p-10 relative border-t-4 border-[#D7191F]"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setSelectedJournal(null)}
                aria-label="Close journal article"
                className="absolute top-5 right-5 p-2 text-[#5C5951] hover:text-[#D7191F] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-2 text-[12px] text-[#5C5951]">
                <span>{selectedJournal.date}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedJournal.readTime}</span>
              </div>

              <h3 className="mt-3 text-[26px] md:text-[34px] font-normal tracking-[-0.02em] leading-[1.15]">
                {selectedJournal.title}
              </h3>

              <div className="mt-6 aspect-[16/10] w-full overflow-hidden bg-[#FFFFFF]">
                <img
                  src={selectedJournal.image}
                  alt={selectedJournal.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="mt-6 space-y-4 text-[15px] leading-[1.7] text-[#262525]">
                {selectedJournal.body.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
