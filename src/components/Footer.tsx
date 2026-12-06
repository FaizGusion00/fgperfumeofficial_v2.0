import React, { useState } from 'react';
import { BrandConfig, FragranceProduct } from '../types/fragrance.ts';
import { MessageCircle, Sliders, Mail, MapPin } from 'lucide-react';
import { Translations, Language } from '../i18n/translations.ts';

interface FooterProps {
  brandConfig: BrandConfig;
  products: FragranceProduct[];
  t: Translations;
  lang: Language;
  onNavigate: (sectionId: string) => void;
  onSelectProduct: (product: FragranceProduct) => void;
  onOpenSettings: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  brandConfig,
  products,
  t,
  lang,
  onNavigate,
  onSelectProduct,
  onOpenSettings,
}) => {
  const [activePolicyModal, setActivePolicyModal] = useState<string | null>(null);

  const handleGeneralWhatsApp = () => {
    const greeting =
      lang === 'en'
        ? 'Hello FGPerfume Concierge, I would like to enquire about the RM 49.90 Launch Promotion for Ice Nova & Royal Musc.'
        : 'Salam FGPerfume Malaysia, saya berminat untuk membuat pesanan promosi RM 49.90 bagi wangian Ice Nova & Royal Musc 30ml.';

    const url = `https://wa.me/${brandConfig.whatsappNumber}?text=${encodeURIComponent(greeting)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <footer id="contact" className="bg-[#07080a] border-t border-stone-800 text-stone-400 py-16 px-4 sm:px-6 md:px-12 text-xs">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 pb-12 border-b border-stone-800/80">
        {/* Brand Column (Zone 1) */}
        <div className="md:col-span-5 flex flex-col items-start pr-0 md:pr-8">
          <div className="mb-4">
            {brandConfig.logoUrl ? (
              <img
                src={brandConfig.logoUrl}
                alt="FGPerfume Official Logo"
                className="h-8 md:h-9 w-auto object-contain"
              />
            ) : (
              <div>
                <span className="font-serif text-2xl md:text-3xl font-light text-stone-100 tracking-[0.25em] uppercase block">
                  FGPerfume
                </span>
                <span className="text-[10px] tracking-[0.3em] uppercase text-stone-500 font-sans mt-0.5 block">
                  {brandConfig.parentCompany} · Puncak Alam, Malaysia
                </span>
              </div>
            )}
          </div>

          <p className="text-stone-400 font-light leading-relaxed max-w-sm mb-6">
            {t.footer.brandDesc}
          </p>

          <div className="flex items-center gap-3 text-xs">
            <button
              onClick={handleGeneralWhatsApp}
              className="flex items-center gap-2 px-3.5 py-2 bg-emerald-950/60 border border-emerald-800/60 text-emerald-300 hover:bg-emerald-900/60 rounded-sm transition-colors cursor-pointer"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>{t.footer.whatsappBtn}</span>
            </button>
            <button
              onClick={onOpenSettings}
              className="flex items-center gap-1.5 px-3 py-2 border border-stone-800 hover:border-stone-700 text-stone-400 hover:text-stone-200 rounded-sm transition-colors cursor-pointer"
              title="Brand Owner Settings"
            >
              <Sliders className="w-3.5 h-3.5" />
              <span>{t.footer.suiteBtn}</span>
            </button>
          </div>
        </div>

        {/* Collection Column (Zone 2) */}
        <div className="md:col-span-3 flex flex-col">
          <span className="text-xs uppercase tracking-[0.25em] text-stone-300 font-mono mb-4 block">
            {t.footer.catalogTitle}
          </span>
          <ul className="space-y-3">
            {products.map((p) => (
              <li key={p.id}>
                <button
                  onClick={() => onSelectProduct(p)}
                  className="hover:text-amber-300 transition-colors text-left flex items-center justify-between w-full cursor-pointer"
                >
                  <div>
                    <span className="font-serif text-base text-stone-200 block">{p.name}</span>
                    <span className="text-[10px] text-amber-400 font-mono">
                      RM {p.defaultPriceMYR.toFixed(2)}{' '}
                      <span className="text-stone-500 font-sans">
                        ({lang === 'en' ? 'Promo' : 'Promosi'})
                      </span>
                    </span>
                  </div>
                  <span className="text-[10px] text-stone-500 font-mono uppercase">
                    {p.category}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Navigation & Policies Column (Zone 3) */}
        <div className="md:col-span-2 flex flex-col">
          <span className="text-xs uppercase tracking-[0.25em] text-stone-300 font-mono mb-4 block">
            {t.footer.quickLinksTitle}
          </span>
          <ul className="space-y-2">
            <li>
              <button
                onClick={() => onNavigate('home')}
                className="hover:text-stone-200 transition-colors cursor-pointer"
              >
                {lang === 'en' ? 'Home' : 'Utama'}
              </button>
            </li>
            <li>
              <button
                onClick={() => onNavigate('collection')}
                className="hover:text-stone-200 transition-colors cursor-pointer"
              >
                {t.nav.collection}
              </button>
            </li>
            <li>
              <button
                onClick={() => onNavigate('story')}
                className="hover:text-stone-200 transition-colors cursor-pointer"
              >
                {t.nav.story}
              </button>
            </li>
            <li>
              <button
                onClick={() => onNavigate('guide')}
                className="hover:text-stone-200 transition-colors cursor-pointer"
              >
                {t.nav.guide}
              </button>
            </li>
            <li>
              <button
                onClick={() => onNavigate('trust')}
                className="hover:text-stone-200 transition-colors cursor-pointer"
              >
                {t.nav.trust}
              </button>
            </li>
          </ul>
        </div>

        {/* Contact & Verification (Zone 4) - Puncak Alam Address */}
        <div className="md:col-span-2 flex flex-col">
          <span className="text-xs uppercase tracking-[0.25em] text-stone-300 font-mono mb-4 block">
            {t.footer.contactTitle}
          </span>
          <div className="space-y-2.5 text-stone-400">
            <div className="flex items-start gap-2">
              <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
              <span>Puncak Alam, 42300 Bandar Puncak Alam, Selangor, Malaysia</span>
            </div>
            <div className="flex items-start gap-2">
              <MessageCircle className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
              <span className="font-mono text-stone-300">+60 11-5360 4570</span>
            </div>
            <div className="flex items-start gap-2">
              <Mail className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
              <a
                href={`mailto:${brandConfig.officialEmail}`}
                className="hover:text-stone-200 hover:underline transition-colors"
                title="Send email"
              >
                {brandConfig.officialEmail}
              </a>
            </div>
            <div className="pt-2">
              <button
                onClick={() => setActivePolicyModal('shipping')}
                className="text-stone-400 hover:text-stone-200 block mb-1 underline-offset-2 hover:underline cursor-pointer"
              >
                {t.footer.shippingInfo}
              </button>
              <button
                onClick={() => setActivePolicyModal('authenticity')}
                className="text-stone-400 hover:text-stone-200 block underline-offset-2 hover:underline cursor-pointer"
              >
                {t.footer.authPolicy}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright & Legal Bar */}
      <div className="max-w-7xl mx-auto pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-stone-500 text-[11px]">
        <div>
          © {new Date().getFullYear()} {brandConfig.brandName} Malaysia. A division of {brandConfig.parentCompany} (Puncak Alam, Selangor). {t.footer.rightsReserved}
        </div>
        <div className="flex items-center gap-4">
          <button
            onClick={() => setActivePolicyModal('privacy')}
            className="hover:text-stone-300 transition-colors cursor-pointer"
          >
            {t.footer.privacyPolicy}
          </button>
          <span>·</span>
          <button
            onClick={() => setActivePolicyModal('terms')}
            className="hover:text-stone-300 transition-colors cursor-pointer"
          >
            {t.footer.termsPolicy}
          </button>
          <span>·</span>
          <span>MYR (Ringgit Malaysia)</span>
        </div>
      </div>

      {/* Policy Modal Overlay */}
      {activePolicyModal && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-[#101217] border border-stone-800 max-w-lg w-full p-6 rounded-sm shadow-2xl relative text-xs text-stone-300 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-stone-800">
              <h3 className="font-serif text-lg text-stone-100 capitalize">
                {activePolicyModal === 'shipping'
                  ? t.footer.shippingInfo
                  : activePolicyModal === 'authenticity'
                  ? t.footer.authPolicy
                  : activePolicyModal === 'privacy'
                  ? t.footer.privacyPolicy
                  : t.footer.termsPolicy}
              </h3>
              <button
                onClick={() => setActivePolicyModal(null)}
                className="text-stone-400 hover:text-white cursor-pointer"
              >
                ✕
              </button>
            </div>

            {activePolicyModal === 'shipping' && (
              <div className="space-y-2">
                <p>
                  <strong>{lang === 'en' ? 'Puncak Alam Dispatch Hub:' : 'Pusat Operasi Puncak Alam:'}</strong>{' '}
                  {lang === 'en'
                    ? 'All orders are dispatched directly from our atelier in Bandar Puncak Alam, Selangor. Delivery within Peninsular Malaysia takes 2–4 business days. East Malaysia (Sabah & Sarawak) takes 4–7 business days.'
                    : 'Semua pesanan dibungkus dan dihantar terus dari hab kami di Bandar Puncak Alam, Selangor. Penghantaran ke Semenanjung Malaysia mengambil masa 2–4 hari bekerja, manakala Sabah & Sarawak mengambil masa 4–7 hari bekerja.'}
                </p>
                <p>
                  <strong>{lang === 'en' ? 'Gift Packaging Integrity:' : 'Perlindungan Kotak Hadiah:'}</strong>{' '}
                  {lang === 'en'
                    ? 'Each 30ml flacon and its presentation box are shielded with shock-absorbent thermal insulation.'
                    : 'Setiap botol 30ml dan kotak hadiah tegar dilindungi rapi bagi menjamin keadaan sempurna sewaktu pos.'}
                </p>
              </div>
            )}

            {activePolicyModal === 'authenticity' && (
              <div className="space-y-2">
                <p>
                  <strong>{lang === 'en' ? 'FG Universal Empire Seal:' : 'Jaminan Ketulenan FG Universal Empire:'}</strong>{' '}
                  {lang === 'en'
                    ? 'Every flacon of Ice Nova and Royal Musc is formulated, batch-tested, and quality-inspected under strict guidelines in Selangor, Malaysia.'
                    : 'Setiap botol Ice Nova dan Royal Musc diformulasi asli dengan kawalan mutu terjamin di Selangor.'}
                </p>
              </div>
            )}

            {activePolicyModal === 'privacy' && (
              <div className="space-y-2">
                <p>
                  {lang === 'en'
                    ? 'Customer details provided during WhatsApp consultations or inquiries are handled with strict privacy and never disclosed to third parties.'
                    : 'Maklumat pelanggan sewaktu konsultasi WhatsApp diuruskan secara rahsia dan selamat.'}
                </p>
              </div>
            )}

            {activePolicyModal === 'terms' && (
              <div className="space-y-2">
                <p>
                  {lang === 'en'
                    ? 'The official launch promotion price of RM 49.90 (standard retail RM 89.90) is valid until 31 January 2027.'
                    : 'Harga promosi pelancaran RM 49.90 (harga asal RM 89.90) sah sehingga 31 Januari 2027.'}
                </p>
              </div>
            )}

            <div className="pt-3 border-t border-stone-800 text-right">
              <button
                onClick={() => setActivePolicyModal(null)}
                className="px-4 py-1.5 bg-stone-900 border border-stone-700 text-stone-200 hover:text-white rounded-sm cursor-pointer"
              >
                {lang === 'en' ? 'Close' : 'Tutup'}
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
};
