import React, { useState } from 'react';
import { X, Trash2, ShoppingBag, MessageCircle } from 'lucide-react';
import { CartItem, BrandConfig } from '../types/fragrance.ts';
import { formatPriceMYR } from '../utils/formatters.ts';
import { buildCartOrderWhatsAppUrl } from '../utils/whatsapp.ts';
import { Translations, Language } from '../i18n/translations.ts';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  brandConfig: BrandConfig;
  t: Translations;
  lang: Language;
  onUpdateQuantity: (index: number, newQty: number) => void;
  onRemoveItem: (index: number) => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  brandConfig,
  t,
  lang,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}) => {
  const [deliveryState, setDeliveryState] = useState<string>('Selangor (Puncak Alam / Klang Valley)');

  if (!isOpen) return null;

  const malaysianStates = [
    'Selangor (Puncak Alam / Klang Valley)',
    'Kuala Lumpur',
    'Putrajaya',
    'Johor',
    'Pulau Pinang',
    'Perak',
    'Kedah',
    'Negeri Sembilan',
    'Melaka',
    'Pahang',
    'Terengganu',
    'Kelantan',
    'Perlis',
    'Sabah',
    'Sarawak',
    'Labuan',
  ];

  const totalKnownPrice = items.reduce((acc, item) => {
    return acc + item.unitPriceMYR * item.quantity;
  }, 0);

  const handleCheckoutViaWhatsApp = () => {
    const orderItems = items.map((i) => ({
      name: i.productName,
      size: i.size,
      quantity: i.quantity,
      priceText: `${formatPriceMYR(i.unitPriceMYR)} (${lang === 'en' ? 'Launch Promo RM 49.90' : 'Promosi RM 49.90'})`,
    }));

    const url = buildCartOrderWhatsAppUrl(brandConfig.whatsappNumber, orderItems, deliveryState);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div
      className="fixed inset-0 z-50 overflow-hidden"
      role="dialog"
      aria-modal="true"
      aria-label={t.cart.title}
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-8 sm:pl-10">
        <div className="w-screen max-w-md bg-[#0e0f14] border-l border-stone-800 p-5 sm:p-6 flex flex-col justify-between shadow-2xl">
          {/* Header */}
          <div className="flex items-center justify-between pb-4 border-b border-stone-800">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-4 h-4 text-amber-400" />
              <h2 className="font-serif text-xl font-light text-stone-100">
                {t.cart.title}
              </h2>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 text-stone-400 hover:text-white transition-colors cursor-pointer"
              aria-label="Close bag drawer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Items List */}
          <div className="flex-1 overflow-y-auto py-5 divide-y divide-stone-800/80">
            {items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-6">
                <ShoppingBag className="w-10 h-10 text-stone-700 mb-3" />
                <p className="font-serif text-lg text-stone-300">{t.cart.emptyTitle}</p>
                <p className="text-xs text-stone-500 mt-1 max-w-xs">
                  {t.cart.emptyDesc}
                </p>
                <button
                  onClick={onClose}
                  className="mt-6 px-5 py-2.5 bg-stone-900 border border-stone-700 text-xs uppercase tracking-wider text-amber-300 hover:bg-stone-800 rounded-sm cursor-pointer"
                >
                  {t.cart.exploreBtn}
                </button>
              </div>
            ) : (
              items.map((item, idx) => (
                <div key={`${item.productId}-${item.size}-${idx}`} className="py-4 flex gap-4 items-start">
                  <div className="flex-1 flex flex-col">
                    <span className="text-[10px] uppercase font-mono tracking-widest text-amber-400/90">
                      {item.category}
                    </span>
                    <h3 className="font-serif text-base text-stone-100 font-medium">
                      {item.productName}
                    </h3>
                    <span className="text-xs text-stone-400 font-sans">{item.size}</span>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs font-mono font-bold text-amber-300">
                        {formatPriceMYR(item.unitPriceMYR)}
                      </span>
                      {item.originalPriceMYR && (
                        <span className="text-[10px] font-mono text-stone-500 line-through">
                          {formatPriceMYR(item.originalPriceMYR)}
                        </span>
                      )}
                    </div>

                    {/* Quantity controls */}
                    <div className="flex items-center gap-3 mt-3">
                      <div className="flex items-center border border-stone-800 bg-stone-950/60 rounded-sm">
                        <button
                          onClick={() => onUpdateQuantity(idx, Math.max(1, item.quantity - 1))}
                          className="px-2 py-0.5 text-xs text-stone-400 hover:text-white cursor-pointer"
                          aria-label="Decrease quantity"
                        >
                          -
                        </button>
                        <span className="px-2.5 py-0.5 text-xs font-mono text-stone-200">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => onUpdateQuantity(idx, item.quantity + 1)}
                          className="px-2 py-0.5 text-xs text-stone-400 hover:text-white cursor-pointer"
                          aria-label="Increase quantity"
                        >
                          +
                        </button>
                      </div>

                      <button
                        onClick={() => onRemoveItem(idx)}
                        className="text-stone-500 hover:text-red-400 text-xs p-1 cursor-pointer"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Checkout & Delivery Controls */}
          {items.length > 0 && (
            <div className="pt-4 border-t border-stone-800 flex flex-col gap-3.5">
              {/* Delivery State Selection */}
              <div>
                <label className="text-[11px] uppercase tracking-wider text-stone-400 block mb-1.5 font-sans">
                  {t.cart.destinationLabel}
                </label>
                <select
                  value={deliveryState}
                  onChange={(e) => setDeliveryState(e.target.value)}
                  className="w-full bg-stone-950 border border-stone-800 rounded-sm px-3 py-2 text-xs text-stone-200 font-sans focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-amber-400 cursor-pointer"
                >
                  {malaysianStates.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>

              {/* Subtotal Summary */}
              <div className="flex items-baseline justify-between text-xs py-1 border-t border-stone-800/80">
                <span className="text-stone-400 uppercase tracking-wider">{t.cart.subtotalLabel}</span>
                <span className="text-lg font-mono font-bold text-amber-300">
                  RM {totalKnownPrice.toFixed(2)}
                </span>
              </div>

              {/* Primary WhatsApp Order Button */}
              <button
                onClick={handleCheckoutViaWhatsApp}
                className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-500 text-stone-950 font-medium text-xs tracking-[0.2em] uppercase rounded-sm transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-emerald-950/40 cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 text-stone-950" />
                <span>{t.cart.checkoutBtn}</span>
              </button>

              <div className="flex items-center justify-between text-[11px] text-stone-500">
                <span>{t.cart.conciergeNote}</span>
                <button
                  onClick={onClearCart}
                  className="text-stone-500 hover:text-stone-300 underline underline-offset-2 cursor-pointer"
                >
                  {t.cart.clearBtn}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
