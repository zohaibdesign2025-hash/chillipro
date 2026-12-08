import React from 'react';
import { motion } from 'motion/react';

interface DrChilliLogoProps {
  className?: string;
  imgClassName?: string;
  invert?: boolean;
}

export const DrChilliLogo: React.FC<DrChilliLogoProps> = ({
  className = '',
  imgClassName = 'h-[40px] sm:h-[46px] md:h-[50px]',
  invert = false,
}) => {
  return (
    <motion.span
      whileHover={{ scale: 1.03 }}
      transition={{ type: 'spring', stiffness: 360, damping: 22 }}
      className={`inline-flex items-center select-none bg-transparent ${className}`}
    >
      <img
        src={
          invert
            ? '/assets/dr-chilli-logo-light-transparent.png'
            : '/assets/dr-chilli-logo-transparent.png'
        }
        alt="Dr. Chilli — Spice Up Your Life"
        decoding="async"
        className={`${imgClassName} w-auto max-w-none object-contain bg-transparent block`}
      />
    </motion.span>
  );
};

export const DrChilliMonogram: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 44 24" className={className} fill="none" aria-hidden="true">
    <path
      d="M2 14H10L13 5L17 20L20 9L23 14H31"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M31 14C33 11.6 36.2 11 39.2 12.2C41.4 13.1 42.6 15 43.4 16.2C40.8 16.8 37.3 16.4 34.4 15.4C33 14.9 31.9 14.4 31 14Z"
      fill="#D7191F"
    />
    <path
      d="M31.3 13.6C30.7 12 31.1 10.4 32.5 9.5"
      stroke="#1B5E20"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
  </svg>
);
