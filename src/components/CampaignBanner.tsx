import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Translations } from '../i18n/translations.ts';

interface CampaignBannerProps {
  t: Translations;
  onDiscover: () => void;
}

export const CampaignBanner: React.FC<CampaignBannerProps> = ({ t, onDiscover }) => {
  return (
    <section className="relative py-24 md:py-28 px-4 sm:px-6 md:px-12 bg-gradient-to-r from-[#0d0906] via-[#140e0a] to-[#0a0705] border-y border-amber-900/30 overflow-hidden">
      {/* Ambient warm amber glow layers */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-amber-600/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-amber-700/15 rounded-full blur-[140px] pointer-events-none" />

      {/* Decorative Gold Grain Hairline Frame */}
      <div className="relative max-w-5xl mx-auto border border-amber-500/20 p-8 sm:p-14 md:p-20 bg-black/40 backdrop-blur-md rounded-sm text-center shadow-2xl">
        <span className="text-[10px] md:text-xs font-mono tracking-[0.35em] uppercase text-amber-400 block mb-4">
          {t.campaign.kicker}
        </span>

        <h2 className="font-serif text-3xl sm:text-4xl md:text-6xl font-light text-[#fcfaf5] tracking-tight leading-[1.15] mb-5 max-w-3xl mx-auto">
          {t.campaign.headlinePart1} <br />
          <span className="italic text-amber-200">{t.campaign.headlinePart2}</span>
        </h2>

        <p className="text-stone-300/80 text-sm md:text-base max-w-2xl mx-auto font-light leading-relaxed mb-8">
          {t.campaign.description}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={onDiscover}
            className="px-8 py-3.5 bg-amber-400 hover:bg-amber-300 text-stone-950 font-medium text-xs tracking-[0.2em] uppercase rounded-sm transition-all duration-300 flex items-center gap-2 cursor-pointer shadow-lg shadow-amber-950/40"
          >
            <span>{t.campaign.cta}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
};
