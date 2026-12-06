import React, { useState } from 'react';
import { Sparkles, Calendar, Gift } from 'lucide-react';
import { FragranceProduct, BrandConfig } from '../types/fragrance.ts';
import { FragranceCard } from './FragranceCard.tsx';
import { Translations, Language } from '../i18n/translations.ts';
import { useScrollReveal } from '../hooks/useScrollReveal.ts';

interface CollectionSectionProps {
  products: FragranceProduct[];
  brandConfig: BrandConfig;
  t: Translations;
  lang: Language;
  onSelectProduct: (product: FragranceProduct) => void;
}

export const CollectionSection: React.FC<CollectionSectionProps> = ({
  products,
  brandConfig,
  t,
  lang,
  onSelectProduct,
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const { ref, isVisible } = useScrollReveal<HTMLElement>({
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px',
  });

  const filteredProducts =
    activeCategory === 'all'
      ? products
      : products.filter(
          (p) => p.category.toLowerCase() === activeCategory.toLowerCase()
        );

  const categories = [
    { id: 'all', label: t.collection.filterAll },
    { id: 'masculine', label: t.collection.filterMasculine },
    { id: 'feminine', label: t.collection.filterFeminine },
  ];

  return (
    <section
      id="collection"
      ref={ref}
      className="py-20 md:py-24 px-4 sm:px-6 md:px-12 max-w-7xl mx-auto scroll-mt-20 overflow-hidden"
    >
      {/* Section Header with Staggered Fade-In */}
      <div
        className={`flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-stone-800 transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
      >
        <div>
          <div className="flex items-center gap-2 text-xs tracking-[0.3em] uppercase text-amber-400 font-sans mb-2">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>{t.collection.kicker}</span>
          </div>
          <h2 className="font-serif text-3xl md:text-5xl font-light text-stone-100 tracking-tight">
            {t.collection.title}
          </h2>
          <p className="text-stone-400 text-sm max-w-xl mt-3 font-light leading-relaxed">
            {t.collection.description}
          </p>
        </div>

        {/* Category Filter Controls */}
        <div
          role="tablist"
          aria-label="Fragrance Category Filter"
          className="flex items-center gap-1 p-1 bg-stone-900/80 border border-stone-800 rounded-sm self-start md:self-auto overflow-x-auto max-w-full"
        >
          {categories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-3.5 py-1.5 text-xs uppercase tracking-wider font-medium rounded-sm transition-all whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-amber-400 ${
                  isActive
                    ? 'bg-stone-800 text-amber-300 shadow-sm border border-stone-700/60'
                    : 'text-stone-400 hover:text-stone-200 hover:bg-stone-800/40'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Promotional Notice Banner with Fade-In */}
      <div
        className={`my-8 p-4 md:p-5 bg-gradient-to-r from-amber-950/40 via-stone-900/60 to-amber-950/40 border border-amber-500/30 rounded-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 transition-all duration-1000 delay-150 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
      >
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-amber-500/10 border border-amber-500/30 rounded text-amber-400 shrink-0">
            <Gift className="w-5 h-5" />
          </div>
          <div>
            <span className="font-serif text-base text-amber-200 font-medium block">
              {t.collection.bannerTitle}
            </span>
            <span className="text-xs text-stone-300 font-sans">
              {t.collection.bannerSub}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono text-amber-300/90 bg-black/50 px-3 py-1.5 rounded border border-amber-900/50 whitespace-nowrap">
          <Calendar className="w-3.5 h-3.5 text-amber-400" />
          <span>{t.collection.bannerExpiry}</span>
        </div>
      </div>

      {/* Fragrance Cards Grid with Staggered Reveals */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 pt-4">
        {filteredProducts.map((product, idx) => (
          <div
            key={product.id}
            className={`transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              idx === 0 ? 'delay-300' : 'delay-500'
            } ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
          >
            <FragranceCard
              product={product}
              brandConfig={brandConfig}
              t={t}
              lang={lang}
              onSelect={onSelectProduct}
              index={idx}
            />
          </div>
        ))}
      </div>

      {/* Trust & Guarantee footnote */}
      <div
        className={`mt-14 p-5 md:p-6 bg-stone-900/30 border border-stone-800/60 rounded-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-stone-400 transition-all duration-1000 delay-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
        }`}
      >
        <div>
          <span className="font-medium text-stone-300">{t.collection.authenticNote}</span>
        </div>
        <div className="text-stone-500 font-mono text-[11px] whitespace-nowrap">
          {t.collection.flaconSpecs}
        </div>
      </div>
    </section>
  );
};
