import React from 'react';

interface PatternProps {
  className?: string;
  height?: number;
}

export const Pattern: React.FC<PatternProps> = ({ className = "w-full", height = 40 }) => {
  return (
    <div className={`overflow-hidden flex select-none ${className}`} style={{ height: `${height}px` }}>
      <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="jabalBorderPattern" x="0" y="0" width="60" height="40" patternUnits="userSpaceOnUse">
            <g stroke="#F2A900" strokeWidth="1.5" fill="none" opacity="0.8">
              {/* Core Diamond Cross */}
              <path d="M 30 0 L 60 20 L 30 40 L 0 20 Z" />
              
              {/* Inner Diamond Ring */}
              <path d="M 30 10 L 50 20 L 30 30 L 10 20 Z" strokeOpacity="0.6"/>
              
              {/* Overlapping Xs */}
              <path d="M 0 0 L 60 40 M 60 0 L 0 40" strokeWidth="1" opacity="0.4"/>
              
              {/* Small Center Star element */}
              <path d="M 30 15 L 33 20 L 30 25 L 27 20 Z" fill="#F2A900" stroke="none"/>
              
              {/* Top and bottom caps to reinforce horizontal lines */}
              <line x1="0" y1="0" x2="60" y2="0" strokeWidth="2" strokeOpacity="0.9"/>
              <line x1="0" y1="40" x2="60" y2="40" strokeWidth="2" strokeOpacity="0.9"/>
            </g>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#jabalBorderPattern)" />
      </svg>
    </div>
  );
};
