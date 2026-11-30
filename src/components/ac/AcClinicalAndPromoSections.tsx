import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, X, Check } from 'lucide-react';
import { CollectionCategory, Product } from '../../data/catalog';
import {
  AC_CATEGORY_CARDS,
  AC_TRIAL_WEEKS,
} from '../../data/absoluteCollagenCatalog';
import { AC_EDITORIAL_VISUALS, AC_PACKSHOTS } from '../../data/acVisuals';

interface AcClinicalAndPromoSectionsProps {
  products: Product[];
  onSelectCategory: (cat: CollectionCategory) => void;
  onOpenProduct: (product: Product) => void;
}

const QUIZ_QUESTIONS = [
  {
    q: 'What is your primary beauty or wellness goal?',
    options: [
      { label: 'Fewer fine lines & skin elasticity', recId: 'ac-marine-liquid-drink' },
      { label: 'Deep skin hydration & glow', recId: 'ac-hydrate-2-glow' },
      { label: 'Thicker, fuller-feeling hair', recId: 'ac-powder-pouch' },
      { label: 'Supercharged mature skin support', recId: 'ac-skin-pro-liquid' },
    ],
  },
  {
    q: 'How do you prefer to take your daily collagen?',
    options: [
      { label: 'Ready-to-drink fruity daily sachet', recId: 'ac-marine-liquid-drink' },
      { label: 'Neutral powder mixed in coffee / tea', recId: 'ac-powder-pouch' },
      { label: 'Refreshing electrolyte water drink', recId: 'ac-hydrate-2-glow' },
    ],
  },
];

