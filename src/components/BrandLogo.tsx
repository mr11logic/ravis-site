import React from 'react';
import { siteConfig } from '../config/siteConfig';

interface BrandLogoProps {
  variant?: 'dark' | 'light';
  showWordmark?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'dark',
  showWordmark = true,
}) => {
  const strokeColor = variant === 'light' ? '#FFFFFF' : '#141413';
  const accentColor = '#9C7E54';

  return (
    <span className="inline-flex items-center gap-3 whitespace-nowrap shrink-0 select-none">
      <svg
        width="28"
        height="28"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label={siteConfig.logoAlt}
        className="shrink-0"
      >
        <rect x="2" y="2" width="28" height="28" stroke={strokeColor} strokeWidth="1.4" />
        <path d="M10 28V10H22" stroke={strokeColor} strokeWidth="1.4" />
        <path d="M16 28V16H28" stroke={accentColor} strokeWidth="1.4" />
      </svg>
      {showWordmark && (
        <span className="inline-flex items-baseline gap-2">
          <span
            className={`text-xl font-semibold tracking-tight ${
              variant === 'light' ? 'text-white' : 'text-[#141413]'
            }`}
          >
            {siteConfig.companyName}
          </span>
          <span
            className={`hidden sm:inline text-[11px] tracking-[0.22em] font-editorial uppercase ${
              variant === 'light' ? 'text-white/75' : 'text-[#5C5954]'
            }`}
            dir="ltr"
          >
            {siteConfig.companyNameEn}
          </span>
        </span>
      )}
    </span>
  );
};
