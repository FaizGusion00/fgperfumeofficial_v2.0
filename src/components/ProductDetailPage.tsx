import React, { useState } from 'react';
import {
  ArrowLeft,
  MessageCircle,
  ShoppingBag,
  ShieldCheck,
  Truck,
  Droplets,
  Share2,
  Check,
  Sparkles,
  Calendar,
  Gift,
} from 'lucide-react';
import { FragranceProduct, BrandConfig, ProductVariant } from '../types/fragrance.ts';
import { BottleSilhouette } from './BottleSilhouette.tsx';
import { formatPriceMYR, formatSavingsMYR } from '../utils/formatters.ts';
import { buildDirectOrderWhatsAppUrl } from '../utils/whatsapp.ts';
import { Translations, Language } from '../i18n/translations.ts';

interface ProductDetailPageProps {
  product: FragranceProduct;
  allProducts: FragranceProduct[];
  brandConfig: BrandConfig;
  t: Translations;
  lang: Language;
  onBack: () => void;
  onSelectProduct: (p: FragranceProduct) => void;
  onAddToCart: (product: FragranceProduct, size: string, quantity: number) => void;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({
  product,
  allProducts,
  brandConfig,
  t,
  lang,
  onBack,
  onSelectProduct,
  onAddToCart,
}) => {
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant>(
    product.variants[0] || {
      size: '30ml Extrait de Parfum',
      priceMYR: product.defaultPriceMYR,
      originalPriceMYR: product.originalPriceMYR,
    }
  );
  const [quantity, setQuantity] = useState<number>(1);
  const [copiedLink, setCopiedLink] = useState(false);
  const [addedToast, setAddedToast] = useState(false);

  const promoPriceDisplay = formatPriceMYR(selectedVariant.priceMYR);
  const originalPriceDisplay = selectedVariant.originalPriceMYR
    ? formatPriceMYR(selectedVariant.originalPriceMYR)
    : null;

  const handleWhatsAppOrder = () => {
    const url = buildDirectOrderWhatsAppUrl(brandConfig.whatsappNumber, {
      productName: product.name,
      category: product.category,
      size: selectedVariant.size,
      quantity: quantity,
      unitPriceMYR: selectedVariant.priceMYR,
      originalPriceMYR: selectedVariant.originalPriceMYR,
      lang: lang,
    });
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleAddToCart = () => {
    onAddToCart(product, selectedVariant.size, quantity);
    setAddedToast(true);
    setTimeout(() => setAddedToast(false), 2500);
  };

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    }
  };

  const companionProduct = allProducts.find((p) => p.id !== product.id);

