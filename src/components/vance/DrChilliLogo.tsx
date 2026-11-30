import React from 'react';
import { motion } from 'motion/react';

interface DrChilliLogoProps {
  className?: string;
  invert?: boolean;
}

export const DrChilliLogo: React.FC<DrChilliLogoProps> = ({
  className = '',
  invert = false,
}) => {
  const ink = invert ? '#FFF8F2' : '#141010';
  return (
    <motion.span
      whileHover={{ scale: 1.03 }}
      transition={{ type: 'spring', stiffness: 360, damping: 22 }}
      className={`inline-flex items-center gap-1.5 select-none group ${className}`}
    >
      <span
        className="font-script-chilli text-[24px] sm:text-[28px] md:text-[31px] font-bold leading-none tracking-[-0.01em]"
        style={{ color: ink }}
      >
        Dr. Chilli
      </span>
      <svg
        viewBox="0 0 64 24"
        className="w-[46px] sm:w-[54px] h-[18px] sm:h-[20px] shrink-0 overflow-visible"
        fill="none"
        aria-hidden="true"
      >
        {/* Heartbeat (ECG) pulse line */}
        <motion.path
          d="M1 14H13L17 4L22 21L26 9L29 14H44"
          stroke={ink}
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0.25, opacity: 0.7 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        />
        {/* Animated Chilli Pepper */}
        <motion.g
          animate={{ rotate: [0, -4, 3, 0] }}
          transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '46px 14px' }}
        >
          <path
            d="M44 14C46.5 11.2 50.8 10.2 55.2 11.8C58.8 13.1 61 15.8 62.5 17.6C58.5 18.4 53.5 17.9 49.4 16.5C47.2 15.7 45.4 14.9 44 14Z"
            fill="#D7191F"
          />
          <path
            d="M44.5 13.5C43.5 11.2 44.2 8.8 46.2 7.5"
            stroke="#1B5E20"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </motion.g>
      </svg>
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
