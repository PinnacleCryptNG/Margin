import React from 'react';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
  showSubtitle?: boolean;
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  size = 'md',
  showText = true,
  showSubtitle = true,
  className = '',
}) => {
  // Dimension mappings
  const iconDimensions = {
    sm: 'w-7 h-7',
    md: 'w-9 h-9',
    lg: 'w-11 h-11',
    xl: 'w-14 h-14',
  };

  const textSizes = {
    sm: 'text-base',
    md: 'text-lg',
    lg: 'text-xl',
    xl: 'text-2xl',
  };

  const subtitleSizes = {
    sm: 'text-[9px]',
    md: 'text-[10px]',
    lg: 'text-[11px]',
    xl: 'text-xs',
  };

  return (
    <div className={`flex items-center gap-2.5 select-none ${className}`}>
      {/* Brand Glyph Symbol */}
      <div
        className={`${iconDimensions[size]} relative rounded-xl bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 dark:from-emerald-500/20 dark:via-slate-900 dark:to-slate-950 border border-slate-800 dark:border-emerald-500/30 shadow-xs flex items-center justify-center overflow-hidden shrink-0 group`}
      >
        {/* Subtle ambient backglow */}
        <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/20 via-transparent to-teal-400/20 pointer-events-none" />

        {/* Bespoke Geometric MARGIN Emblem: Ascending Precision Profit Corridor & Delta */}
        <svg
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-5/6 h-5/6 relative z-10 transition-transform duration-300 group-hover:scale-105"
        >
          <defs>
            <linearGradient id="marginGrad1" x1="4" y1="28" x2="28" y2="4" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#10b981" />
              <stop offset="100%" stopColor="#34d399" />
            </linearGradient>
            <linearGradient id="marginGrad2" x1="8" y1="24" x2="24" y2="8" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#059669" />
              <stop offset="100%" stopColor="#10b981" />
            </linearGradient>
            <linearGradient id="marginAccent" x1="16" y1="4" x2="28" y2="16" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#6ee7b7" />
              <stop offset="100%" stopColor="#10b981" />
            </linearGradient>
          </defs>

          {/* Base Foundation Pillar (Left) */}
          <path
            d="M6 24V11C6 9.89543 6.89543 9 8 9H10C11.1046 9 12 9.89543 12 11V24C12 25.1046 11.1046 26 10 26H8C6.89543 26 6 25.1046 6 24Z"
            fill="url(#marginGrad2)"
            fillOpacity="0.85"
          />

          {/* Central Ascending Margin Pillar (Middle) */}
          <path
            d="M14 24V7C14 5.89543 14.8954 5 16 5H18C19.1046 5 20 5.89543 20 7V24C20 25.1046 19.1046 26 18 26H16C14.8954 26 14 25.1046 14 24Z"
            fill="url(#marginGrad1)"
          />

          {/* Right Growth & Expansion Delta (Right) */}
          <path
            d="M22 24V14C22 12.8954 22.8954 12 24 12H26C27.1046 12 28 12.8954 28 14V24C28 25.1046 27.1046 26 26 26H24C22.8954 26 22 25.1046 22 24Z"
            fill="url(#marginGrad2)"
            fillOpacity="0.85"
          />

          {/* Dynamic Upward Profit Trajectory Vector */}
          <path
            d="M7 16L17 6L27 10"
            stroke="url(#marginAccent)"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Delta Growth Node */}
          <circle cx="17" cy="6" r="2.2" fill="#34d399" />
        </svg>
      </div>

      {/* Brand Typography */}
      {showText && (
        <div className="flex flex-col leading-none">
          <div className={`font-bold tracking-tight text-slate-900 dark:text-white ${textSizes[size]}`}>
            MARGIN
          </div>
          {showSubtitle && (
            <div className={`font-semibold tracking-wider uppercase text-emerald-600 dark:text-emerald-400 mt-0.5 ${subtitleSizes[size]}`}>
              Profit Protection
            </div>
          )}
        </div>
      )}
    </div>
  );
};
