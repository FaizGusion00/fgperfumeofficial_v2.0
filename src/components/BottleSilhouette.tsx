import React from 'react';
import { FragranceProduct } from '../types/fragrance.ts';

interface BottleSilhouetteProps {
  fragrance: FragranceProduct;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const BottleSilhouette: React.FC<BottleSilhouetteProps> = ({
  fragrance,
  className = '',
  size = 'md',
}) => {
  // Height configurations
  const heightClass =
    size === 'sm' ? 'h-52' : size === 'lg' ? 'h-96 md:h-[460px]' : 'h-72 md:h-80';

  if (fragrance.customImageUrl) {
    return (
      <div
        className={`relative w-full ${heightClass} flex items-center justify-center overflow-hidden rounded-sm group ${className}`}
      >
        {/* Soft background glow based on fragrance tone */}
        <div
          className="absolute w-56 h-56 rounded-full blur-3xl opacity-20 pointer-events-none transition-all duration-700"
          style={{ backgroundColor: fragrance.atmosphereTone.accent }}
        />

        <img
          src={fragrance.customImageUrl}
          alt={`${fragrance.name} 30ml Luxury Bottle & Presentation Box`}
          referrerPolicy="no-referrer"
          className="w-full h-full object-contain transition-transform duration-700 ease-out group-hover:scale-105 drop-shadow-2xl z-10"
        />
      </div>
    );
  }

  const { silhouetteType, bottleColor, labelColor, accentLight } = fragrance.imagePlaceholder;

  return (
    <div
      className={`relative w-full ${heightClass} flex items-center justify-center select-none overflow-hidden ${className}`}
    >
      {/* Ambient background glow */}
      <div
        className="absolute w-44 h-44 rounded-full blur-3xl opacity-25 pointer-events-none transition-all duration-700"
        style={{ backgroundColor: accentLight }}
      />

      {/* Luxury Bottle Illustration (SVG Flacon) */}
      <div className="relative z-10 flex flex-col items-center max-h-full transition-transform duration-500 ease-out group-hover:scale-[1.03]">
        {/* Cap (Brushed metallic finish) */}
        <div
          className={`w-12 h-10 border border-white/20 shadow-lg relative rounded-t-sm flex items-center justify-center overflow-hidden`}
          style={{
            background:
              silhouetteType === 'feminine-curved'
                ? 'linear-gradient(135deg, #e5c07b 0%, #927238 50%, #d4af37 100%)'
                : 'linear-gradient(135deg, #475569 0%, #1e293b 50%, #334155 100%)',
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
          <div className="w-1.5 h-1.5 rounded-full border border-black/40" />
        </div>

        {/* Atomizer Neck */}
        <div className="w-8 h-2.5 bg-gradient-to-r from-amber-200/40 via-amber-100/70 to-amber-200/40 border-x border-amber-300/30" />

        {/* Flacon Body */}
        <div
          className={`relative w-36 md:w-44 ${
            size === 'lg' ? 'h-64 md:h-72' : 'h-48 md:h-52'
          } border border-white/15 backdrop-blur-md shadow-2xl overflow-hidden flex flex-col items-center justify-between p-4 ${
            silhouetteType === 'feminine-curved'
              ? 'rounded-3xl'
              : 'rounded-sm'
          }`}
          style={{
            backgroundColor: bottleColor,
            boxShadow: `0 20px 40px -15px ${accentLight}33, inset 0 0 30px rgba(0,0,0,0.6)`,
          }}
        >
          <div className="absolute top-0 left-0 w-1/3 h-full bg-gradient-to-r from-white/15 to-transparent pointer-events-none" />
          <div className="absolute top-0 right-0 w-1/4 h-full bg-gradient-to-l from-white/10 to-transparent pointer-events-none" />

          {/* Central Luxury Label */}
          <div
            className="relative z-20 w-28 md:w-32 py-3 px-2 border border-white/20 bg-black/60 backdrop-blur-md text-center shadow-md rounded-[2px]"
            style={{ borderColor: labelColor + '55' }}
          >
            <span className="block text-[8px] tracking-[0.25em] text-stone-400 uppercase font-sans mb-0.5">
              FGPerfume
            </span>
            <span
              className="block font-serif text-sm md:text-base font-semibold tracking-wider"
              style={{ color: labelColor }}
            >
              {fragrance.name}
            </span>
            <div className="w-6 h-px mx-auto my-1 bg-stone-500/40" />
            <span className="block text-[7px] tracking-[0.2em] text-stone-300 uppercase font-sans">
              EXTRAIT DE PARFUM
            </span>
          </div>

          {/* Base */}
          <div className="w-full h-4 border-t border-white/10 bg-white/5 rounded-b-sm flex items-center justify-center">
            <span className="text-[7px] tracking-widest text-stone-500 font-mono">
              30ml · 1.0 FL. OZ.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
