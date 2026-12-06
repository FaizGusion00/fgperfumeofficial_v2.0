import React, { useState } from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';
import { FragranceProduct } from '../types/fragrance.ts';
import { matchFragranceSlug } from '../utils/fragranceMatcher.ts';
import { BottleSilhouette } from './BottleSilhouette.tsx';
import { Translations, Language } from '../i18n/translations.ts';

interface FragranceGuideProps {
  products: FragranceProduct[];
  t: Translations;
  lang: Language;
  onSelectProduct: (product: FragranceProduct) => void;
}

export const FragranceGuide: React.FC<FragranceGuideProps> = ({
  products,
  t,
  lang,
  onSelectProduct,
}) => {
  const [personality, setPersonality] = useState<string>('fresh-magnetic');
  const [occasion, setOccasion] = useState<string>('daytime-fresh');

  const matchedSlug = matchFragranceSlug({ personality, occasion });
  const matchedProduct = products.find((p) => p.slug === matchedSlug) || products[0];

  const personalityOptions = [
    {
      id: 'fresh-magnetic',
      title: t.guide.persona1Title,
      desc: t.guide.persona1Desc,
    },
    {
      id: 'soft-alluring',
      title: t.guide.persona2Title,
      desc: t.guide.persona2Desc,
    },
    {
      id: 'bold-commanding',
      title: t.guide.persona3Title,
      desc: t.guide.persona3Desc,
    },
    {
      id: 'intimate-grace',
      title: t.guide.persona4Title,
      desc: t.guide.persona4Desc,
    },
  ];

  const occasionOptions = [
    {
      id: 'daytime-fresh',
      title: t.guide.occasion1Title,
      desc: t.guide.occasion1Desc,
    },
    {
      id: 'intimate-sensual',
      title: t.guide.occasion2Title,
      desc: t.guide.occasion2Desc,
    },
    {
      id: 'evening-gala',
      title: t.guide.occasion3Title,
      desc: t.guide.occasion3Desc,
    },
    {
      id: 'weekend-leisure',
      title: t.guide.occasion4Title,
      desc: t.guide.occasion4Desc,
    },
  ];

  return (
    <section id="guide" className="py-20 md:py-24 px-4 sm:px-6 md:px-12 bg-[#0b0c0f] border-t border-stone-800/80 scroll-mt-20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs uppercase tracking-[0.3em] text-amber-400 font-sans block mb-2">
            {t.guide.kicker}
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-light text-stone-100 tracking-tight">
            {t.guide.title}
          </h2>
          <p className="text-stone-400 text-sm mt-3 font-light leading-relaxed">
            {t.guide.description}
          </p>
        </div>

        {/* 2-Step Selector & Matched Result Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Column: Interactive Questionnaire Options */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            {/* Step 1: Persona */}
            <div className="p-5 md:p-6 bg-stone-900/40 border border-stone-800 rounded-sm">
              <span className="text-xs font-mono uppercase tracking-widest text-amber-400 block mb-3">
                {t.guide.step1Title}
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {personalityOptions.map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => setPersonality(opt.id)}
                    className={`p-3.5 text-left border rounded-sm transition-all cursor-pointer ${
                      personality === opt.id
                        ? 'border-amber-400 bg-amber-400/10 text-stone-100'
                        : 'border-stone-800/80 bg-stone-950/40 text-stone-400 hover:border-stone-700 hover:text-stone-300'
                    }`}
                  >
                    <span className="font-serif text-sm font-medium block text-stone-200">
                      {opt.title}
                    </span>
                    <span className="text-[11px] text-stone-400 mt-1 block leading-snug">
                      {opt.desc}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Occasion */}
            <div className="p-5 md:p-6 bg-stone-900/40 border border-stone-800 rounded-sm">
              <span className="text-xs font-mono uppercase tracking-widest text-amber-400 block mb-3">
                {t.guide.step2Title}
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {occasionOptions.map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => setOccasion(opt.id)}
                    className={`p-3.5 text-left border rounded-sm transition-all cursor-pointer ${
                      occasion === opt.id
                        ? 'border-amber-400 bg-amber-400/10 text-stone-100'
                        : 'border-stone-800/80 bg-stone-950/40 text-stone-400 hover:border-stone-700 hover:text-stone-300'
                    }`}
                  >
                    <span className="font-serif text-sm font-medium block text-stone-200">
                      {opt.title}
                    </span>
                    <span className="text-[11px] text-stone-400 mt-1 block leading-snug">
                      {opt.desc}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Matched Scent Recommendation Card */}
          <div className="lg:col-span-5 flex flex-col justify-between p-6 sm:p-8 bg-gradient-to-b from-stone-900/60 via-stone-950 to-[#0e0c0a] border border-amber-900/40 rounded-sm shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-40 h-40 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

            <div>
              <div className="flex items-center justify-between pb-4 border-b border-stone-800/80">
                <span className="text-xs font-mono tracking-widest uppercase text-amber-400 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  {t.guide.matchKicker}
                </span>
                <span className="text-xs text-stone-400 uppercase tracking-widest font-mono">
                  {matchedProduct.category} · 30ml
                </span>
              </div>

              {/* Matched Product Bottle Showcase */}
              <div className="py-6 flex items-center justify-center">
                <BottleSilhouette fragrance={matchedProduct} size="md" />
              </div>

              <div className="text-center">
                <h3 className="font-serif text-3xl font-light text-stone-100">
                  {matchedProduct.name}
                </h3>
                <span className="text-xs font-serif italic text-amber-200/90 block mt-0.5">
                  {matchedProduct.olfactiveFamily}
                </span>
                <p className="text-xs text-stone-400 mt-3 leading-relaxed font-light">
                  {matchedProduct.description}
                </p>
                <div className="mt-3 inline-flex items-center gap-2 px-3 py-1 bg-amber-500/10 border border-amber-500/30 rounded text-xs font-mono text-amber-300">
                  <span>
                    {lang === 'en' ? 'Launch Promo:' : 'Promosi:'} RM {matchedProduct.defaultPriceMYR.toFixed(2)}
                  </span>
                  <span className="text-stone-500 line-through">RM 89.90</span>
                </div>
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-stone-800/80">
              <button
                onClick={() => onSelectProduct(matchedProduct)}
                className="w-full py-3.5 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-stone-950 font-medium text-xs tracking-[0.2em] uppercase rounded-sm transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-amber-950/40"
              >
                <span>{t.guide.discoverMatch(matchedProduct.name)}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