export const AcClinicalAndPromoSections: React.FC<AcClinicalAndPromoSectionsProps> = ({
  products,
  onSelectCategory,
  onOpenProduct,
}) => {
  const [selectedWeek, setSelectedWeek] = useState(1);
  const [quizOpen, setQuizOpen] = useState(false);
  const [quizStep, setQuizStep] = useState(0);
  const [quizRecId, setQuizRecId] = useState<string>('ac-marine-liquid-drink');
  const [offerDrawerOpen, setOfferDrawerOpen] = useState(false);
  const [discountEmail, setDiscountEmail] = useState('');
  const [discountUnlocked, setDiscountUnlocked] = useState(false);

  const recommendedProduct =
    products.find((p) => p.id === quizRecId) || products[0];

  return (
    <div className="bg-white text-[#000000] relative">
      {/* Floating Sticky Left Edge 10% OFF Yellow Tab matching screenshot */}
      <button
        type="button"
        onClick={() => setOfferDrawerOpen(true)}
        className="fixed left-0 top-[62%] -translate-y-1/2 z-30 bg-[#F7E500] text-[#000000] px-1.5 py-4 text-[10px] font-extrabold uppercase tracking-[0.08em] shadow-lg cursor-pointer hover:bg-[#FFE600] border border-black/15"
        style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
      >
        10% OFF
      </button>

      {/* 50/50 Dark Offer Banner + Real Polaroid Portrait & Sachet Collage matching screenshot */}
      <section className="max-w-[1440px] mx-auto px-5 md:px-10 pb-14 md:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Left Black Editorial Typography Card */}
          <div className="bg-[#000000] text-[#F7E500] flex flex-col items-center justify-center text-center p-10 md:p-16 min-h-[340px]">
            <h2 className="font-serif-editorial italic font-normal uppercase text-[28px] sm:text-[34px] md:text-[38px] leading-[1.12] max-w-md">
              SAVE UP TO 50% ON AWARD-WINNING COLLAGEN SUPPLEMENTS.
            </h2>
            <button
              type="button"
              onClick={() => onSelectCategory('Side Tables')}
              className="mt-8 px-7 py-2.5 border border-white text-white text-[10px] font-semibold uppercase tracking-[0.1em] hover:bg-[#F7E500] hover:text-[#000000] hover:border-[#F7E500] transition-colors cursor-pointer"
            >
              SHOP NOW
            </button>
          </div>

          {/* Right Editorial Polaroid Collage with Real Photography */}
          <div className="bg-[#F2EFEA] min-h-[340px] relative overflow-hidden flex items-center justify-center p-6">
            <div className="relative bg-white p-2.5 pb-6 shadow-lg rotate-[-2deg] w-56 sm:w-64">
              <div className="aspect-[4/3.6] overflow-hidden">
                <img
                  src={AC_EDITORIAL_VISUALS.heroCollage}
                  alt="Smiling woman with daily collagen sachet"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="relative bg-white p-2.5 pb-6 shadow-xl rotate-[6deg] -ml-10 mt-10 w-44 sm:w-52 border border-black/5">
              <div className="aspect-[4/4.2] overflow-hidden">
                <img
                  src={AC_EDITORIAL_VISUALS.heroSachetAngle}
                  alt="Hydrolysed marine collagen sachet"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* THE GOLD STANDARD OF COLLAGEN CLINICAL TRIALS Section */}
      <section
        id="ac-science"
        className="max-w-[1440px] mx-auto px-5 md:px-10 py-14 md:py-20"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Italic Headline & Proof CTA */}
          <div className="lg:col-span-5 text-center space-y-4 px-4">
            <h2 className="font-serif-editorial italic font-normal uppercase text-[30px] sm:text-[36px] md:text-[40px] leading-[1.08] text-[#111111]">
              THE GOLD STANDARD OF COLLAGEN CLINICAL TRIALS.
            </h2>
            <p className="text-[12px] leading-[1.6] text-[#555555] max-w-sm mx-auto">
              Our independent, double-blind, placebo-controlled study—the world&apos;s largest of its kind—put our collagen supplement to the absolute test.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => onSelectCategory('All')}
                className="px-6 py-2.5 border border-[#111111] text-[10px] font-bold uppercase tracking-[0.09em] hover:bg-[#000000] hover:text-white transition-colors cursor-pointer"
              >
                SEE PROOF. NOT PROMISES.
              </button>
            </div>
          </div>

          {/* Right Clinical Timeline Card + Real Ambassador Portrait matching screenshot */}
          <div className="lg:col-span-7 bg-[#F5F4F2] p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-12 gap-5 items-stretch relative overflow-hidden">
            <div className="sm:col-span-6 space-y-5 z-10 py-2">
              {AC_TRIAL_WEEKS.map((wk, idx) => {
                const active = selectedWeek === idx;
                return (
                  <button
                    key={wk.week}
                    type="button"
                    onClick={() => setSelectedWeek(idx)}
                    className="w-full text-left flex items-start gap-3 cursor-pointer group"
                  >
                    <span
                      className={`mt-1.5 w-2.5 h-2.5 rounded-full shrink-0 transition-colors ${
                        active ? 'bg-[#000000]' : 'bg-[#BDBDBD] group-hover:bg-[#555555]'
                      }`}
                    />
                    <div className="space-y-1">
                      <p className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#111111]">
                        {wk.week}
                      </p>
                      <ul className="space-y-0.5 text-[11px] leading-[1.45] text-[#444444] list-none pl-0 m-0">
                        {wk.points.map((pt) => (
                          <li key={pt}>{pt}</li>
                        ))}
                      </ul>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="sm:col-span-6 min-h-[280px] relative overflow-hidden">
              <img
                src={AC_EDITORIAL_VISUALS.emmaAmbassador}
                alt="Ambassador sharing 12-week clinical trial skin results"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute bottom-2 inset-x-2 bg-white/95 px-3 py-2 text-center shadow-sm">
                <p className="text-[9px] font-bold uppercase tracking-[0.06em] text-[#111111]">
                  {AC_TRIAL_WEEKS[selectedWeek].week} · 130-WOMAN TRIAL
                </p>
                <p className="text-[11px] text-[#444444]">
                  {AC_TRIAL_WEEKS[selectedWeek].points[0]}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Secondary Full-Width Campaign Carousel + SHOP NOW matching screenshot */}
      <section className="w-full pb-14">
        <div className="relative bg-[#000000] grid grid-cols-1 lg:grid-cols-2 min-h-[300px]">
          <div className="relative bg-[#EFE8DB] min-h-[260px] overflow-hidden">
            <img
              src={AC_EDITORIAL_VISUALS.heroCollage}
              alt="Marine liquid collagen award winner"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute left-3 bottom-3 bg-white p-2 shadow-xl w-32 -rotate-2 border border-black/10">
              <p className="font-serif-editorial italic text-[11px] leading-tight text-[#111]">
                Free gift <span className="block not-italic text-[8px] font-sans">with purchase</span>
              </p>
              <img
                src={AC_PACKSHOTS.serumDuo}
                alt="Free gift serum duo"
                className="w-full h-14 object-contain"
              />
            </div>
          </div>

          <div className="bg-[#000000] text-white flex flex-col items-center justify-center text-center p-8">
            <span className="bg-[#F7E500] text-[#000000] text-[9px] font-extrabold uppercase tracking-[0.08em] px-3 py-0.5 mb-2">
              CYBER WEEKEND
            </span>
            <p className="font-hero-display uppercase text-[32px] md:text-[40px] font-extrabold leading-none text-[#F7E500]">
              UP TO <span className="text-white">50% OFF</span> + FREE GIFTS
            </p>
            <p className="mt-2 text-[11px] text-white/85">
              The science is serious. The collagen price isn&apos;t. Offer ends soon.
            </p>
          </div>

          <button
            type="button"
            aria-label="Campaign previous"
            onClick={() => onSelectCategory('All')}
            className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 bg-white/90 text-[#000000] flex items-center justify-center cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            aria-label="Campaign next"
            onClick={() => onSelectCategory('Side Tables')}
            className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 bg-white/90 text-[#000000] flex items-center justify-center cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="text-center pt-5 space-y-3 px-4">
          <p className="text-[12px] text-[#333333]">
            Up to 50% off the UK&apos;s only clinically proven collagen.
          </p>
          <button
            type="button"
            onClick={() => onSelectCategory('All')}
            className="px-6 py-2 border border-[#111111] text-[10px] font-bold uppercase tracking-[0.09em] hover:bg-[#000000] hover:text-white transition-colors cursor-pointer"
          >
            SHOP NOW
          </button>
        </div>
      </section>

      {/* 3-Column Category Cards (Polaroid Lifestyle Photography + Horizontal Scroller on Mobile) */}
      <section className="max-w-[1440px] mx-auto px-5 md:px-10 pb-16">
        <div className="flex md:grid md:grid-cols-3 gap-4 overflow-x-auto md:overflow-visible no-scrollbar snap-x snap-mandatory -mx-5 px-5 md:mx-0 md:px-0">
          {AC_CATEGORY_CARDS.map((card, idx) => (
            <div
              key={card.title}
              onClick={() => onSelectCategory(card.category)}
              className="w-[78vw] sm:w-[54vw] md:w-auto shrink-0 snap-start group cursor-pointer"
            >
              <div
                className="aspect-[4/4.2] relative p-5 flex items-center justify-center overflow-hidden"
                style={{ backgroundColor: card.tone }}
              >
                {card.backdropImage && (
                  <img
                    src={card.backdropImage}
                    alt=""
                    aria-hidden="true"
                    className="absolute inset-0 w-full h-full object-cover opacity-55"
                  />
                )}
                <div
                  className={`relative z-10 bg-white p-2.5 pb-6 shadow-xl w-[82%] h-[84%] overflow-hidden transition-transform duration-300 group-hover:scale-[1.02] ${
                    idx === 2 ? 'rotate-[2deg]' : idx === 0 ? '-rotate-[2deg]' : ''
                  }`}
                >
                  <img
                    src={card.image}
                    alt={card.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div className="pt-3 space-y-1">
                <h3 className="text-[14px] font-semibold text-[#111111]">
                  {card.title}
                </h3>
                <p className="text-[11px] text-[#555555]">{card.subtitle}</p>
                <span className="inline-block text-[10px] font-bold uppercase tracking-[0.08em] underline underline-offset-4 pt-1">
                  SHOP NOW
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Rich Warm Amber Editorial Peptide Banner matching screenshot */}
      <section className="max-w-[1440px] mx-auto px-5 md:px-10 pb-8">
        <div className="relative min-h-[300px] md:min-h-[360px] overflow-hidden flex items-center p-7 sm:p-12 md:p-16 text-white bg-[#964B00]">
          <img
            src={AC_EDITORIAL_VISUALS.amberPeptides}
            alt="Hydrolysed golden marine collagen peptides macro"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#5E2800]/75 via-[#7A3500]/35 to-transparent" />
          <div className="max-w-lg space-y-4 relative z-10">
            <h2 className="font-serif-editorial italic font-normal uppercase text-[32px] sm:text-[40px] md:text-[44px] leading-[1.02]">
              QUALITY.
              <br />
              HYDROLYSED.
              <br />
              PEPTIDES.
              <br />
              TELL EVERYONE.
            </h2>
            <p className="text-[11px] sm:text-[12px] text-white/95 leading-[1.55] max-w-md">
              Marine? Bovine? Type 1? Type 2? Your body couldn&apos;t pick them out of a collagen line up. Once hydrolysed, it&apos;s all about the peptide quality for absolute results.
            </p>
            <button
              type="button"
              onClick={() => onSelectCategory('All')}
              className="px-6 py-2.5 rounded-full bg-[#000000] text-white text-[10px] font-bold uppercase tracking-[0.09em] hover:bg-[#F7E500] hover:text-[#000000] transition-colors cursor-pointer"
            >
              EXPLORE THE RANGE
            </button>
          </div>
        </div>
      </section>

      {/* Split Yellow Quiz Block matching screenshot */}
      <section className="max-w-[1440px] mx-auto px-5 md:px-10 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="bg-[#F7E500] text-[#000000] p-10 sm:p-14 flex flex-col items-center justify-center text-center min-h-[280px]">
            <h2 className="font-serif-editorial italic font-normal uppercase text-[28px] sm:text-[34px] leading-[1.08] max-w-sm">
              WHICH COLLAGEN IS RIGHT FOR ME?
            </h2>
            <p className="mt-3 text-[12px] text-[#222222] max-w-xs leading-relaxed">
              Our 1 minute quiz unlocks which of our expert-backed collagen supplements is your perfect match.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuizStep(0);
                setQuizOpen(true);
              }}
              className="mt-6 px-7 py-2.5 border border-[#000000] text-[10px] font-bold uppercase tracking-[0.09em] hover:bg-[#000000] hover:text-[#F7E500] transition-colors cursor-pointer"
            >
              START QUIZ
            </button>
          </div>

          <div className="bg-gradient-to-br from-[#D6D4CF] via-[#CFCBC4] to-[#E2DFDA] min-h-[280px] relative overflow-hidden flex items-center justify-center">
            <img
              src={AC_EDITORIAL_VISUALS.sachetLifestyle}
              alt="Daily collagen routine finder"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover opacity-85"
            />
          </div>
        </div>
      </section>

      {/* Interactive Collagen Finder Quiz Modal */}
      {quizOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setQuizOpen(false)}
        >
          <div
            className="bg-white text-[#000000] max-w-lg w-full p-7 md:p-9 relative shadow-2xl border-t-4 border-[#F7E500]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setQuizOpen(false)}
              aria-label="Close quiz"
              className="absolute top-4 right-4 p-1.5 text-[#555555] hover:text-[#000000] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {quizStep < QUIZ_QUESTIONS.length ? (
              <div className="space-y-5">
                <p className="text-[10px] font-bold uppercase tracking-[0.09em] bg-[#F7E500] inline-block px-2.5 py-1">
                  STEP {quizStep + 1} OF {QUIZ_QUESTIONS.length}
                </p>
                <h3 className="font-serif-editorial italic text-[24px] leading-snug">
                  {QUIZ_QUESTIONS[quizStep].q}
                </h3>
                <div className="space-y-2.5">
                  {QUIZ_QUESTIONS[quizStep].options.map((opt) => (
                    <button
                      key={opt.label}
                      type="button"
                      onClick={() => {
                        setQuizRecId(opt.recId);
                        setQuizStep((s) => s + 1);
                      }}
                      className="w-full p-3.5 text-left text-[13px] border border-[#DEDEDE] hover:border-[#000000] hover:bg-[#F7E500]/25 transition-colors cursor-pointer"
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="space-y-5 text-center">
                <span className="inline-block bg-[#F7E500] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.08em]">
                  YOUR PERFECT MATCH
                </span>
                <h3 className="font-serif-editorial italic text-[26px]">
                  {recommendedProduct.name}
                </h3>
                <div className="bg-[#F4F4F4] p-4 flex items-center justify-center">
                  <img
                    src={recommendedProduct.image}
                    alt={recommendedProduct.name}
                    className="h-36 object-contain"
                  />
                </div>
                <p className="text-[12px] text-[#555555] leading-relaxed">
                  {recommendedProduct.headlineDescription}
                </p>
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setQuizOpen(false);
                      onOpenProduct(recommendedProduct);
                    }}
                    className="flex-1 py-3 bg-[#000000] text-[#F7E500] text-[10px] font-bold uppercase tracking-[0.09em] cursor-pointer"
                  >
                    VIEW FORMULA
                  </button>
                  <button
                    type="button"
                    onClick={() => setQuizStep(0)}
                    className="px-4 py-3 border border-[#CCCCCC] text-[10px] font-bold uppercase tracking-[0.09em] cursor-pointer"
                  >
                    RETAKE
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 10% OFF Side Tab Modal */}
      {offerDrawerOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/55 flex items-center justify-center p-4"
          onClick={() => setOfferDrawerOpen(false)}
        >
          <div
            className="bg-[#F7E500] text-[#000000] max-w-md w-full p-8 relative shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setOfferDrawerOpen(false)}
              aria-label="Close offer popup"
              className="absolute top-4 right-4 p-1 text-[#000000] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <p className="text-[10px] font-bold uppercase tracking-[0.1em]">
              WELCOME TO ABSOLUTE COLLAGEN
            </p>
            <h3 className="font-serif-editorial italic text-[30px] leading-tight">
              UNLOCK 10% OFF YOUR FIRST ORDER.
            </h3>
            {discountUnlocked ? (
              <div className="bg-white p-4 flex items-center gap-3 text-[13px] font-medium">
                <Check className="w-4 h-4 shrink-0" />
                <span>
                  Use code <strong className="underline">KORA10</strong> at checkout for 10% off.
                </span>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (discountEmail.trim()) setDiscountUnlocked(true);
                }}
                className="space-y-3"
              >
                <input
                  type="email"
                  required
                  value={discountEmail}
                  onChange={(e) => setDiscountEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="w-full bg-white px-4 py-3 text-[13px] text-[#000000] focus:outline-none"
                />
                <button
                  type="submit"
                  className="w-full py-3 bg-[#000000] text-white text-[10px] font-bold uppercase tracking-[0.09em] cursor-pointer"
                >
                  CLAIM MY 10% OFF
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
