import React, { useId, useRef } from 'react';
import { motion, useScroll, useTransform, MotionValue } from 'motion/react';
import { CollectionCategory } from '../../data/catalog';
import { DrChilliMonogram } from './DrChilliLogo';

interface VanceAboutSectionProps {
  lang?: 'en' | 'ar';
  onSelectCollection?: (cat: CollectionCategory) => void;
  onOpenStoryModal?: () => void;
}

interface SlideWordProps {
  word: string;
  range: [number, number];
  progress: MotionValue<number>;
  highlight?: boolean;
  isAr?: boolean;
}

const SlideWord: React.FC<SlideWordProps> = ({
  word,
  range,
  progress,
  highlight = false,
  isAr = false,
}) => {
  const opacity = useTransform(progress, range, [0.22, 1]);
  const x = useTransform(progress, range, [isAr ? -16 : 16, 0]);

  return (
    <motion.span
      style={{ opacity, x }}
      className={`inline-block me-[0.26em] will-change-[opacity,transform] ${
        highlight ? 'text-[#D7191F] font-semibold' : ''
      }`}
    >
      {word}
    </motion.span>
  );
};

const MiniChilliIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
    <path
      d="M5 13.5C7.6 10.4 12 9.4 16.4 11.2C19.6 12.5 21.5 15.2 22.6 17C18.6 17.8 13.6 17.3 9.7 15.8C7.7 15 6.2 14.3 5 13.5Z"
      fill="#D7191F"
    />
    <path
      d="M5.4 13C4.4 10.6 5.2 8 7.4 6.6"
      stroke="#1B5E20"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
  </svg>
);

const EN_HIGHLIGHT = new Set([
  'Bahrain',
  '100%',
  'real',
  'chillies—from',
  'Hot',
  'Sauces,',
  'Mabooch,',
  'Spices,',
  'Achar.',
]);

const AR_HIGHLIGHT = new Set([
  'البحرين',
  '١٠٠٪',
  'الصلصات',
  'الحارة',
  'والمعبوج',
  'والتوابل',
  'والأجار.',
]);

