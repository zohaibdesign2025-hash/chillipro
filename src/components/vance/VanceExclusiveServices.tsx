import React from 'react';

interface VanceExclusiveServicesProps {
  lang?: 'en' | 'ar';
  onOpenModal: (modal: 'trade' | 'account' | 'materials') => void;
}

const SERVICES = [
  { en: 'Small Batch', ar: 'إنتاج محدود', modal: 'materials' as const },
  { en: 'Real Chillies', ar: 'فلفل طبيعي ١٠٠٪', modal: 'materials' as const },
  { en: 'Three Heat Levels', ar: 'ثلاث درجات حرارة', modal: 'materials' as const },
  { en: 'Bahrain Delivery', ar: 'توصيل سريع بالبحرين', modal: 'account' as const },
  { en: 'Gift Prescriptions', ar: 'هدايا د. تشيلي', modal: 'trade' as const },
  { en: 'Our Story', ar: 'قصتنا', modal: 'materials' as const },
  { en: 'Recipes & Pairings', ar: 'وصفات وتقديم', modal: 'materials' as const },
  { en: 'Restaurant Supply', ar: 'توريد المطاعم', modal: 'trade' as const },
];

export const VanceExclusiveServices: React.FC<VanceExclusiveServicesProps> = ({
  lang = 'en',
  onOpenModal,
}) => {
  const isAr = lang === 'ar';
  return (
    <section className="bg-[#FFFFFF] text-[#111111] py-10 md:py-12 px-5 md:px-9 border-t border-[#F0F0F0]">
      <div className="max-w-[1440px] mx-auto">
        <h2 className="text-center text-[14px] font-semibold tracking-[0.01em] text-[#111111] mb-7">
          {isAr ? 'لماذا يختارنا عشاق النكهة الحارة' : 'Why People Keep Coming Back'}
        </h2>
        <div className="flex flex-wrap md:flex-nowrap items-center justify-center md:justify-between gap-x-8 gap-y-4 max-w-[1260px] mx-auto">
          {SERVICES.map((svc) => (
            <button
              key={svc.en}
              type="button"
              onClick={() => onOpenModal(svc.modal)}
              className="text-[12px] text-[#222222] hover:underline underline-offset-4 whitespace-nowrap cursor-pointer"
            >
              {isAr ? svc.ar : svc.en}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