  return (
    <div className="min-h-screen bg-[#0a0b0e] pt-20 md:pt-24 pb-20 px-4 sm:px-6 md:px-12 max-w-7xl mx-auto">
      {/* Breadcrumb & Top Bar */}
      <nav aria-label="Breadcrumb" className="flex items-center justify-between pb-6 border-b border-stone-800/80">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-stone-400 hover:text-white transition-colors cursor-pointer group focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-amber-400"
        >
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
          <span>{t.nav.backToCollection}</span>
        </button>

        <div className="flex items-center gap-4 text-xs text-stone-400 font-sans">
          <button
            onClick={handleShare}
            className="flex items-center gap-1.5 hover:text-stone-200 transition-colors cursor-pointer"
            title={t.nav.share}
          >
            {copiedLink ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Share2 className="w-3.5 h-3.5" />}
            <span>{copiedLink ? t.nav.copied : t.nav.share}</span>
          </button>
        </div>
      </nav>

      {/* Main PDP Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 pt-8">
        {/* Left Column: Official High-Resolution Photography Showcase */}
        <div className="lg:col-span-6 flex flex-col items-center">
          <div
            className="w-full rounded-sm border p-6 md:p-8 flex flex-col items-center justify-center relative overflow-hidden shadow-2xl bg-stone-950/60"
            style={{
              borderColor: product.atmosphereTone.border,
            }}
          >
            {/* Ambient liquid glow */}
            <div
              className="absolute w-72 h-72 rounded-full blur-[100px] opacity-20 pointer-events-none"
              style={{ backgroundColor: product.atmosphereTone.accent }}
            />

            {/* Official Product Photo */}
            <div className="w-full max-w-lg py-2">
              <BottleSilhouette fragrance={product} size="lg" />
            </div>

            {/* Packaging Specification Footer */}
            <div className="w-full mt-6 pt-4 border-t border-stone-800/70 flex flex-wrap items-center justify-between text-[11px] text-stone-400 font-mono gap-2">
              <span>{product.name.toUpperCase()} · 30ML EXTRAIT</span>
              <span>{t.pdp.flaconTitle}</span>
              <span>PUNCAK ALAM ATELIER</span>
            </div>
          </div>
        </div>

        {/* Right Column: Contiguous Purchase Module & Olfactive Details */}
        <div className="lg:col-span-6 flex flex-col justify-between">
          <div className="flex flex-col gap-5">
            {/* Brand Kicker & Fragrance Category */}
            <div className="flex items-center gap-2 text-xs tracking-[0.25em] uppercase text-stone-400 font-sans">
              <span className="text-amber-400 font-medium">{product.category}</span>
              <span aria-hidden="true" className="text-stone-700">·</span>
              <span>Signature Duo</span>
              <span aria-hidden="true" className="text-stone-700">·</span>
              <span className="text-stone-500">Puncak Alam, Malaysia</span>
            </div>

            {/* Title & Olfactive Family */}
            <div>
              <h1 className="font-serif text-4xl md:text-5xl font-light text-stone-100 tracking-tight">
                {product.name}
              </h1>
              <p className="font-serif text-lg text-amber-200/90 italic mt-1">
                {product.tagline}
              </p>
              <div className="mt-2 text-xs font-mono text-stone-400 flex items-center gap-2">
                <Droplets className="w-3.5 h-3.5 text-amber-400/80" />
                <span>Olfactive Family: {product.olfactiveFamily}</span>
              </div>
            </div>

            {/* Promotional Price Highlight Box */}
            <div className="p-4 bg-gradient-to-r from-amber-950/40 via-stone-900/60 to-amber-950/40 border border-amber-500/30 rounded-sm">
              <div className="flex items-center justify-between pb-2 border-b border-stone-800/60 text-xs">
                <span className="flex items-center gap-1.5 text-amber-300 font-mono uppercase tracking-wider">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" /> {t.pdp.promoBoxTitle}
                </span>
                <span className="flex items-center gap-1 text-stone-400 text-[11px] font-mono">
                  <Calendar className="w-3 h-3 text-amber-400" /> {t.pdp.promoBoxExpiry}
                </span>
              </div>

              <div className="pt-3 flex items-baseline justify-between">
                <div>
                  <div className="flex items-baseline gap-3">
                    <span className="text-3xl font-mono font-bold text-amber-300">
                      {promoPriceDisplay}
                    </span>
                    {originalPriceDisplay && (
                      <span className="text-sm font-mono text-stone-500 line-through">
                        {originalPriceDisplay}
                      </span>
                    )}
                  </div>
                  {product.originalPriceMYR && (
                    <span className="text-xs text-emerald-400 font-sans block mt-0.5">
                      {formatSavingsMYR(product.originalPriceMYR, product.defaultPriceMYR)}
                    </span>
                  )}
                </div>
                <div className="text-right text-[11px] text-stone-400">
                  <span>{t.pdp.includesBox}</span>
                  <span className="block text-stone-500 font-mono">30ml · 1.0 FL. OZ.</span>
                </div>
              </div>
            </div>

            {/* Product Narrative */}
            <p className="text-stone-300 text-sm leading-relaxed font-light">
              {product.description}
            </p>

            {/* Volume Display */}
            <div className="flex flex-col gap-2">
              <label className="text-xs uppercase tracking-wider text-stone-300 font-medium">
                {t.pdp.sizeLabel}
              </label>
              <div className="flex items-center gap-3">
                <div className="px-3.5 py-2 border border-amber-400/80 bg-amber-400/10 text-amber-200 text-xs font-mono rounded-sm flex items-center gap-2">
                  <Gift className="w-3.5 h-3.5 text-amber-400" />
                  <span>{t.pdp.sizeValue}</span>
                </div>
              </div>
            </div>

            {/* Quantity Stepper */}
            <div className="flex items-center gap-4">
              <span className="text-xs uppercase tracking-wider text-stone-300 font-medium">
                {t.pdp.quantityLabel}
              </span>
              <div className="flex items-center border border-stone-800 bg-stone-900/60 rounded-sm">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-1.5 text-stone-400 hover:text-white transition-colors cursor-pointer"
                  aria-label="Decrease quantity"
                >
                  -
                </button>
                <span className="px-4 py-1.5 text-xs font-mono text-stone-200 font-medium">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-3 py-1.5 text-stone-400 hover:text-white transition-colors cursor-pointer"
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>
            </div>

            {/* Primary Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                onClick={handleWhatsAppOrder}
                className="flex-1 py-3.5 px-6 bg-emerald-600 hover:bg-emerald-500 text-stone-950 font-medium text-xs tracking-[0.2em] uppercase rounded-sm transition-all duration-300 flex items-center justify-center gap-2.5 shadow-lg shadow-emerald-950/40 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
              >
                <MessageCircle className="w-4 h-4 text-stone-950" />
                <span>{t.pdp.whatsappOrderBtn}</span>
              </button>

              <button
                onClick={handleAddToCart}
                className="py-3.5 px-6 bg-stone-900 hover:bg-stone-800 border border-stone-700 text-stone-200 hover:text-white font-medium text-xs tracking-[0.2em] uppercase rounded-sm transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-400"
              >
                <ShoppingBag className="w-4 h-4 text-amber-300" />
                <span>{addedToast ? t.pdp.addedToBagBtn : t.pdp.addToBagBtn}</span>
              </button>
            </div>

            {/* Malaysian Delivery Assurances */}
            <div className="grid grid-cols-2 gap-3 pt-4 border-t border-stone-800/70 text-xs text-stone-400">
              <div className="flex items-start gap-2">
                <Truck className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>{t.pdp.fastCourier}</span>
              </div>
              <div className="flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>{t.pdp.authenticGuaranteed}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Fragrance Olfactory Notes Architecture */}
      <section className="mt-20 pt-12 border-t border-stone-800">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs uppercase tracking-[0.3em] text-amber-400 block mb-2">
            {t.pdp.pyramidTitle}
          </span>
          <h2 className="font-serif text-3xl font-light text-stone-100">
            {product.name}
          </h2>
          <p className="text-xs text-stone-400 mt-2 font-light">
            {t.pdp.pyramidSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {/* Top Notes */}
          <div className="p-6 bg-stone-900/40 border border-stone-800 rounded-sm text-center">
            <span className="text-[10px] font-mono tracking-widest text-amber-300/80 uppercase block mb-1">
              {t.pdp.topNotesTime}
            </span>
            <h3 className="font-serif text-lg text-stone-200 mb-3">{t.pdp.topNotesTitle}</h3>
            <ul className="text-xs text-stone-400 space-y-1.5">
              {product.notes.top.map((note) => (
                <li key={note}>• {note}</li>
              ))}
            </ul>
          </div>

          {/* Heart Notes */}
          <div className="p-6 bg-stone-900/40 border border-stone-800 rounded-sm text-center">
            <span className="text-[10px] font-mono tracking-widest text-amber-300/80 uppercase block mb-1">
              {t.pdp.heartNotesTime}
            </span>
            <h3 className="font-serif text-lg text-stone-200 mb-3">{t.pdp.heartNotesTitle}</h3>
            <ul className="text-xs text-stone-400 space-y-1.5">
              {product.notes.heart.map((note) => (
                <li key={note}>• {note}</li>
              ))}
            </ul>
          </div>

          {/* Base Notes */}
          <div className="p-6 bg-stone-900/40 border border-stone-800 rounded-sm text-center">
            <span className="text-[10px] font-mono tracking-widest text-amber-300/80 uppercase block mb-1">
              {t.pdp.baseNotesTime}
            </span>
            <h3 className="font-serif text-lg text-stone-200 mb-3">{t.pdp.baseNotesTitle}</h3>
            <ul className="text-xs text-stone-400 space-y-1.5">
              {product.notes.base.map((note) => (
                <li key={note}>• {note}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Companion Signature Fragrance */}
      {companionProduct && (
        <section className="mt-20 pt-12 border-t border-stone-800">
          <div className="flex items-center justify-between mb-8">
            <div>
              <span className="text-xs uppercase tracking-[0.25em] text-amber-400 block mb-1">
                {t.pdp.companionTitle}
              </span>
              <h2 className="font-serif text-2xl md:text-3xl font-light text-stone-100">
                {companionProduct.name} ({companionProduct.category})
              </h2>
            </div>
          </div>

          <div
            onClick={() => onSelectProduct(companionProduct)}
            className="group p-6 bg-stone-900/30 hover:bg-stone-900/70 border border-stone-800/80 hover:border-amber-500/40 rounded-sm cursor-pointer transition-all duration-300 flex flex-col sm:flex-row items-center gap-6"
          >
            <div className="w-48 h-44 flex items-center justify-center shrink-0">
              <BottleSilhouette fragrance={companionProduct} size="sm" />
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] uppercase font-mono tracking-widest text-amber-400/90">
                {companionProduct.category} · 30ml Extrait
              </span>
              <h3 className="font-serif text-2xl text-stone-100 group-hover:text-amber-200 transition-colors mt-1">
                {companionProduct.name}
              </h3>
              <p className="text-xs text-stone-400 mt-1 max-w-lg">{companionProduct.description}</p>
              <div className="mt-3 flex items-center gap-3">
                <span className="text-sm font-mono font-bold text-amber-300">
                  RM {companionProduct.defaultPriceMYR.toFixed(2)}
                </span>
                <span className="text-xs text-stone-500 line-through">RM 89.90</span>
                <span className="text-xs text-amber-300 underline underline-offset-4">
                  {t.pdp.viewDetails}
                </span>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};
