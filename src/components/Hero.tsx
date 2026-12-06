import React from 'react';
import { ChevronDown, ArrowRight, Sparkles, Gift } from 'lucide-react';
import { FragranceProduct } from '../types/fragrance.ts';
import { Translations } from '../i18n/translations.ts';
import { BottleSilhouette } from './BottleSilhouette.tsx';

interface HeroProps {
  signatureProducts: FragranceProduct[];
  t: Translations;
  onExploreCollection: () => void;
  onExploreStory: () => void;
  onSelectProduct: (product: FragranceProduct) => void;
}

export const Hero: React.FC<HeroProps> = ({
  signatureProducts,
  t,
  onExploreCollection,
  onExploreStory,
  onSelectProduct,
}) => {
  const iceNova = signatureProducts.find((p) => p.slug === 'ice-nova');
  const royalMusc = signatureProducts.find((p) => p.slug === 'royal-musc');

  return (
    <section
      id="home"
      className="relative min-h-[92vh] md:min-h-screen flex flex-col justify-between pt-24 md:pt-28 pb-12 px-4 sm:px-6 md:px-12 bg-gradient-to-b from-[#0e0f13] via-[#090a0d] to-[#07080a] overflow-hidden"
    >
      {/* Ambient Lighting Gradients */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-amber-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 w-[30rem] h-[30rem] bg-rose-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(7,8,10,0.85)_100%)] pointer-events-none" />

      {/* Main Hero Container */}
      <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center my-auto">
        {/* Left Column: Editorial Headline & Copy */}
        <div className="lg:col-span-7 flex flex-col items-start text-left">
          {/* Subtle Category Kicker */}
          <div className="flex items-center gap-2.5 text-[11px] tracking-[0.28em] uppercase text-amber-300/90 font-sans mb-4">
            <span className="w-5 h-px bg-amber-400/60" />
            <span>{t.hero.kicker}</span>
          </div>

          {/* Main Editorial Headline */}
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-light text-[#f8f6f0] tracking-tight leading-[1.08] mb-5 text-balance">
            {t.hero.headlinePart1} <br className="hidden sm:inline" />
            <span className="italic font-normal text-amber-100">{t.hero.headlinePart2}</span>
          </h1>

          {/* Supporting Copy */}
          <p className="text-stone-300/90 text-sm sm:text-base md:text-lg max-w-xl font-light leading-relaxed mb-6">
            {t.hero.description}
          </p>

          {/* Special Promotion Highlight Pill */}
          <div className="mb-8 p-3.5 bg-gradient-to-r from-amber-500/15 via-stone-900/40 to-transparent border border-amber-500/30 rounded-sm flex items-center gap-3 text-xs text-amber-200">
            <Gift className="w-4 h-4 text-amber-400 shrink-0" />
            <span>{t.hero.promoTag}</span>
          </div>

          {/* Dual CTAs */}
          <div className="flex flex-wrap items-center gap-4 sm:gap-5 w-full sm:w-auto">
            <button
              onClick={onExploreCollection}
              className="w-full sm:w-auto px-7 py-3.5 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-stone-950 font-medium text-xs tracking-[0.2em] uppercase rounded-sm transition-all duration-300 shadow-lg shadow-amber-950/40 hover:shadow-amber-500/20 flex items-center justify-center gap-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
            >
              <span>{t.hero.discoverCTA}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <button
              onClick={onExploreStory}
              className="w-full sm:w-auto px-7 py-3.5 border border-stone-700/80 hover:border-stone-500 bg-stone-900/40 hover:bg-stone-800/60 text-stone-300 hover:text-white font-medium text-xs tracking-[0.2em] uppercase rounded-sm transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-400 text-center"
            >
              {t.hero.storyCTA}
            </button>
          </div>

          {/* Brand Principle Proof Kicker */}
          <div className="mt-9 pt-5 border-t border-stone-800/80 flex flex-wrap items-center gap-4 sm:gap-6 text-xs text-stone-400 font-sans">
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400/80" />
              <span>{t.hero.proofDual}</span>
            </div>
            <span className="text-stone-700">·</span>
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400/80" />
              <span>{t.hero.proofVolume}</span>
            </div>
            <span className="text-stone-700">·</span>
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400/80" />
              <span>{t.hero.proofPackaging}</span>
            </div>
          </div>
        </div>

        {/* Right Column: Hero Visual Duo Spotlight */}
        <div className="lg:col-span-5 relative flex items-center justify-center">
          <div className="relative w-full max-w-md p-5 sm:p-6 bg-stone-900/40 border border-stone-800/80 rounded-sm backdrop-blur-sm shadow-2xl">
            {/* Spotlight Banner Header */}
            <div className="flex items-center justify-between pb-3.5 border-b border-stone-800/70 text-xs text-stone-400 tracking-wider uppercase font-sans">
              <span className="flex items-center gap-1.5 text-amber-200">
                <Sparkles className="w-3 h-3 text-amber-400" /> {t.hero.cardBadge}
              </span>
              <span className="font-mono text-[10px]">Puncak Alam</span>
            </div>

            {/* Split Bottle Teaser with official photography */}
            <div className="grid grid-cols-2 gap-3.5 pt-5 pb-2">
              {/* Ice Nova Card */}
              {iceNova && (
                <div
                  onClick={() => onSelectProduct(iceNova)}
                  className="group cursor-pointer flex flex-col items-center text-center p-3 rounded bg-slate-950/70 border border-slate-800/80 hover:border-amber-500/60 transition-all duration-300"
                >
                  <div className="w-full h-40 sm:h-44 mb-2 flex items-center justify-center overflow-hidden">
                    <BottleSilhouette fragrance={iceNova} size="sm" />
                  </div>
                  <span className="text-[10px] tracking-widest uppercase text-slate-400 font-mono">
                    Masculine · 30ml
                  </span>
                  <span className="font-serif text-base font-medium text-stone-200 group-hover:text-amber-200 transition-colors">
                    Ice Nova
                  </span>
                  <div className="flex items-center gap-1.5 mt-1">
                    <span className="text-xs font-mono font-bold text-amber-300">
                      RM {iceNova.defaultPriceMYR.toFixed(2)}
                    </span>
                    <span className="text-[10px] font-mono text-stone-500 line-through">
                      RM {(iceNova.originalPriceMYR ?? 89.9).toFixed(2)}
                    </span>
                  </div>
                </div>
              )}

              {/* Royal Musc Card */}
              {royalMusc && (
                <div
                  onClick={() => onSelectProduct(royalMusc)}
                  className="group cursor-pointer flex flex-col items-center text-center p-3 rounded bg-[#1c1412]/70 border border-rose-900/40 hover:border-amber-500/60 transition-all duration-300"
                >
                  <div className="w-full h-40 sm:h-44 mb-2 flex items-center justify-center overflow-hidden">
                    <BottleSilhouette fragrance={royalMusc} size="sm" />
                  </div>
                  <span className="text-[10px] tracking-widest uppercase text-rose-300/80 font-mono">
                    Feminine · 30ml
                  </span>
                  <span className="font-serif text-base font-medium text-stone-200 group-hover:text-amber-200 transition-colors">
                    Royal Musc
                  </span>
                  <div className="flex items-center gap-1.5 mt-1">
                    <span className="text-xs font-mono font-bold text-amber-300">
                      RM {royalMusc.defaultPriceMYR.toFixed(2)}
                    </span>
                    <span className="text-[10px] font-mono text-stone-500 line-through">
                      RM {(royalMusc.originalPriceMYR ?? 89.9).toFixed(2)}
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Tap to inspect note */}
            <div className="pt-3 text-center border-t border-stone-800/70 text-[11px] text-stone-400">
              {t.hero.inspectNote}
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <div className="relative z-10 flex flex-col items-center justify-center pt-6 text-stone-500 hover:text-stone-300 transition-colors">
        <button
          onClick={onExploreCollection}
          className="flex flex-col items-center gap-1 text-[10px] tracking-[0.25em] uppercase font-sans cursor-pointer focus-visible:outline-none"
          aria-label={t.hero.scrollDown}
        >
          <span>{t.hero.scrollDown}</span>
          <ChevronDown className="w-3.5 h-3.5 animate-bounce duration-1000" />
        </button>
      </div>
    </section>
  );
};
