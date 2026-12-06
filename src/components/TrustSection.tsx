import React from 'react';
import { Truck, ShieldCheck, Headphones, Gift } from 'lucide-react';
import { BrandConfig } from '../types/fragrance.ts';
import { Translations } from '../i18n/translations.ts';

interface TrustSectionProps {
  brandConfig: BrandConfig;
  t: Translations;
}

export const TrustSection: React.FC<TrustSectionProps> = ({ brandConfig, t }) => {
  const trustItems = [
    {
      icon: Truck,
      title: t.trust.deliveryTitle,
      description: t.trust.deliveryDesc,
      tag: t.trust.deliveryTag,
    },
    {
      icon: ShieldCheck,
      title: t.trust.authTitle,
      description: t.trust.authDesc,
      tag: t.trust.authTag,
    },
    {
      icon: Headphones,
      title: t.trust.conciergeTitle,
      description: t.trust.conciergeDesc,
      tag: t.trust.conciergeTag,
    },
    {
      icon: Gift,
      title: t.trust.packagingTitle,
      description: t.trust.packagingDesc,
      tag: t.trust.packagingTag,
    },
  ];

  return (
    <section id="trust" className="py-20 md:py-24 px-4 sm:px-6 md:px-12 bg-[#090a0d] border-t border-stone-800/80 scroll-mt-20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs uppercase tracking-[0.3em] text-amber-400 font-sans block mb-2">
            {t.trust.kicker}
          </span>
          <h2 className="font-serif text-3xl md:text-4xl font-light text-stone-100">
            {t.trust.title}
          </h2>
          <p className="text-xs md:text-sm text-stone-400 mt-2 font-light">
            {t.trust.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {trustItems.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="p-6 bg-stone-900/30 border border-stone-800/80 rounded-sm flex flex-col justify-between"
              >
                <div>
                  <div className="w-9 h-9 rounded-sm bg-stone-800/50 border border-stone-700/60 flex items-center justify-center text-amber-400 mb-4">
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-[10px] font-mono tracking-widest uppercase text-stone-500 block mb-1">
                    {item.tag}
                  </span>
                  <h3 className="font-serif text-lg text-stone-200 mb-2">{item.title}</h3>
                  <p className="text-xs text-stone-400 font-light leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Note on Malaysian market & Puncak Alam HQ */}
        <div className="mt-10 p-4 border border-stone-800/70 bg-stone-950/40 rounded text-center text-xs text-stone-400 font-sans">
          {t.trust.footerNote}
        </div>
      </div>
    </section>
  );
};
