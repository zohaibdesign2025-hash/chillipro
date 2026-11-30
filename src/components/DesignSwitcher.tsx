import React from 'react';
import { BrandTheme } from '../data/absoluteCollagenCatalog';

interface DesignSwitcherProps {
  activeBrand: BrandTheme;
  onSelectBrand: (brand: BrandTheme) => void;
}

export const DesignSwitcher: React.FC<DesignSwitcherProps> = ({
  activeBrand,
  onSelectBrand,
}) => {
  return (
    <div
      role="region"
      aria-label="Storefront design switcher"
      className="fixed bottom-[72px] md:bottom-5 right-3 md:right-5 z-50 flex items-center gap-1 p-1 rounded-full bg-[#111111]/95 backdrop-blur-md text-white shadow-[0_10px_30px_rgba(0,0,0,0.28)] border border-white/15"
    >
      <span className="hidden sm:inline-block pl-2.5 pr-1 text-[9px] uppercase tracking-[0.12em] text-white/60 font-medium">
        Theme
      </span>

      <button
        type="button"
        onClick={() => onSelectBrand('kora')}
        className={`px-3 py-1.5 rounded-full text-[10px] font-medium tracking-[0.04em] transition-all cursor-pointer ${
          activeBrand === 'kora'
            ? 'bg-[#FBF7EF] text-[#111111] shadow-xs'
            : 'text-white/75 hover:text-white'
        }`}
      >
        1. Dr. Chilli
      </button>

      <button
        type="button"
        onClick={() => onSelectBrand('vance')}
        className={`px-3 py-1.5 rounded-full text-[10px] font-medium tracking-[0.06em] transition-all cursor-pointer whitespace-nowrap ${
          activeBrand === 'vance'
            ? 'bg-[#D7191F] text-[#FFFFFF] ring-1 ring-white/50 shadow-xs'
            : 'text-white/75 hover:text-white'
        }`}
      >
        2. Dr. Chilli Classic
      </button>
    </div>
  );
};
