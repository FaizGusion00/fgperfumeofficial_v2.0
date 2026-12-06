import React from 'react';
import { ArrowUpRight, MessageCircle, Sparkles } from 'lucide-react';
import { FragranceProduct, BrandConfig } from '../types/fragrance.ts';
import { BottleSilhouette } from './BottleSilhouette.tsx';
import { formatPriceMYR, formatSavingsMYR } from '../utils/formatters.ts';
import { buildProductInquiryWhatsAppUrl } from '../utils/whatsapp.ts';
import { Translations, Language } from '../i18n/translations.ts';

interface FragranceCardProps {
  product: FragranceProduct;
  brandConfig: BrandConfig;
  t: Translations;
  lang: Language;
  onSelect: (product: FragranceProduct) => void;
  index: number;
}

export const FragranceCard: React.FC<FragranceCardProps> = ({
  product,
  brandConfig,
  t,
  lang,
  onSelect,
  index,
}) => {
  const promoPriceDisplay = formatPriceMYR(product.defaultPriceMYR);
  const originalPriceDisplay = product.originalPriceMYR
    ? formatPriceMYR(product.originalPriceMYR)
    : null;

  const handleWhatsAppQuickInquiry = (e: React.MouseEvent) => {
    e.stopPropagation();
    const url = buildProductInquiryWhatsAppUrl(brandConfig.whatsappNumber, {
      productName: product.name,
      category: product.category,
      size: '30ml',
      priceText: `${promoPriceDisplay} (${lang === 'en' ? 'Promotional offer valid until 31 Jan 2027' : 'Promosi sah sehingga 31 Jan 2027'})`,
      deliveryLocation: 'Puncak Alam / Malaysia',
    });
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <article
      onClick={() => onSelect(product)}
      className="group relative flex flex-col justify-between bg-stone-900/40 hover:bg-stone-900/80 border border-stone-800/80 hover:border-amber-500/40 rounded-sm transition-all duration-300 overflow-hidden cursor-pointer shadow-xl hover:shadow-2xl hover:-translate-y-1"
    >
      {/* Atmosphere Glow Overlay */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
        style={{
          background: `radial-gradient(circle at 50% 20%, ${product.atmosphereTone.accent}20 0%, transparent 70%)`,
        }}
      />

      {/* Top Metadata Header with Promo Ribbon */}
      <div className="p-5 md:p-6 pb-2 flex items-center justify-between text-xs tracking-widest uppercase font-sans z-10">
        <div className="flex items-center gap-2 text-stone-400">
          <span className="text-stone-200 font-medium">{product.category}</span>
          <span aria-hidden="true" className="text-stone-700">·</span>
          <span className="text-amber-400/90 font-mono text-[11px]">30ml Extrait</span>
        </div>
        <span className="text-[10px] text-stone-500 font-mono">0{index + 1}</span>
      </div>

      {/* Product Image & Bottle Showcase Area */}
      <div className="relative w-full py-4 px-6 flex items-center justify-center overflow-hidden">
        <BottleSilhouette fragrance={product} size="md" />
      </div>

      {/* Content & Purchasing Details */}
      <div className="p-5 md:p-6 pt-4 flex flex-col gap-3 z-10 border-t border-stone-800/80 bg-stone-950/60">
        {/* Promotion Kicker */}
        <div className="flex items-center gap-1.5 text-[10px] tracking-wider uppercase font-mono text-amber-300/90 bg-amber-500/10 border border-amber-500/20 px-2.5 py-1 rounded-sm w-fit">
          <Sparkles className="w-3 h-3 text-amber-400 shrink-0" />
          <span>
            {lang === 'en'
              ? `Limited Launch: ${promoPriceDisplay} (Until 31 Jan 2027)`
              : `Promosi Terhad: ${promoPriceDisplay} (Hingga 31 Jan 2027)`}
          </span>
        </div>

        <div className="flex flex-col">
          <h2 className="font-serif text-2xl md:text-3xl font-light text-stone-100 group-hover:text-amber-200 transition-colors flex items-center justify-between">
            <span>{product.name}</span>
            <ArrowUpRight className="w-4 h-4 text-stone-500 group-hover:text-amber-300 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </h2>
          <span className="text-xs text-stone-400 italic font-serif mt-0.5">
            {product.olfactiveFamily}
          </span>
        </div>

        <p className="text-stone-400 text-xs line-clamp-2 leading-relaxed">
          {product.description}
        </p>

        {/* Pricing Baseline */}
        <div className="pt-3 border-t border-stone-800/80 flex items-center justify-between gap-3">
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="text-lg font-mono font-bold text-amber-300 tracking-tight">
                {promoPriceDisplay}
              </span>
              {originalPriceDisplay && (
                <span className="text-xs font-mono text-stone-500 line-through">
                  {originalPriceDisplay}
                </span>
              )}
            </div>
            {product.originalPriceMYR && (
              <span className="text-[10px] font-sans text-emerald-400 font-medium">
                {formatSavingsMYR(product.originalPriceMYR, product.defaultPriceMYR)}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleWhatsAppQuickInquiry}
              className="p-2.5 border border-emerald-900/60 bg-emerald-950/50 hover:bg-emerald-900/70 text-emerald-300 rounded-sm transition-colors cursor-pointer"
              title={t.collection.orderWhatsApp}
              aria-label={`${t.collection.orderWhatsApp} - ${product.name}`}
            >
              <MessageCircle className="w-4 h-4" />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                onSelect(product);
              }}
              className="px-4 py-2 bg-stone-100 hover:bg-white text-stone-950 text-xs tracking-wider uppercase font-medium rounded-sm transition-colors whitespace-nowrap cursor-pointer"
            >
              {t.collection.discoverBtn}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};
