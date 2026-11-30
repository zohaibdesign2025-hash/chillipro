import React, { useRef } from 'react';
import { motion, useScroll, useTransform, MotionValue } from 'motion/react';
import { CollectionCategory } from '../../data/catalog';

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
  const opacity = useTransform(progress, range, [0.18, 1]);
  const x = useTransform(progress, range, [isAr ? -14 : 14, 0]);

  return (
    <motion.span
      style={{ opacity, x }}
      className={`inline-block me-[0.26em] will-change-[opacity,transform] ${
        highlight ? 'text-[#D7191F] font-medium' : ''
      }`}
    >
      {word}
    </motion.span>
  );
};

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

  const titleSlideX = useTransform(sectionScroll, [0, 0.5, 1], [isAr ? -24 : 24, 0, isAr ? 16 : -16]);
  const marqueeX = useTransform(sectionScroll, [0, 1], [isAr ? '-8%' : '8%', isAr ? '8%' : '-8%']);

  const copy = isAr
    ? 'تسوّق مباشرة أفضل الصلصات الحارة المصنوعة يدوياً في البحرين من فلفل طبيعي ١٠٠٪ — اللومي، الإصبار، التوت، ومانجو تانجو، إلى جانب المعبوج والتوابل والأجار بأحجام 90 و150 و250 مل مع توصيل سريع.'
    : 'Authentic Bahraini hot sauces handcrafted in small batches with 100% real chillies—from signature Hot Sauces, Mabooch, Spices, and Achar in 90 ml, 150 ml, and 250 ml across Mild, Hot, Extreme, and Madness heat levels.';

  const words = copy.split(' ');
  const highlightSet = isAr ? AR_HIGHLIGHT : EN_HIGHLIGHT;

  return (
    <section
      ref={containerRef}
      id="about-dr-chilli"
      className="bg-[#FFFFFF] border-b border-[#EFEFEF] py-9 sm:py-12 md:py-14 px-4 sm:px-6 md:px-10 overflow-hidden"
    >
      <div className="max-w-[920px] mx-auto text-center space-y-3 sm:space-y-4">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.16em] text-[#D7191F]"
        >
          {isAr ? 'عن د. تشيلي · البحرين' : 'ABOUT US · DR. CHILLI BAHRAIN'}
        </motion.p>

        <div className="overflow-hidden">
          <motion.h2
            style={{ x: titleSlideX }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="text-[21px] sm:text-[26px] md:text-[32px] font-semibold tracking-[-0.015em] text-[#141010] leading-snug"
          >
            {isAr
              ? 'صلصات فلفل حار بحرينية أصلية، معبوج، توابل وأجار'
              : 'Small-Batch Bahraini Hot Sauces, Mabooch, Spices & Achar'}
          </motion.h2>
        </div>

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

        {/* Subtle Horizontal Scroll-Slide Accent Line */}
        <div className="pt-2 overflow-hidden">
          <motion.p
            style={{ x: marqueeX }}
            className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9A9A9A] whitespace-nowrap select-none"
          >
            {isAr
              ? 'معتدل · حار · حار جداً · جنوني · 90 مل · 150 مل · 250 مل'
              : 'MILD · HOT · EXTREME · MADNESS · 90 ML · 150 ML · 250 ML'}
          </motion.p>
        </div>
      </div>
    </section>
  );
};
