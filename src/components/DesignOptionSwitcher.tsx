import React from 'react';
import { Layers } from 'lucide-react';

export type DesignOption = 'option1' | 'option2';

interface DesignOptionSwitcherProps {
  activeOption: DesignOption;
  onChange: (option: DesignOption) => void;
}

export const DesignOptionSwitcher: React.FC<DesignOptionSwitcherProps> = ({
  activeOption,
  onChange,
}) => {
  return (
    <div
      role="group"
      aria-label="Design option switcher"
      className="fixed bottom-[72px] md:bottom-5 right-3 md:right-5 z-50 inline-flex items-center gap-1 p-1 rounded-lg bg-[#141010]/92 backdrop-blur-md border border-white/15 shadow-2xl text-[11px]"
    >
      <span className="hidden sm:inline-flex items-center gap-1 px-2 text-white/65 font-semibold uppercase tracking-[0.06em]">
        <Layers className="w-3 h-3 text-[#C9A24B]" />
        Layout
      </span>

      <button
        type="button"
        onClick={() => {
          onChange('option1');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        className={`px-2.5 py-1.5 rounded-md font-semibold transition-all cursor-pointer ${
          activeOption === 'option1'
            ? 'bg-[#D7191F] text-white shadow-xs'
            : 'text-white/80 hover:text-white hover:bg-white/10'
        }`}
      >
        Option 1
      </button>

      <button
        type="button"
        onClick={() => {
          onChange('option2');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        className={`px-2.5 py-1.5 rounded-md font-semibold transition-all cursor-pointer ${
          activeOption === 'option2'
            ? 'bg-[#D7191F] text-white shadow-xs'
            : 'text-white/80 hover:text-white hover:bg-white/10'
        }`}
      >
        Option 2
      </button>
    </div>
  );
};
