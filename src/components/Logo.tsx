import React from 'react';

interface LogoProps {
  className?: string;
  glow?: boolean;
}

export const Logo: React.FC<LogoProps> = ({ className = "w-24 h-24", glow = false }) => {
  return (
    <div className={`relative select-none flex flex-col items-center justify-center ${className}`}>
      <svg 
        viewBox="0 0 400 250" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg" 
        className={`w-full h-full drop-shadow-md ${glow ? 'drop-shadow-[0_0_15px_rgba(242,169,0,0.5)] transition-all duration-500' : ''}`}
      >
        <defs>
          <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F2A900" />
            <stop offset="50%" stopColor="#FFD700" />
            <stop offset="100%" stopColor="#C5A880" />
          </linearGradient>
        </defs>
        
        {/* Outer Peak - Left Segment */}
        <path 
          d="M 200 40 L 80 160 H 140 L 200 100 L 200 40 Z" 
          fill="url(#goldGrad)" 
        />
        
        {/* Outer Peak - Right Segment */}
        <path 
          d="M 200 40 L 320 160 H 260 L 200 100 L 200 40 Z" 
          fill="url(#goldGrad)" 
          opacity="0.9"
        />

        {/* Inner Mountain Peak / Chevron Left */}
        <path 
          d="M 200 100 L 120 180 H 160 L 200 140 Z" 
          fill="url(#goldGrad)"
        />
        
        {/* Inner Mountain Peak / Chevron Right */}
        <path 
          d="M 200 100 L 280 180 H 240 L 200 140 Z" 
          fill="url(#goldGrad)"
          opacity="0.9"
        />

        {/* Small Center Anchor Point at base */}
        <path 
          d="M 200 150 L 170 180 H 230 Z" 
          fill="url(#goldGrad)"
          opacity="0.8"
        />

        {/* The Bottom Rectangular Base Bar */}
        <rect x="60" y="195" width="280" height="25" fill="url(#goldGrad)" rx="2"/>
        
        {/* Text 'J A B A L' centered inside base bar */}
        <text 
          x="200" 
          y="213" 
          fill="#080808" 
          fontFamily="var(--font-inter), sans-serif" 
          fontWeight="800" 
          fontSize="15" 
          letterSpacing="18" 
          textAnchor="middle"
          alignmentBaseline="middle"
        >
          JABAL
        </text>
      </svg>
    </div>
  );
};
