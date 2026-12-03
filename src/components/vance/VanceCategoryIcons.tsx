import React from 'react';
import { Flame } from 'lucide-react';
import { VanceFilterCategory } from '../../data/vanceCatalog';

export const MaboochBowlIcon: React.FC<{ className?: string }> = ({
  className = 'w-4 h-4',
}) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M3 12h18" />
    <path d="M4.5 12a7.5 7.5 0 0 0 15 0" />
    <path d="M9 20h6" />
    <path d="M14.5 12 18 6" />
    <path d="M9 9c0-1.1.9-1.7.9-3" />
    <path d="M12.2 8.5c0-.9.8-1.4.8-2.4" />
  </svg>
);

export const SpicesMortarIcon: React.FC<{ className?: string }> = ({
  className = 'w-4 h-4',
}) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M4 12.5h16" />
    <path d="M5.5 12.5a6.5 6.5 0 0 0 13 0" />
    <path d="M8.5 19.5h7" />
    <path d="M14.5 12.5 18.5 5" />
    <circle cx="9.2" cy="9" r="0.9" fill="currentColor" stroke="none" />
    <circle cx="12" cy="7.3" r="0.9" fill="currentColor" stroke="none" />
  </svg>
);

export const AcharJarIcon: React.FC<{ className?: string }> = ({
  className = 'w-4 h-4',
}) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <rect x="7" y="3" width="10" height="3" rx="1" />
    <path d="M6.8 6h10.4l1 2.4v10.1A2.5 2.5 0 0 1 15.7 21H8.3a2.5 2.5 0 0 1-2.5-2.5V8.4L6.8 6Z" />
    <circle cx="10.4" cy="13.2" r="1.9" />
    <circle cx="14.3" cy="15.8" r="1.6" />
  </svg>
);

export const renderVanceCategoryIcon = (
  key: VanceFilterCategory,
  className = 'w-3.5 h-3.5 sm:w-4 sm:h-4'
) => {
  switch (key) {
    case 'Hot Sauces':
      return <Flame className={`${className} stroke-[1.9]`} aria-hidden="true" />;
    case 'Mabooch':
      return <MaboochBowlIcon className={className} />;
    case 'Spices':
      return <SpicesMortarIcon className={className} />;
    case 'Achar':
      return <AcharJarIcon className={className} />;
  }
};

export const FullColorCategoryIcon: React.FC<{
  category: VanceFilterCategory;
  className?: string;
}> = ({ category, className = 'w-10 h-10 sm:w-11 sm:h-11' }) => {
  switch (category) {
    case 'Hot Sauces':
      return (
        <svg
          viewBox="0 0 36 36"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="1.65"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`text-white ${className}`}
          aria-hidden="true"
        >
          {/* Cap & Neck */}
          <rect x="15" y="4" width="6" height="3.5" rx="1" />
          <path d="M15.5 7.5v3.5l-3.8 4.4a3 3 0 0 0-.7 2V29a2.5 2.5 0 0 0 2.5 2.5h9A2.5 2.5 0 0 0 25 29V17.4a3 3 0 0 0-.7-2L20.5 11V7.5" />
          <path d="M14.5 11h7" />
          {/* Minimalist Flame Drop Inside Bottle */}
          <path d="M18.3 17.8c.5 1.5 2.1 2.4 2.7 4.2.5 1.7-.4 3.8-2.4 4.3-1.8.4-3.6-.8-3.8-2.6-.2-1.5.7-2.9 1.7-3.8.2.8.8 1.4 1.4 1.6-.4-1.3-.1-2.5.4-3.7Z" />
        </svg>
      );

    case 'Achar':
      return (
        <svg
          viewBox="0 0 36 36"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="1.65"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`text-white ${className}`}
          aria-hidden="true"
        >
          {/* Jar Lid & Body */}
          <rect x="10.5" y="5" width="15" height="3.8" rx="1.2" />
          <path d="M10.5 8.8h15l1.6 3.2v15a3.5 3.5 0 0 1-3.5 3.5H12.4a3.5 3.5 0 0 1-3.5-3.5V12l1.6-3.2Z" />
          <path d="M9.5 13.8h17" />
          {/* Olives & Pickled Chilli Inside */}
          <circle cx="14.5" cy="20" r="2.4" />
          <circle cx="21.5" cy="24" r="2.3" />
          <path d="M19.2 16.5c2-.4 3.5.7 3.8 2.2-1.7.4-3.1-.4-3.8-2.2Z" />
        </svg>
      );

    case 'Mabooch':
      return (
        <svg
          viewBox="0 0 36 36"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="1.65"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`text-white ${className}`}
          aria-hidden="true"
        >
          {/* Ceramic Bowl & Base */}
          <path d="M5.5 18h25a12.5 12.5 0 0 1-25 0Z" />
          <path d="M12.5 30.5h11" />
          {/* Crushed Chilli Mound & Spoon */}
          <path d="M8.5 18c2-2.8 5.5-4.2 9.5-4.2 4 0 7.5 1.4 9.5 4.2" />
          <path d="M22.2 17.4 29 7.2" />
          {/* Delicate Spice Heat Wisps */}
          <path d="M12.8 10.2c0-1.4 1.1-2.1 1.1-3.6" />
          <path d="M17.8 9.5c0-1.4 1.1-2.1 1.1-3.6" />
        </svg>
      );

    case 'Spices':
      return (
        <svg
          viewBox="0 0 36 36"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="1.65"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`text-white ${className}`}
          aria-hidden="true"
        >
          {/* Mortar & Pestle */}
          <path d="M6.5 18.5h23a11.5 11.5 0 0 1-23 0Z" />
          <path d="M12.5 30h11" />
          <path d="M21.5 18.5 29 7.5" />
          {/* Spice Pile & Botanical Herb/Star Anise */}
          <path d="M9.5 18.5c2-2.8 5.1-4.3 8.5-4.3 3.4 0 6.5 1.5 8.5 4.3" />
          <path d="M12.5 6.5v5M10.3 7.8l4.4 2.4M14.7 7.8l-4.4 2.4" />
        </svg>
      );
  }
};
