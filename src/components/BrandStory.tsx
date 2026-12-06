import React from 'react';
import { Sparkles, Compass, Shield, Feather } from 'lucide-react';
import { BrandConfig } from '../types/fragrance.ts';
import { Translations } from '../i18n/translations.ts';
import { useScrollReveal } from '../hooks/useScrollReveal.ts';

interface BrandStoryProps {
  brandConfig: BrandConfig;
  t: Translations;
  onExploreCollection: () => void;
}

export const BrandStory: React.FC<BrandStoryProps> = ({ brandConfig, t, onExploreCollection }) => {
  const { ref, isVisible } = useScrollReveal<HTMLElement>({
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px',
  });

  const pillars = [
    {
      icon: Feather,
      title: t.story.pillar1Title,
      text: t.story.pillar1Text,
      delay: 'delay-100',
    },
    {
      icon: Compass,
      title: t.story.pillar2Title,
      text: t.story.pillar2Text,
      delay: 'delay-200',
    },
    {
      icon: Shield,
      title: t.story.pillar3Title,
      text: t.story.pillar3Text,
      delay: 'delay-300',
    },
    {
      icon: Sparkles,
      title: t.story.pillar4Title,
      text: t.story.pillar4Text,
      delay: 'delay-400',
    },
  ];

  return (
    <section
      id="story"
      ref={ref}
      className="py-20 md:py-24 px-4 sm:px-6 md:px-12 bg-[#090a0d] border-t border-stone-800/80 scroll-mt-20 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        {/* Editorial Split Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Left Column: Story Editorial Narrative */}
          <div
            className={`lg:col-span-6 flex flex-col items-start transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <span className="text-xs uppercase tracking-[0.3em] text-amber-400 font-sans block mb-3">
              {t.story.kicker}
            </span>
            <h2 className="font-serif text-3xl md:text-5xl font-light text-stone-100 tracking-tight leading-tight mb-5">
              {t.story.title}
            </h2>
            <p className="text-stone-300 text-sm md:text-base font-light leading-relaxed mb-4">
              {t.story.p1}
            </p>
            <p className="text-stone-400 text-sm font-light leading-relaxed mb-8">
              {t.story.p2}
            </p>

            <button
              onClick={onExploreCollection}
              className="px-6 py-3 bg-stone-900 border border-stone-700 hover:border-amber-400 text-stone-200 hover:text-white text-xs uppercase tracking-[0.2em] rounded-sm transition-all cursor-pointer shadow-lg hover:shadow-amber-500/10"
            >
              {t.story.cta}
            </button>
          </div>

          {/* Right Column: Architectural Editorial Card */}
          <div
            className={`lg:col-span-6 relative transition-all duration-1000 delay-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <div className="relative p-8 md:p-12 bg-gradient-to-br from-stone-900/60 via-stone-950/80 to-[#120f0c] border border-amber-900/30 rounded-sm shadow-2xl">
              <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full blur-2xl pointer-events-none" />

              <span className="text-xs font-mono uppercase tracking-widest text-amber-400/90 block mb-3">
                {t.story.manifestoKicker}
              </span>

              <blockquote className="font-serif text-xl md:text-2xl text-stone-200 font-light italic leading-snug mb-6">
                {t.story.quote}
              </blockquote>

              <div className="pt-6 border-t border-stone-800 flex items-center justify-between text-xs text-stone-400 font-sans">
                <div>
                  <span className="text-stone-200 font-medium block">FGPerfume Malaysia</span>
                  <span className="text-stone-500 text-[11px]">{t.story.location}</span>
                </div>
                <div className="w-12 h-px bg-amber-400/50" />
              </div>
            </div>
          </div>
        </div>

        {/* 4 Brand Pillars Strip with Staggered Transitions */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-16 pt-12 border-t border-stone-800/80">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className={`p-6 bg-stone-900/20 border border-stone-800/60 rounded-sm flex flex-col justify-between transition-all duration-1000 ${
                  pillar.delay
                } ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
              >
                <div>
                  <Icon className="w-5 h-5 text-amber-400 mb-4" />
                  <h3 className="font-serif text-lg text-stone-100 mb-2">{pillar.title}</h3>
                  <p className="text-xs text-stone-400 font-light leading-relaxed">
                    {pillar.text}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