export const VanceAboutSection: React.FC<VanceAboutSectionProps> = ({
  lang = 'en',
}) => {
  const isAr = lang === 'ar';
  const patternId = useId();
  const containerRef = useRef<HTMLElement | null>(null);
  const copyRef = useRef<HTMLParagraphElement | null>(null);

  const { scrollYProgress: sectionScroll } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const { scrollYProgress: copyScroll } = useScroll({
    target: copyRef,
    offset: ['start 0.92', 'end 0.56'],
  });

  const titleSlideX = useTransform(
    sectionScroll,
    [0, 0.5, 1],
    [isAr ? -24 : 24, 0, isAr ? 14 : -14]
  );

  const copy = isAr
    ? 'تسوّق مباشرة أفضل الصلصات الحارة المصنوعة يدوياً في البحرين من فلفل طبيعي ١٠٠٪ — اللومي، الإصبار، التوت، ومانجو تانجو، إلى جانب المعبوج والتوابل والأجار بأحجام 90 و150 و250 مل مع توصيل سريع.'
    : 'Authentic Bahraini hot sauces handcrafted in small batches with 100% real chillies—from signature Hot Sauces, Mabooch, Spices, and Achar in 90 ml, 150 ml, and 250 ml across Mild, Hot, Extreme, and Madness heat levels.';

  const words = copy.split(' ');
  const highlightSet = isAr ? AR_HIGHLIGHT : EN_HIGHLIGHT;

  const tickerText = isAr
    ? 'معتدل · حار · حار جداً · جنوني · 90 مل · 150 مل · 250 مل'
    : 'MILD · HOT · EXTREME · MADNESS · 90 ML · 150 ML · 250 ML';

  return (
    <section
      ref={containerRef}
      id="about-dr-chilli"
      className="relative bg-[#FFFFFF] border-b border-[#EFEFEF] py-10 sm:py-14 md:py-16 px-4 sm:px-6 md:px-10 overflow-hidden"
    >
      {/* Continuously Drifting Animated Chilli + ECG Pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden opacity-[0.075]"
      >
        <motion.div
          animate={{ x: [0, -140], y: [0, -120] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          className="w-[calc(100%+140px)] h-[calc(100%+120px)] will-change-transform"
        >
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern
                id={patternId}
                width="140"
                height="120"
                patternUnits="userSpaceOnUse"
              >
                {/* Tilted Red Chilli 1 */}
                <g transform="translate(22 24) rotate(-22)">
                  <path
                    d="M2 10C5.2 6.8 10.6 5.8 15.8 7.8C19.6 9.3 21.8 12.2 23.2 14.2C18.4 15.2 12.4 14.6 7.8 12.8C5.2 11.9 3.4 11 2 10Z"
                    fill="#D7191F"
                  />
                  <path
                    d="M2.5 9.5C1.4 6.8 2.4 3.8 4.8 2.2"
                    stroke="#1B5E20"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    fill="none"
                  />
                </g>
                {/* Mini ECG Spark */}
                <path
                  d="M78 36H88L91 27L95 43L98 32L101 36H112"
                  stroke="#141010"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />
                {/* Tilted Chilli 2 */}
                <g transform="translate(92 80) rotate(18)">
                  <path
                    d="M2 10C5.2 6.8 10.6 5.8 15.8 7.8C19.6 9.3 21.8 12.2 23.2 14.2C18.4 15.2 12.4 14.6 7.8 12.8C5.2 11.9 3.4 11 2 10Z"
                    fill="#D7191F"
                  />
                  <path
                    d="M2.5 9.5C1.4 6.8 2.4 3.8 4.8 2.2"
                    stroke="#1B5E20"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    fill="none"
                  />
                </g>
                {/* Gold & Crimson Spice Dots */}
                <circle cx="48" cy="88" r="2.1" fill="#C9A24B" />
                <circle cx="56" cy="93" r="1.5" fill="#D7191F" />
                <circle cx="42" cy="95" r="1.3" fill="#141010" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill={`url(#${patternId})`} />
          </svg>
        </motion.div>
      </div>

      {/* Playful Floating Corner Chilli Accents (Desktop/Tablet) */}
      <motion.div
        aria-hidden="true"
        animate={{ y: [-6, 6, -6], rotate: [-14, 4, -14] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        className="hidden md:block pointer-events-none absolute top-8 start-10 lg:start-20 opacity-75"
      >
        <MiniChilliIcon className="w-7 h-7" />
      </motion.div>
      <motion.div
        aria-hidden="true"
        animate={{ y: [6, -6, 6], rotate: [16, -4, 16] }}
        transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
        className="hidden md:block pointer-events-none absolute bottom-12 end-10 lg:end-20 opacity-75"
      >
        <MiniChilliIcon className="w-7 h-7 -scale-x-100" />
      </motion.div>

      <div className="relative z-10 max-w-[920px] mx-auto text-center space-y-3.5 sm:space-y-4">
        {/* Eyebrow flanked by Animated ECG Chilli Marks */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center justify-center gap-2.5"
        >
          <motion.span
            animate={{ scale: [1, 1.08, 1] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            className="hidden sm:inline-block"
          >
            <DrChilliMonogram className="w-8 h-4.5 text-[#141010]" />
          </motion.span>
          <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.16em] text-[#D7191F]">
            {isAr ? 'عن د. تشيلي · البحرين' : 'ABOUT US · DR. CHILLI BAHRAIN'}
          </span>
          <motion.span
            animate={{ scale: [1, 1.08, 1] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
            className="hidden sm:inline-block"
          >
            <DrChilliMonogram className="w-8 h-4.5 text-[#141010] -scale-x-100" />
          </motion.span>
        </motion.div>

        {/* Main Title with Playful Script Accent & Animated Chilli Logo Mark */}
        <div className="overflow-hidden">
          <motion.h2
            style={{ x: titleSlideX }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="text-[21px] sm:text-[26px] md:text-[32px] font-semibold tracking-[-0.015em] text-[#141010] leading-snug inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1"
          >
            {isAr ? (
              <>
                <span>صلصات فلفل حار بحرينية أصلية، معبوج، توابل وأجار</span>
                <motion.span
                  animate={{ rotate: [-6, 4, -6] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                  className="inline-block"
                >
                  <DrChilliMonogram className="w-9 h-5 text-[#141010]" />
                </motion.span>
              </>
            ) : (
              <>
                <span>Small-Batch Bahraini</span>
                <motion.span
                  animate={{ y: [0, -2, 0] }}
                  transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
                  className="font-script-chilli text-[28px] sm:text-[34px] md:text-[40px] font-bold text-[#D7191F] leading-none"
                >
                  Hot Sauces,
                </motion.span>
                <span>Mabooch, Spices &amp; Achar</span>
                <motion.span
                  animate={{ rotate: [-8, 5, -8], scale: [1, 1.07, 1] }}
                  transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
                  className="inline-block"
                >
                  <DrChilliMonogram className="w-9 h-5 sm:w-10 sm:h-6 text-[#141010]" />
                </motion.span>
              </>
            )}
          </motion.h2>
        </div>

        {/* Scroll-Animated Sliding Copy */}
        <p
          ref={copyRef}
          className="text-[14px] sm:text-[16px] md:text-[18px] leading-[1.7] text-[#333333] max-w-[780px] mx-auto"
        >
          {words.map((word, idx) => {
            const start = idx / words.length;
            const end = Math.min(1, start + 1.8 / words.length);
            return (
              <SlideWord
                key={`${word}-${idx}`}
                word={word}
                range={[start, end]}
                progress={copyScroll}
                highlight={highlightSet.has(word)}
                isAr={isAr}
              />
            );
          })}
        </p>

        {/* Continuous Smooth Sliding Ticker Strip with Mini Chillies */}
        <div className="pt-3 overflow-hidden max-w-[680px] mx-auto [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
          <motion.div
            animate={{ x: isAr ? ['0%', '50%'] : ['0%', '-50%'] }}
            transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
            className="inline-flex items-center gap-4 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.2em] text-[#767676] whitespace-nowrap select-none will-change-transform"
          >
            {[0, 1].map((dup) => (
              <span key={dup} className="inline-flex items-center gap-3">
                <MiniChilliIcon className="w-3.5 h-3.5 -rotate-12" />
                <span>{tickerText}</span>
                <MiniChilliIcon className="w-3.5 h-3.5 rotate-12" />
                <span>{isAr ? 'صناعة بحرينية ١٠٠٪' : '100% BAHRAINI SMALL BATCH'}</span>
              </span>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
