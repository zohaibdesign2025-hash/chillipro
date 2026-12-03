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
