import React, { useState, useEffect } from 'react';
import { FRAGRANCES, INITIAL_BRAND_CONFIG } from './data/fragrances.ts';
import { FragranceProduct, BrandConfig, CartItem } from './types/fragrance.ts';
import { Language, TRANSLATIONS } from './i18n/translations.ts';
import { Header } from './components/Header.tsx';
import { Hero } from './components/Hero.tsx';
import { CollectionSection } from './components/CollectionSection.tsx';
import { ProductDetailPage } from './components/ProductDetailPage.tsx';
import { BrandStory } from './components/BrandStory.tsx';
import { FragranceGuide } from './components/FragranceGuide.tsx';
import { CampaignBanner } from './components/CampaignBanner.tsx';
import { TrustSection } from './components/TrustSection.tsx';
import { Footer } from './components/Footer.tsx';
import { CartDrawer } from './components/CartDrawer.tsx';
import { AssetManagerModal } from './components/AssetManagerModal.tsx';

export default function App() {
  const [lang, setLang] = useState<Language>(() => {
    try {
      const savedLang = localStorage.getItem('fgperfume_lang');
      return savedLang === 'bm' || savedLang === 'en' ? savedLang : 'en'; // default English
    } catch {
      return 'en';
    }
  });

  const t = TRANSLATIONS[lang];

  const handleToggleLang = (newLang: Language) => {
    setLang(newLang);
    try {
      localStorage.setItem('fgperfume_lang', newLang);
    } catch {
      // storage unavailable
    }
  };

  const [brandConfig, setBrandConfig] = useState<BrandConfig>(() => {
    try {
      const saved = localStorage.getItem('fgperfume_brand_config');
      if (saved) {
        const parsed = JSON.parse(saved);
        // Ensure new phone number and email are reflected
        let changed = false;
        if (parsed.whatsappNumber !== '601153604570') {
          parsed.whatsappNumber = '601153604570';
          changed = true;
        }
        if (parsed.officialEmail !== 'sales.fgperfume@gmail.com') {
          parsed.officialEmail = 'sales.fgperfume@gmail.com';
          changed = true;
        }
        if (changed) {
          localStorage.setItem('fgperfume_brand_config', JSON.stringify(parsed));
        }
        return parsed;
      }
      return INITIAL_BRAND_CONFIG;
    } catch {
      return INITIAL_BRAND_CONFIG;
    }
  });

  const [products, setProducts] = useState<FragranceProduct[]>(() => {
    try {
      const saved = localStorage.getItem('fgperfume_products');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (!Array.isArray(parsed) || parsed.length !== 2 || !parsed.some((p: any) => p.id === 'ice-nova')) {
          localStorage.setItem('fgperfume_products', JSON.stringify(FRAGRANCES));
          return FRAGRANCES;
        }
        // Auto-migrate any 49.90 to 49.99
        const migrated = parsed.map((p: FragranceProduct) => {
          if (p.defaultPriceMYR === 49.9 || p.defaultPriceMYR === 49.90) {
            return {
              ...p,
              defaultPriceMYR: 49.99,
              pricePlaceholderText: 'RM 49.99',
              variants: p.variants.map((v) =>
                v.priceMYR === 49.9 || v.priceMYR === 49.90 ? { ...v, priceMYR: 49.99 } : v
              ),
            };
          }
          return p;
        });
        localStorage.setItem('fgperfume_products', JSON.stringify(migrated));
        return migrated;
      }
      return FRAGRANCES;
    } catch {
      return FRAGRANCES;
    }
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('fgperfume_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [selectedProduct, setSelectedProduct] = useState<FragranceProduct | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);

  // Sync cart to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('fgperfume_cart', JSON.stringify(cart));
    } catch {
      // storage unavailable
    }
  }, [cart]);

  // Handle URL Hash navigation
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash.startsWith('product/')) {
        const slug = hash.replace('product/', '');
        const found = products.find((p) => p.slug === slug);
        if (found) {
          setSelectedProduct(found);
          window.scrollTo({ top: 0, behavior: 'smooth' });
          return;
        }
      }

      if (hash === '' || hash === 'home') {
        setSelectedProduct(null);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (['collection', 'story', 'guide', 'trust', 'contact'].includes(hash)) {
        setSelectedProduct(null);
        setTimeout(() => {
          const el = document.getElementById(hash);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 50);
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    if (window.location.hash) {
      handleHashChange();
    }
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [products]);

  const handleSelectProduct = (product: FragranceProduct) => {
    setSelectedProduct(product);
    window.location.hash = `product/${product.slug}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToCollection = () => {
    setSelectedProduct(null);
    window.location.hash = 'collection';
    setTimeout(() => {
      const el = document.getElementById('collection');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 50);
  };

  const handleNavigate = (sectionId: string) => {
    setSelectedProduct(null);
    window.location.hash = sectionId;
    setTimeout(() => {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
      else window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 50);
  };

  // Cart operations
  const handleAddToCart = (product: FragranceProduct, size: string, quantity: number) => {
    const variant = product.variants.find((v) => v.size === size);
    const unitPrice = variant ? variant.priceMYR : product.defaultPriceMYR;

    setCart((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.productId === product.id && item.size === size
      );
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += quantity;
        return updated;
      }
      return [
        ...prev,
        {
          productId: product.id,
          productName: product.name,
          category: product.category,
          size,
          quantity,
          unitPriceMYR: unitPrice,
          originalPriceMYR: product.originalPriceMYR,
        },
      ];
    });
  };

  const handleUpdateQuantity = (index: number, newQty: number) => {
    setCart((prev) => {
      const updated = [...prev];
      updated[index].quantity = newQty;
      return updated;
    });
  };

  const handleRemoveCartItem = (index: number) => {
    setCart((prev) => prev.filter((_, i) => i !== index));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  // Settings & Asset management operations
  const handleSaveConfig = (newConfig: BrandConfig, updatedProducts: FragranceProduct[]) => {
    setBrandConfig(newConfig);
    setProducts(updatedProducts);
    try {
      localStorage.setItem('fgperfume_brand_config', JSON.stringify(newConfig));
      localStorage.setItem('fgperfume_products', JSON.stringify(updatedProducts));
    } catch {
      // ignore
    }
  };

  const handleResetDefaults = () => {
    setBrandConfig(INITIAL_BRAND_CONFIG);
    setProducts(FRAGRANCES);
    try {
      localStorage.removeItem('fgperfume_brand_config');
      localStorage.removeItem('fgperfume_products');
    } catch {
      // ignore
    }
  };

  const totalCartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#090a0d] text-[#e6e4df] flex flex-col justify-between selection:bg-amber-400/20 selection:text-amber-200">
      {/* Top Navigation Bar with Language Switcher */}
      <Header
        brandConfig={brandConfig}
        cartCount={totalCartCount}
        lang={lang}
        onToggleLang={handleToggleLang}
        t={t}
        onOpenCart={() => setCartOpen(true)}
        onOpenSettings={() => setSettingsOpen(true)}
        onNavigate={handleNavigate}
        currentRoute={selectedProduct ? 'product' : 'home'}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {selectedProduct ? (
          <ProductDetailPage
            product={selectedProduct}
            allProducts={products}
            brandConfig={brandConfig}
            t={t}
            lang={lang}
            onBack={handleBackToCollection}
            onSelectProduct={handleSelectProduct}
            onAddToCart={handleAddToCart}
          />
        ) : (
          <>
            {/* 1. Hero Experience */}
            <Hero
              signatureProducts={products}
              t={t}
              onExploreCollection={() => handleNavigate('collection')}
              onExploreStory={() => handleNavigate('story')}
              onSelectProduct={handleSelectProduct}
            />

            {/* 2. Signature Fragrance Collection (Ice Nova & Royal Musc) */}
            <CollectionSection
              products={products}
              brandConfig={brandConfig}
              t={t}
              lang={lang}
              onSelectProduct={handleSelectProduct}
            />

            {/* 3. Brand Story ("Our Story") */}
            <BrandStory
              brandConfig={brandConfig}
              t={t}
              onExploreCollection={() => handleNavigate('collection')}
            />

            {/* 4. Fragrance Discovery Guide */}
            <FragranceGuide
              products={products}
              t={t}
              lang={lang}
              onSelectProduct={handleSelectProduct}
            />

            {/* 5. Campaign Banner & Visual Storytelling */}
            <CampaignBanner
              t={t}
              onDiscover={() => handleNavigate('collection')}
            />

            {/* 6. Purchase Confidence & Trust */}
            <TrustSection
              brandConfig={brandConfig}
              t={t}
            />
          </>
        )}
      </main>

      {/* Editorial Footer */}
      <Footer
        brandConfig={brandConfig}
        products={products}
        t={t}
        lang={lang}
        onNavigate={handleNavigate}
        onSelectProduct={handleSelectProduct}
        onOpenSettings={() => setSettingsOpen(true)}
      />

      {/* Concierge Bag Slide-Over Drawer */}
      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cart}
        brandConfig={brandConfig}
        t={t}
        lang={lang}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={handleClearCart}
      />

      {/* Brand Asset, Pricing & WhatsApp Settings Modal */}
      <AssetManagerModal
        isOpen={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        brandConfig={brandConfig}
        products={products}
        onSaveConfig={handleSaveConfig}
        onResetDefaults={handleResetDefaults}
      />
    </div>
  );
}
