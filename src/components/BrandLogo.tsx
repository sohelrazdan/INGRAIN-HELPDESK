import React from 'react';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showSubtitle?: boolean;
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ 
  size = 'md', 
  showSubtitle = false,
  className = '' 
}) => {
  const iconSizes = {
    sm: 'w-6 h-6',
    md: 'w-8 h-8',
    lg: 'w-10 h-10'
  };

  const textSizes = {
    sm: 'text-base font-bold tracking-tight',
    md: 'text-lg font-bold tracking-tight',
    lg: 'text-2xl font-bold tracking-tight'
  };

  return (
    <div className={`flex items-center gap-2.5 select-none ${className}`}>
      {/* Architectural Geometric Mark */}
      <div className={`relative ${iconSizes[size]} bg-[#263238] rounded-md flex items-center justify-center p-1.5 shadow-sm text-white shrink-0`}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="w-full h-full">
          {/* Architectural structural grid and cantilever motif */}
          <path d="M3 21h18" stroke="#FFFFFF" strokeLinecap="round" />
          <path d="M6 21V5l9 5v11" stroke="#FFFFFF" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M15 10l6-3.5v14.5" stroke="#FF6B00" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="6" cy="5" r="1.5" fill="#FF6B00" stroke="none" />
        </svg>
      </div>

      <div className="flex flex-col justify-center leading-none">
        <div className="flex items-center gap-1.5">
          <span className={`text-[#263238] dark:text-white ${textSizes[size]}`}>
            INGRAIN
          </span>
          <span className="text-[#FF6B00] font-semibold text-xs tracking-wider uppercase px-1.5 py-0.5 rounded bg-[#FF6B00]/10 border border-[#FF6B00]/20">
            HelpDesk
          </span>
        </div>
        {showSubtitle && (
          <span className="text-[10px] text-slate-500 dark:text-slate-400 font-medium tracking-wide mt-0.5">
            Ingrain Architects Internal Support
          </span>
        )}
      </div>
    </div>
  );
};
