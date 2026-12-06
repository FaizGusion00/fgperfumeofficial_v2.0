import React, { useState, useEffect } from 'react';
import { ShoppingBag, Globe, X, Sliders } from 'lucide-react';
import { BrandConfig } from '../types/fragrance.ts';
import { Language, Translations } from '../i18n/translations.ts';

interface HeaderProps {
  brandConfig: BrandConfig;
  cartCount: number;
  lang: Language;
  onToggleLang: (lang: Language) => void;
  t: Translations;
  onOpenCart: () => void;
  onOpenSettings: () => void;
  onNavigate: (sectionId: string) => void;
  currentRoute: string;
}

export const Header: React.FC<HeaderProps> = ({
  brandConfig,
  cartCount,
  lang,
  onToggleLang,
  t,
  onOpenCart,
  onOpenSettings,
  onNavigate,
  currentRoute,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 25);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: t.nav.collection, target: 'collection' },
    { label: t.nav.story, target: 'story' },
    { label: t.nav.guide, target: 'guide' },
    { label: t.nav.trust, target: 'trust' },
    { label: t.nav.contact, target: 'contact' },
  ];

  const handleLinkClick = (target: string) => {
    setMobileMenuOpen(false);
    onNavigate(target);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#090a0d]/92 backdrop-blur-md border-b border-stone-800/60 py-2.5 shadow-lg shadow-black/40'
          : 'bg-gradient-to-b from-[#090a0d]/90 to-transparent py-3 md:py-4 border-b border-white/[0.04]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 flex items-center justify-between gap-4 md:gap-8">
        {/* Zone 1: Minimalist Haute Wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          className="group flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-amber-400"
          aria-label="FGPerfume Home"
        >
          {brandConfig.logoUrl ? (
            <img
              src={brandConfig.logoUrl}
              alt="FGPerfume"
              className="h-7 md:h-8 w-auto object-contain"
            />
          ) : (
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-sm border border-amber-400/50 bg-[#121318] flex items-center justify-center p-1 shadow-sm group-hover:border-amber-300 transition-colors">
                <img src="/favicon.svg" alt="FG Monogram Logo" className="w-full h-full object-contain" />
              </div>
              <span className="font-serif text-lg md:text-xl font-light tracking-[0.22em] text-[#fbf9f5] group-hover:text-amber-200 transition-colors uppercase">
                FGPerfume
              </span>
              <span className="hidden sm:inline-block text-[9px] font-mono tracking-[0.25em] text-stone-500 uppercase">
                Puncak Alam
              </span>
            </div>
          )}
        </a>

        {/* Zone 2: Editorial Navigation Links (Desktop) */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7 text-[11px] uppercase tracking-[0.22em] font-medium text-stone-300"
        >
          {navLinks.map((link) => (
            <button
              key={link.target}
              onClick={() => handleLinkClick(link.target)}
              className="relative py-1 hover:text-white transition-colors cursor-pointer group whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-amber-400"
            >
              {link.label}
              <span className="absolute bottom-0 left-0 w-0 h-px bg-amber-400 transition-all duration-300 group-hover:w-full" />
            </button>
          ))}
        </nav>

        {/* Zone 3: Language Toggle, Bag & Actions */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {/* Minimalist Language Switcher (EN | BM) */}
          <div
            role="group"
            aria-label="Language selection"
            className="flex items-center bg-stone-900/90 border border-stone-800 rounded-sm p-0.5 text-[10px] font-mono"
          >
            <button
              onClick={() => onToggleLang('en')}
              className={`px-2 py-0.5 rounded-[2px] transition-all cursor-pointer ${
                lang === 'en'
                  ? 'bg-amber-400 text-stone-950 font-bold shadow-sm'
                  : 'text-stone-400 hover:text-stone-200'
              }`}
              title="English (Default)"
            >
              EN
            </button>
            <button
              onClick={() => onToggleLang('bm')}
              className={`px-2 py-0.5 rounded-[2px] transition-all cursor-pointer ${
                lang === 'bm'
                  ? 'bg-amber-400 text-stone-950 font-bold shadow-sm'
                  : 'text-stone-400 hover:text-stone-200'
              }`}
              title="Bahasa Malaysia"
            >
              BM
            </button>
          </div>

          {/* Compact Consultation Bag */}
          <button
            onClick={onOpenCart}
            className="relative flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 border border-stone-800 bg-stone-900/60 hover:bg-stone-800 hover:border-amber-500/40 text-stone-300 hover:text-white text-[11px] tracking-wider uppercase rounded-sm transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-amber-400 whitespace-nowrap shrink-0"
            aria-label={`View Consultation Bag, ${cartCount} items`}
          >
            <ShoppingBag className="w-3.5 h-3.5 text-amber-300" />
            <span className="hidden sm:inline font-mono">{t.nav.conciergeBag}</span>
            {cartCount > 0 && (
              <span className="px-1.5 py-0.2 bg-amber-400 text-stone-950 text-[10px] font-bold rounded font-mono">
                {cartCount}
              </span>
            )}
          </button>

          {/* Quick Settings Tool (Subtle) */}
          <button
            onClick={onOpenSettings}
            className="hidden sm:inline-flex p-1.5 text-stone-400 hover:text-stone-200 hover:bg-stone-800/40 rounded-sm transition-colors cursor-pointer"
            title="Brand Owner Settings & Pricing"
            aria-label="Settings"
          >
            <Sliders className="w-3.5 h-3.5" />
          </button>

          {/* Minimalist Mobile Hamburger (2 sleek lines) */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-1.5 text-stone-300 hover:text-white focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-amber-400 cursor-pointer"
            aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <div className="w-5 h-4 flex flex-col justify-between py-0.5">
                <span className="w-full h-0.5 bg-stone-200 block" />
                <span className="w-3/4 h-0.5 bg-amber-400 block ml-auto" />
              </div>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[52px] bg-[#090a0d]/98 border-b border-stone-800 p-6 shadow-2xl flex flex-col gap-5 animate-in slide-in-from-top-3 duration-250 backdrop-blur-xl">
          <div className="flex items-center justify-between pb-3 border-b border-stone-800 text-[11px] text-stone-400 font-mono">
            <span>FG UNIVERSAL EMPIRE · PUNCAK ALAM</span>
            <div className="flex items-center gap-1">
              <Globe className="w-3.5 h-3.5 text-amber-400" />
              <button
                onClick={() => onToggleLang('en')}
                className={`px-1.5 py-0.5 rounded text-[10px] ${
                  lang === 'en' ? 'text-amber-300 font-bold' : 'text-stone-500'
                }`}
              >
                EN
              </button>
              <span>·</span>
              <button
                onClick={() => onToggleLang('bm')}
                className={`px-1.5 py-0.5 rounded text-[10px] ${
                  lang === 'bm' ? 'text-amber-300 font-bold' : 'text-stone-500'
                }`}
              >
                BM
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-3 text-xs font-sans tracking-[0.2em] uppercase text-stone-200">
            {navLinks.map((link) => (
              <button
                key={link.target}
                onClick={() => handleLinkClick(link.target)}
                className="text-left py-2.5 border-b border-stone-800/60 hover:text-amber-300 transition-colors cursor-pointer"
              >
                {link.label}
              </button>
            ))}
          </div>

          <div className="pt-2 flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenCart();
              }}
              className="w-full py-3 bg-stone-900 border border-stone-700 text-center text-xs tracking-widest uppercase text-amber-200 flex items-center justify-center gap-2 rounded-sm"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              {t.nav.conciergeBag} ({cartCount})
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenSettings();
              }}
              className="text-center text-[11px] text-stone-400 py-2 flex items-center justify-center gap-1.5"
            >
              <Sliders className="w-3 h-3" /> {t.nav.brandPortal}
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
