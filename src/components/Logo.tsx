import React from 'react';

export interface LogoProps {
  variant?: 'horizontal' | 'stacked' | 'emblem' | 'monochrome' | 'favicon' | 'imageOnly';
  theme?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  monochromeColor?: string;
  className?: string;
}

/**
 * Geometric Sunflower Isotipo (Pure SVG)
 * Clean vector, flat design, featuring symmetrical geometric sunflower petals
 * with a subtle coat hanger and leaf silhouette in the central circle.
 */
export const IsotipoSVG: React.FC<{
  sizeClass?: string;
  isMonochrome?: boolean;
  monochromeColor?: string;
  theme?: 'light' | 'dark';
}> = ({ sizeClass = 'w-10 h-10', isMonochrome = false, monochromeColor, theme = 'light' }) => {
  // Color palette
  const yellowPetal = isMonochrome ? monochromeColor || (theme === 'dark' ? '#FFFFFF' : '#556B2F') : '#F4C542';
  const oliveAccent = isMonochrome ? monochromeColor || (theme === 'dark' ? '#FFFFFF' : '#556B2F') : '#6B8E23';
  const centerBg = isMonochrome ? monochromeColor || (theme === 'dark' ? '#FFFFFF' : '#556B2F') : '#556B2F';
  const iconCutout = isMonochrome ? (theme === 'dark' ? '#1C1917' : '#FFFFFF') : '#FFFFFF';

  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${sizeClass} flex-shrink-0 transition-transform duration-300 group-hover:scale-105`}
    >
      {/* 12 Symmetrical Geometric Sunflower Petals */}
      {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((angle) => (
        <path
          key={angle}
          d="M 50 8 C 58 20, 58 35, 50 42 C 42 35, 42 20, 50 8 Z"
          fill={yellowPetal}
          transform={`rotate(${angle} 50 50)`}
        />
      ))}

      {/* 12 Inner Accent Geometric Rays for Elegance */}
      {!isMonochrome &&
        [15, 45, 75, 105, 135, 165, 195, 225, 255, 285, 315, 345].map((angle) => (
          <path
            key={`inner-${angle}`}
            d="M 50 16 C 54 26, 54 36, 50 41 C 46 36, 46 26, 50 16 Z"
            fill={oliveAccent}
            opacity="0.8"
            transform={`rotate(${angle} 50 50)`}
          />
        ))}

      {/* Central Geometric Dark Green Circle */}
      <circle cx="50" cy="50" r="22" fill={centerBg} />

      {/* Elegant Coat Hanger (Percha) & Sustainable Leaf Silhouette inside Central Circle */}
      {/* 1. Metallic Hanger Hook */}
      <path
        d="M 50 34 C 50 29.5, 55 29.5, 55 33.5 C 55 37, 50 38, 50 42.5"
        stroke={iconCutout}
        strokeWidth="2.4"
        strokeLinecap="round"
        fill="none"
      />
      {/* 2. Triangular Wooden Hanger Body */}
      <path
        d="M 34 54.5 L 50 42.5 L 66 54.5 C 67.5 55.5, 66 58, 63.5 58 L 36.5 58 C 34 58, 32.5 55.5, 34 54.5 Z"
        fill={iconCutout}
      />
      {/* Cutout Bar Inner Groove */}
      <path
        d="M 38 56.5 L 62 56.5 L 50 46 Z"
        fill={centerBg}
      />
      {/* 3. Golden Sustainable Leaf Accent at center base */}
      <path
        d="M 50 63 C 58 63 61 58 58 53 C 51 53 47 58 50 63 Z"
        fill={isMonochrome ? iconCutout : '#F4C542'}
      />
    </svg>
  );
};

export const Logo: React.FC<LogoProps> = ({
  variant = 'horizontal',
  theme = 'light',
  size = 'md',
  monochromeColor,
  className = '',
}) => {
  const isMonochrome = variant === 'monochrome';

  // Typography colors
  const primaryTextColor = isMonochrome
    ? monochromeColor || (theme === 'dark' ? 'text-white' : 'text-[#354E13]')
    : theme === 'dark'
    ? 'text-white'
    : 'text-[#354E13]';

  const subtextColor = isMonochrome
    ? monochromeColor || (theme === 'dark' ? 'text-stone-300' : 'text-[#556B2F]')
    : theme === 'dark'
    ? 'text-[#F4C542]'
    : 'text-[#556B2F]';

  const tagColor = isMonochrome
    ? monochromeColor || (theme === 'dark' ? 'text-stone-300' : 'text-[#6B8E23]')
    : theme === 'dark'
    ? 'text-stone-200'
    : 'text-[#6B8E23]';

  // Isotipo size mapping
  const isotipoSizes = {
    sm: 'w-8 h-8',
    md: 'w-11 h-11 sm:w-13 sm:h-13',
    lg: 'w-20 h-20 sm:w-24 sm:h-24',
    xl: 'w-32 h-32 sm:w-40 sm:h-40',
  };

  // Favicon 1:1 Square
  if (variant === 'favicon') {
    return (
      <div className={`p-2 bg-[#556B2F] rounded-2xl flex items-center justify-center shadow-md ${className}`}>
        <IsotipoSVG sizeClass="w-full h-full" theme="dark" />
      </div>
    );
  }

  // Solo Isotipo / Emblem
  if (variant === 'emblem') {
    return (
      <div className={`inline-flex items-center justify-center ${className}`}>
        <IsotipoSVG
          sizeClass={isotipoSizes[size]}
          isMonochrome={isMonochrome}
          monochromeColor={monochromeColor}
          theme={theme}
        />
      </div>
    );
  }

  // Logo Vertical / Stacked (Boutique Serif Style)
  if (variant === 'stacked') {
    return (
      <div className={`flex flex-col items-center text-center select-none group ${className}`}>
        {/* Isotipo */}
        <div className="mb-2">
          <IsotipoSVG
            sizeClass={isotipoSizes[size]}
            isMonochrome={isMonochrome}
            monochromeColor={monochromeColor}
            theme={theme}
          />
        </div>

        {/* — ALMACÉN — */}
        <div className="flex items-center justify-center space-x-2 my-1">
          <span className={`h-[1.5px] w-6 sm:w-10 ${theme === 'dark' ? 'bg-[#F4C542]' : 'bg-[#556B2F]'}`} />
          <span className={`text-[11px] sm:text-xs font-extrabold tracking-[0.3em] uppercase ${subtextColor}`}>
            ALMACÉN
          </span>
          <span className={`h-[1.5px] w-6 sm:w-10 ${theme === 'dark' ? 'bg-[#F4C542]' : 'bg-[#556B2F]'}`} />
        </div>

        {/* LOS GIRASOLES */}
        <h1
          className={`font-serif font-black tracking-tight leading-none text-2xl sm:text-4xl md:text-5xl my-1 ${primaryTextColor}`}
          style={{ fontFamily: "'Playfair Display', 'Georgia', serif" }}
        >
          LOS GIRASOLES
        </h1>

        {/* — MODA AMERICANA ACCESIBLE — */}
        <div className="flex items-center justify-center space-x-2 mt-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-[#F4C542]" />
          <span className={`text-[10px] sm:text-xs font-bold tracking-[0.22em] uppercase ${tagColor}`}>
            MODA AMERICANA ACCESIBLE
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-[#F4C542]" />
        </div>
      </div>
    );
  }

  // Logo Horizontal (Header Navbar default - Classic Boutique Serif Style)
  return (
    <div className={`flex items-center space-x-3 sm:space-x-3.5 select-none group ${className}`}>
      {/* Isotipo Symbol */}
      <IsotipoSVG
        sizeClass={isotipoSizes[size]}
        isMonochrome={isMonochrome}
        monochromeColor={monochromeColor}
        theme={theme}
      />

      {/* Typography Column */}
      <div className="flex flex-col justify-center leading-tight">
        {/* ALMACÉN */}
        <div className="flex items-center space-x-1">
          <span className={`text-[10px] sm:text-[11px] font-extrabold tracking-[0.25em] uppercase ${subtextColor}`}>
            ALMACÉN
          </span>
        </div>

        {/* LOS GIRASOLES */}
        <span
          className={`font-serif font-black tracking-tight leading-none text-lg sm:text-xl md:text-2xl ${primaryTextColor}`}
          style={{ fontFamily: "'Playfair Display', 'Georgia', serif" }}
        >
          LOS GIRASOLES
        </span>

        {/* MODA AMERICANA ACCESIBLE */}
        <span className={`text-[9px] sm:text-[10px] font-bold tracking-wider uppercase mt-0.5 ${tagColor}`}>
          MODA AMERICANA ACCESIBLE
        </span>
      </div>
    </div>
  );
};




