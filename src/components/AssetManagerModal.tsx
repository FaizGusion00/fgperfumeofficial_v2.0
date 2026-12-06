import React, { useState } from 'react';
import {
  X,
  Check,
  RotateCcw,
  Sliders,
  Phone,
  DollarSign,
  Lock,
  Unlock,
  Plus,
  Trash2,
  Upload,
  Image as ImageIcon,
  ShieldCheck,
  AlertCircle,
  Eye,
  EyeOff,
} from 'lucide-react';
import { FragranceProduct, BrandConfig, FragranceCategory } from '../types/fragrance.ts';

interface AssetManagerModalProps {
  isOpen: boolean;
  onClose: () => void;
  brandConfig: BrandConfig;
  products: FragranceProduct[];
  onSaveConfig: (updatedConfig: BrandConfig, updatedProducts: FragranceProduct[]) => void;
  onResetDefaults: () => void;
}

export const AssetManagerModal: React.FC<AssetManagerModalProps> = ({
  isOpen,
  onClose,
  brandConfig,
  products,
  onSaveConfig,
  onResetDefaults,
}) => {
  // Dual Password Authentication State
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem('fgperfume_admin_auth') === 'true';
    } catch {
      return false;
    }
  });

  const [password1Input, setPassword1Input] = useState('');
  const [password2Input, setPassword2Input] = useState('');
  const [showPassword1, setShowPassword1] = useState(false);
  const [showPassword2, setShowPassword2] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  // Editable configurations
  const [localConfig, setLocalConfig] = useState<BrandConfig>({ ...brandConfig });
  const [localProducts, setLocalProducts] = useState<FragranceProduct[]>([...products]);
  const [activeTab, setActiveTab] = useState<'products' | 'general' | 'add'>('products');
  const [savedToast, setSavedToast] = useState(false);

  // New product draft form state
  const [newProductName, setNewProductName] = useState('');
  const [newProductCategory, setNewProductCategory] = useState<FragranceCategory>('Unisex');
  const [newProductFamily, setNewProductFamily] = useState('');
  const [newProductTagline, setNewProductTagline] = useState('');
  const [newProductDesc, setNewProductDesc] = useState('');
  const [newProductPrice, setNewProductPrice] = useState('49.99');
  const [newProductOrigPrice, setNewProductOrigPrice] = useState('89.90');
  const [newProductTopNotes, setNewProductTopNotes] = useState('');
  const [newProductHeartNotes, setNewProductHeartNotes] = useState('');
  const [newProductBaseNotes, setNewProductBaseNotes] = useState('');
  const [newProductImage, setNewProductImage] = useState<string>('');

  if (!isOpen) return null;

  // Dual Password Authentication Handler
  const handleAuthenticate = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);

    const p1 = password1Input.trim();
    const p2 = password2Input.trim();

    // Required Passwords per user instructions:
    // Password 1: FGPerfume@2000
    // Password 2: Faizsuper2@
    if (p1 === 'FGPerfume@2000' && p2 === 'Faizsuper2@') {
      setIsAuthenticated(true);
      try {
        sessionStorage.setItem('fgperfume_admin_auth', 'true');
      } catch {
        // ignore
      }
      setPassword1Input('');
      setPassword2Input('');
    } else {
      setAuthError('Ralat: Kedua-dua kata laluan mesti dimasukkan dengan tepat untuk membuka akses.');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    try {
      sessionStorage.removeItem('fgperfume_admin_auth');
    } catch {
      // ignore
    }
  };

  // Product Field Updaters
  const handleUpdateProduct = (id: string, updates: Partial<FragranceProduct>) => {
    setLocalProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...updates } : p))
    );
  };

  // Image File Upload Helper
  const handleFileUpload = (
    e: React.ChangeEvent<HTMLInputElement>,
    onComplete: (dataUrl: string) => void
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      alert('Sila pilih fail imej yang sah (JPG, PNG, WEBP).');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result as string;
      if (result) {
        onComplete(result);
      }
    };
    reader.readAsDataURL(file);
  };

  // Delete product
  const handleDeleteProduct = (productId: string, productName: string) => {
    if (window.confirm(`Adakah anda pasti ingin memadam "${productName}" dari katalog?`)) {
      setLocalProducts((prev) => prev.filter((p) => p.id !== productId));
    }
  };

  // Add new product
  const handleAddNewProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProductName.trim()) {
      alert('Sila masukkan nama wangian.');
      return;
    }

    const slug = newProductName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    const priceNum = parseFloat(newProductPrice) || 49.9;
    const origPriceNum = parseFloat(newProductOrigPrice) || 89.9;

    const newProd: FragranceProduct = {
      id: slug || `prod-${Date.now()}`,
      slug: slug || `prod-${Date.now()}`,
      name: newProductName.trim(),
      subtitle: `${newProductCategory} Extrait`,
      category: newProductCategory,
      collection: 'Signature Duo',
      tagline: newProductTagline.trim() || 'A distinctive signature creation by FGPerfume.',
      description: newProductDesc.trim() || 'Formulated with high-grade essences for exceptional presence.',
      olfactiveFamily: newProductFamily.trim() || 'Oriental Woody',
      pricePlaceholderText: `RM ${priceNum.toFixed(2)}`,
      defaultPriceMYR: priceNum,
      originalPriceMYR: origPriceNum,
      promoLabel: 'Promosi Khas Hingga Akhir Januari 2027',
      promoEndDate: '31 Januari 2027',
      variants: [
        {
          size: '30ml Extrait de Parfum',
          priceMYR: priceNum,
          originalPriceMYR: origPriceNum,
        },
      ],
      notes: {
        top: newProductTopNotes ? newProductTopNotes.split(',').map((s) => s.trim()) : ['Citrus Accord'],
        heart: newProductHeartNotes ? newProductHeartNotes.split(',').map((s) => s.trim()) : ['Warm Spices'],
        base: newProductBaseNotes ? newProductBaseNotes.split(',').map((s) => s.trim()) : ['Precious Woods'],
        isVerified: true,
      },
      atmosphereTone: {
        accent: '#d4af37',
        border: 'rgba(212, 175, 55, 0.35)',
        gradient: 'from-[#141210] via-[#1a1815] to-[#0c0b0a]',
        tagBg: 'rgba(212, 175, 55, 0.12)',
        textAccent: '#fef08a',
      },
      imagePlaceholder: {
        silhouetteType: newProductCategory === 'Feminine' ? 'feminine-curved' : 'masculine-angular',
        bottleColor: '#181614',
        labelColor: '#fef08a',
        accentLight: '#d4af37',
      },
      customImageUrl: newProductImage.trim() || null,
    };

    setLocalProducts((prev) => [...prev, newProd]);
    setActiveTab('products');
    // Reset draft
    setNewProductName('');
    setNewProductFamily('');
    setNewProductTagline('');
    setNewProductDesc('');
    setNewProductPrice('49.90');
    setNewProductOrigPrice('89.90');
    setNewProductTopNotes('');
    setNewProductHeartNotes('');
    setNewProductBaseNotes('');
    setNewProductImage('');
    alert(`Produk "${newProd.name}" berjaya ditambah!`);
  };

  const handleSave = () => {
    onSaveConfig(localConfig, localProducts);
    setSavedToast(true);
    setTimeout(() => {
      setSavedToast(false);
      onClose();
    }, 1200);
  };

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Brand Portal Security"
    >
      <div className="bg-[#0f1116] border border-stone-700/80 w-full max-w-3xl rounded-sm shadow-2xl p-5 sm:p-8 relative max-h-[92vh] flex flex-col justify-between">
        {/* Header */}
        <div className="flex items-start justify-between pb-4 border-b border-stone-800">
          <div>
            <div className="flex items-center gap-2 text-amber-400 text-xs uppercase tracking-widest font-mono">
              <ShieldCheck className="w-4 h-4 text-amber-400" />
              <span>FG Universal Empire · Brand Management Portal</span>
            </div>
            <h2 className="font-serif text-2xl text-stone-100 font-light mt-1">
              {isAuthenticated
                ? 'Pengurusan Produk, Gambar Rasmi & Harga'
                : 'Pintu Keselamatan Pemilik Jenama'}
            </h2>
            <p className="text-xs text-stone-400 mt-1">
              {isAuthenticated
                ? 'Tambah atau sunting produk, muat naik gambar flacon rasmi, dan selaraskan maklumat WhatsApp.'
                : 'Akses terhad: Sila masukkan kedua-dua kata laluan sah untuk membuat sebarang perubahan.'}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-stone-400 hover:text-white cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Security Screen: If Not Authenticated */}
        {!isAuthenticated ? (
          <form onSubmit={handleAuthenticate} className="py-8 max-w-md mx-auto w-full space-y-6">
            <div className="text-center">
              <div className="w-12 h-12 bg-amber-500/10 border border-amber-500/30 rounded-full flex items-center justify-center mx-auto mb-3 text-amber-400">
                <Lock className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-lg text-stone-200">
                Pengesahan Dua Kata Laluan (Dual-Key Auth)
              </h3>
              <p className="text-xs text-stone-400 mt-1">
                Kedua-dua Password 1 dan Password 2 mesti disahkan sebelum portal dibuka.
              </p>
            </div>

            {authError && (
              <div className="p-3 bg-red-950/60 border border-red-800/80 rounded flex items-center gap-2 text-xs text-red-300">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{authError}</span>
              </div>
            )}

            <div className="space-y-4 text-xs">
              <div>
                <label className="text-stone-300 block mb-1 font-medium">
                  Password 1 (Master Key):
                </label>
                <div className="relative">
                  <input
                    type={showPassword1 ? 'text' : 'password'}
                    value={password1Input}
                    onChange={(e) => setPassword1Input(e.target.value)}
                    placeholder="Masukkan Password 1"
                    className="w-full bg-stone-950 border border-stone-800 rounded px-3 py-2.5 text-stone-200 text-xs focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-amber-400 font-mono pr-10"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword1(!showPassword1)}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-stone-500 hover:text-stone-300 p-1"
                  >
                    {showPassword1 ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div>
                <label className="text-stone-300 block mb-1 font-medium">
                  Password 2 (Director Key):
                </label>
                <div className="relative">
                  <input
                    type={showPassword2 ? 'text' : 'password'}
                    value={password2Input}
                    onChange={(e) => setPassword2Input(e.target.value)}
                    placeholder="Masukkan Password 2"
                    className="w-full bg-stone-950 border border-stone-800 rounded px-3 py-2.5 text-stone-200 text-xs focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-amber-400 font-mono pr-10"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword2(!showPassword2)}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-stone-500 hover:text-stone-300 p-1"
                  >
                    {showPassword2 ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-amber-400 hover:bg-amber-300 text-stone-950 font-medium text-xs tracking-wider uppercase rounded-sm transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-amber-950/40"
            >
              <Unlock className="w-4 h-4" />
              <span>Sahkan & Buka Portal</span>
            </button>
          </form>
        ) : (
          /* Authenticated Management Panel */
          <div className="flex-1 overflow-y-auto py-5 space-y-5 text-xs">
            {/* Top Toolbar: Tabs & Logout */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-stone-800">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setActiveTab('products')}
                  className={`px-3 py-1.5 rounded-sm text-xs font-medium cursor-pointer transition-colors ${
                    activeTab === 'products'
                      ? 'bg-amber-400 text-stone-950'
                      : 'bg-stone-900 text-stone-400 hover:text-white'
                  }`}
                >
                  Senarai Produk ({localProducts.length})
                </button>
                <button
                  onClick={() => setActiveTab('add')}
                  className={`px-3 py-1.5 rounded-sm text-xs font-medium cursor-pointer flex items-center gap-1.5 transition-colors ${
                    activeTab === 'add'
                      ? 'bg-amber-400 text-stone-950'
                      : 'bg-stone-900 text-stone-400 hover:text-white'
                  }`}
                >
                  <Plus className="w-3.5 h-3.5" />
                  Tambah Produk Baru
                </button>
                <button
                  onClick={() => setActiveTab('general')}
                  className={`px-3 py-1.5 rounded-sm text-xs font-medium cursor-pointer transition-colors ${
                    activeTab === 'general'
                      ? 'bg-amber-400 text-stone-950'
                      : 'bg-stone-900 text-stone-400 hover:text-white'
                  }`}
                >
                  Tetapan WhatsApp & Jenama
                </button>
              </div>

              <button
                onClick={handleLogout}
                className="text-[11px] text-stone-500 hover:text-stone-300 flex items-center gap-1"
              >
                <Lock className="w-3 h-3" /> Kunci Semula (Log Keluar)
              </button>
            </div>

            {/* TAB 1: EDIT EXISTING PRODUCTS */}
            {activeTab === 'products' && (
              <div className="space-y-4">
                {localProducts.map((p) => (
                  <div
                    key={p.id}
                    className="p-4 bg-stone-950/70 border border-stone-800 rounded-sm space-y-3"
                  >
                    <div className="flex items-center justify-between pb-2 border-b border-stone-800">
                      <div className="flex items-center gap-2">
                        <span className="font-serif text-base text-stone-100 font-medium">
                          {p.name}
                        </span>
                        <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-stone-900 text-amber-300">
                          {p.category}
                        </span>
                      </div>
                      <button
                        onClick={() => handleDeleteProduct(p.id, p.name)}
                        className="text-stone-500 hover:text-red-400 p-1 flex items-center gap-1 text-[11px]"
                        title="Padam Produk"
                      >
                        <Trash2 className="w-3.5 h-3.5" /> Padam
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                      {/* Name */}
                      <div className="sm:col-span-4">
                        <label className="text-[10px] uppercase tracking-wider text-stone-400 block mb-1">
                          Nama Produk:
                        </label>
                        <input
                          type="text"
                          value={p.name}
                          onChange={(e) => handleUpdateProduct(p.id, { name: e.target.value })}
                          className="w-full bg-stone-900 border border-stone-800 rounded px-2.5 py-1.5 text-stone-200 text-xs"
                        />
                      </div>

                      {/* Promo Price */}
                      <div className="sm:col-span-4">
                        <label className="text-[10px] uppercase tracking-wider text-stone-400 block mb-1">
                          Harga Promosi (MYR):
                        </label>
                        <div className="flex items-center">
                          <span className="text-stone-500 font-mono text-xs mr-1">RM</span>
                          <input
                            type="number"
                            step="0.10"
                            value={p.defaultPriceMYR}
                            onChange={(e) => {
                              const val = parseFloat(e.target.value);
                              handleUpdateProduct(p.id, {
                                defaultPriceMYR: isNaN(val) ? 49.9 : val,
                                variants: [
                                  {
                                    size: '30ml Extrait de Parfum',
                                    priceMYR: isNaN(val) ? 49.9 : val,
                                    originalPriceMYR: p.originalPriceMYR,
                                  },
                                ],
                              });
                            }}
                            className="w-full bg-stone-900 border border-stone-800 rounded px-2.5 py-1.5 text-stone-200 font-mono text-xs"
                          />
                        </div>
                      </div>

                      {/* Original Price */}
                      <div className="sm:col-span-4">
                        <label className="text-[10px] uppercase tracking-wider text-stone-400 block mb-1">
                          Harga Asal / Normal (MYR):
                        </label>
                        <div className="flex items-center">
                          <span className="text-stone-500 font-mono text-xs mr-1">RM</span>
                          <input
                            type="number"
                            step="0.10"
                            value={p.originalPriceMYR ?? 89.9}
                            onChange={(e) => {
                              const val = parseFloat(e.target.value);
                              handleUpdateProduct(p.id, {
                                originalPriceMYR: isNaN(val) ? 89.9 : val,
                                variants: [
                                  {
                                    size: '30ml Extrait de Parfum',
                                    priceMYR: p.defaultPriceMYR,
                                    originalPriceMYR: isNaN(val) ? 89.9 : val,
                                  },
                                ],
                              });
                            }}
                            className="w-full bg-stone-900 border border-stone-800 rounded px-2.5 py-1.5 text-stone-200 font-mono text-xs"
                          />
                        </div>
                      </div>

                      {/* Category */}
                      <div className="sm:col-span-4">
                        <label className="text-[10px] uppercase tracking-wider text-stone-400 block mb-1">
                          Kategori:
                        </label>
                        <select
                          value={p.category}
                          onChange={(e) =>
                            handleUpdateProduct(p.id, {
                              category: e.target.value as FragranceCategory,
                            })
                          }
                          className="w-full bg-stone-900 border border-stone-800 rounded px-2.5 py-1.5 text-stone-200 text-xs"
                        >
                          <option value="Masculine">Masculine</option>
                          <option value="Feminine">Feminine</option>
                          <option value="Unisex">Unisex</option>
                        </select>
                      </div>

                      {/* Olfactive Family */}
                      <div className="sm:col-span-8">
                        <label className="text-[10px] uppercase tracking-wider text-stone-400 block mb-1">
                          Keluarga Bau (Olfactive Family):
                        </label>
                        <input
                          type="text"
                          value={p.olfactiveFamily}
                          onChange={(e) =>
                            handleUpdateProduct(p.id, { olfactiveFamily: e.target.value })
                          }
                          className="w-full bg-stone-900 border border-stone-800 rounded px-2.5 py-1.5 text-stone-200 text-xs"
                        />
                      </div>

                      {/* Description */}
                      <div className="sm:col-span-12">
                        <label className="text-[10px] uppercase tracking-wider text-stone-400 block mb-1">
                          Penerangan Produk:
                        </label>
                        <textarea
                          rows={2}
                          value={p.description}
                          onChange={(e) =>
                            handleUpdateProduct(p.id, { description: e.target.value })
                          }
                          className="w-full bg-stone-900 border border-stone-800 rounded px-2.5 py-1.5 text-stone-200 text-xs"
                        />
                      </div>

                      {/* Image Upload / URL */}
                      <div className="sm:col-span-12 p-3 bg-stone-900/40 border border-stone-800/80 rounded flex flex-col sm:flex-row items-center gap-3">
                        {p.customImageUrl && (
                          <div className="w-14 h-14 bg-black/60 rounded border border-stone-700 shrink-0 overflow-hidden flex items-center justify-center">
                            <img
                              src={p.customImageUrl}
                              alt={p.name}
                              className="w-full h-full object-contain"
                            />
                          </div>
                        )}
                        <div className="flex-1 w-full">
                          <label className="text-[10px] uppercase tracking-wider text-stone-400 block mb-1">
                            Gambar Produk (Muat Naik Fail atau Pautan URL):
                          </label>
                          <div className="flex flex-col sm:flex-row gap-2">
                            <input
                              type="text"
                              value={p.customImageUrl || ''}
                              onChange={(e) =>
                                handleUpdateProduct(p.id, {
                                  customImageUrl: e.target.value.trim() || null,
                                })
                              }
                              placeholder="Pautan URL atau fail /assets/..."
                              className="flex-1 bg-stone-900 border border-stone-800 rounded px-2.5 py-1.5 text-stone-200 text-xs font-mono"
                            />
                            <label className="px-3 py-1.5 bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs rounded cursor-pointer flex items-center justify-center gap-1.5 shrink-0">
                              <Upload className="w-3.5 h-3.5 text-amber-400" />
                              <span>Pilih Gambar</span>
                              <input
                                type="file"
                                accept="image/*"
                                className="hidden"
                                onChange={(e) =>
                                  handleFileUpload(e, (dataUrl) =>
                                    handleUpdateProduct(p.id, { customImageUrl: dataUrl })
                                  )
                                }
                              />
                            </label>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* TAB 2: ADD NEW PRODUCT */}
            {activeTab === 'add' && (
              <form onSubmit={handleAddNewProduct} className="p-4 bg-stone-950/70 border border-stone-800 rounded-sm space-y-4">
                <span className="font-mono text-amber-300 uppercase tracking-wider block flex items-center gap-1.5">
                  <Plus className="w-3.5 h-3.5" /> Borang Tambah Wangian Baru
                </span>

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                  <div className="sm:col-span-6">
                    <label className="text-stone-300 block mb-1">Nama Wangian *</label>
                    <input
                      type="text"
                      value={newProductName}
                      onChange={(e) => setNewProductName(e.target.value)}
                      placeholder="Contoh: Velvet Amber"
                      className="w-full bg-stone-900 border border-stone-800 rounded px-2.5 py-1.5 text-stone-200 text-xs"
                      required
                    />
                  </div>

                  <div className="sm:col-span-6">
                    <label className="text-stone-300 block mb-1">Kategori *</label>
                    <select
                      value={newProductCategory}
                      onChange={(e) => setNewProductCategory(e.target.value as FragranceCategory)}
                      className="w-full bg-stone-900 border border-stone-800 rounded px-2.5 py-1.5 text-stone-200 text-xs"
                    >
                      <option value="Masculine">Masculine</option>
                      <option value="Feminine">Feminine</option>
                      <option value="Unisex">Unisex</option>
                    </select>
                  </div>

                  <div className="sm:col-span-6">
                    <label className="text-stone-300 block mb-1">Harga Promosi (RM) *</label>
                    <input
                      type="number"
                      step="0.10"
                      value={newProductPrice}
                      onChange={(e) => setNewProductPrice(e.target.value)}
                      className="w-full bg-stone-900 border border-stone-800 rounded px-2.5 py-1.5 text-stone-200 text-xs font-mono"
                      required
                    />
                  </div>

                  <div className="sm:col-span-6">
                    <label className="text-stone-300 block mb-1">Harga Asal (RM) *</label>
                    <input
                      type="number"
                      step="0.10"
                      value={newProductOrigPrice}
                      onChange={(e) => setNewProductOrigPrice(e.target.value)}
                      className="w-full bg-stone-900 border border-stone-800 rounded px-2.5 py-1.5 text-stone-200 text-xs font-mono"
                      required
                    />
                  </div>

                  <div className="sm:col-span-12">
                    <label className="text-stone-300 block mb-1">Keluarga Bau (Olfactive Family)</label>
                    <input
                      type="text"
                      value={newProductFamily}
                      onChange={(e) => setNewProductFamily(e.target.value)}
                      placeholder="Contoh: Warm Spicy Amber Woods"
                      className="w-full bg-stone-900 border border-stone-800 rounded px-2.5 py-1.5 text-stone-200 text-xs"
                    />
                  </div>

                  <div className="sm:col-span-12">
                    <label className="text-stone-300 block mb-1">Tagline Ringkas</label>
                    <input
                      type="text"
                      value={newProductTagline}
                      onChange={(e) => setNewProductTagline(e.target.value)}
                      placeholder="Contoh: A commanding presence distilled for evening galas."
                      className="w-full bg-stone-900 border border-stone-800 rounded px-2.5 py-1.5 text-stone-200 text-xs"
                    />
                  </div>

                  <div className="sm:col-span-12">
                    <label className="text-stone-300 block mb-1">Penerangan Produk</label>
                    <textarea
                      rows={2}
                      value={newProductDesc}
                      onChange={(e) => setNewProductDesc(e.target.value)}
                      placeholder="Penerangan penuh karakter wangian..."
                      className="w-full bg-stone-900 border border-stone-800 rounded px-2.5 py-1.5 text-stone-200 text-xs"
                    />
                  </div>

                  {/* Notes */}
                  <div className="sm:col-span-4">
                    <label className="text-stone-300 block mb-1">Top Notes (asingkan koma)</label>
                    <input
                      type="text"
                      value={newProductTopNotes}
                      onChange={(e) => setNewProductTopNotes(e.target.value)}
                      placeholder="Bergamot, Cardamom"
                      className="w-full bg-stone-900 border border-stone-800 rounded px-2.5 py-1.5 text-stone-200 text-xs"
                    />
                  </div>
                  <div className="sm:col-span-4">
                    <label className="text-stone-300 block mb-1">Heart Notes (asingkan koma)</label>
                    <input
                      type="text"
                      value={newProductHeartNotes}
                      onChange={(e) => setNewProductHeartNotes(e.target.value)}
                      placeholder="Rose, Amber, Iris"
                      className="w-full bg-stone-900 border border-stone-800 rounded px-2.5 py-1.5 text-stone-200 text-xs"
                    />
                  </div>
                  <div className="sm:col-span-4">
                    <label className="text-stone-300 block mb-1">Base Notes (asingkan koma)</label>
                    <input
                      type="text"
                      value={newProductBaseNotes}
                      onChange={(e) => setNewProductBaseNotes(e.target.value)}
                      placeholder="Oud, Musk, Sandalwood"
                      className="w-full bg-stone-900 border border-stone-800 rounded px-2.5 py-1.5 text-stone-200 text-xs"
                    />
                  </div>

                  {/* Image Upload for New Product */}
                  <div className="sm:col-span-12 p-3 bg-stone-900/60 border border-stone-800 rounded flex flex-col sm:flex-row items-center gap-3">
                    {newProductImage && (
                      <div className="w-14 h-14 bg-black/60 rounded border border-stone-700 shrink-0 overflow-hidden flex items-center justify-center">
                        <img
                          src={newProductImage}
                          alt="Preview"
                          className="w-full h-full object-contain"
                        />
                      </div>
                    )}
                    <div className="flex-1 w-full">
                      <label className="text-stone-300 block mb-1">Muat Naik Gambar Botol:</label>
                      <div className="flex flex-col sm:flex-row gap-2">
                        <input
                          type="text"
                          value={newProductImage}
                          onChange={(e) => setNewProductImage(e.target.value)}
                          placeholder="Pautan URL atau muat naik fail..."
                          className="flex-1 bg-stone-900 border border-stone-800 rounded px-2.5 py-1.5 text-stone-200 text-xs font-mono"
                        />
                        <label className="px-3 py-1.5 bg-amber-400 hover:bg-amber-300 text-stone-950 font-medium text-xs rounded cursor-pointer flex items-center justify-center gap-1.5 shrink-0">
                          <Upload className="w-3.5 h-3.5" />
                          <span>Pilih Fail</span>
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) => handleFileUpload(e, setNewProductImage)}
                          />
                        </label>
                      </div>
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  className="px-6 py-2.5 bg-amber-400 hover:bg-amber-300 text-stone-950 font-medium text-xs tracking-wider uppercase rounded-sm flex items-center gap-1.5 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Tambah ke Katalog Sekarang</span>
                </button>
              </form>
            )}

            {/* TAB 3: GENERAL SETTINGS */}
            {activeTab === 'general' && (
              <div className="p-4 bg-stone-950/70 border border-stone-800 rounded-sm space-y-4">
                <span className="font-mono text-amber-300 uppercase tracking-wider block flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5" /> Maklumat Rasmi Perniagaan & WhatsApp
                </span>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-stone-300 block mb-1 font-medium">
                      Nombor WhatsApp Pelanggan (Auto-Direct):
                    </label>
                    <input
                      type="text"
                      value={localConfig.whatsappNumber}
                      onChange={(e) =>
                        setLocalConfig({ ...localConfig, whatsappNumber: e.target.value })
                      }
                      placeholder="601153604570"
                      className="w-full bg-stone-900 border border-stone-800 rounded px-3 py-2 text-stone-200 font-mono text-xs focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-amber-400"
                    />
                    <span className="text-[10px] text-stone-500 mt-0.5 block">
                      Standard Malaysia (+60). Semua butang WhatsApp akan terus buka nombor ini.
                    </span>
                  </div>

                  <div>
                    <label className="text-stone-300 block mb-1 font-medium">
                      Logo Rasmi (Pautan URL atau Muat Naik):
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={localConfig.logoUrl || ''}
                        onChange={(e) =>
                          setLocalConfig({ ...localConfig, logoUrl: e.target.value.trim() || null })
                        }
                        placeholder="/assets/logo.png"
                        className="flex-1 bg-stone-900 border border-stone-800 rounded px-3 py-2 text-stone-200 text-xs"
                      />
                      <label className="px-3 py-2 bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs rounded cursor-pointer flex items-center gap-1 shrink-0">
                        <Upload className="w-3.5 h-3.5 text-amber-400" />
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) =>
                            handleFileUpload(e, (dataUrl) =>
                              setLocalConfig({ ...localConfig, logoUrl: dataUrl })
                            )
                          }
                        />
                      </label>
                    </div>
                  </div>

                  <div>
                    <label className="text-stone-300 block mb-1 font-medium">
                      Emel Rasmi Khidmat Pelanggan:
                    </label>
                    <input
                      type="email"
                      value={localConfig.officialEmail}
                      onChange={(e) =>
                        setLocalConfig({ ...localConfig, officialEmail: e.target.value })
                      }
                      className="w-full bg-stone-900 border border-stone-800 rounded px-3 py-2 text-stone-200 text-xs"
                    />
                  </div>

                  <div>
                    <label className="text-stone-300 block mb-1 font-medium">
                      Syarikat Induk:
                    </label>
                    <input
                      type="text"
                      value={localConfig.parentCompany}
                      onChange={(e) =>
                        setLocalConfig({ ...localConfig, parentCompany: e.target.value })
                      }
                      className="w-full bg-stone-900 border border-stone-800 rounded px-3 py-2 text-stone-200 text-xs"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Modal Footer Actions */}
        {isAuthenticated && (
          <div className="pt-4 border-t border-stone-800 flex items-center justify-between">
            <button
              onClick={onResetDefaults}
              className="flex items-center gap-1.5 text-xs text-stone-500 hover:text-stone-300 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Kembalikan Tetapan Asal</span>
            </button>

            <div className="flex items-center gap-3">
              <button
                onClick={onClose}
                className="px-4 py-2 border border-stone-800 text-stone-400 hover:text-stone-200 text-xs uppercase tracking-wider rounded-sm cursor-pointer"
              >
                Tutup
              </button>
              <button
                onClick={handleSave}
                className="px-6 py-2 bg-amber-400 hover:bg-amber-300 text-stone-950 font-medium text-xs tracking-wider uppercase rounded-sm transition-colors flex items-center gap-1.5 cursor-pointer shadow-lg shadow-amber-950/40"
              >
                {savedToast ? <Check className="w-3.5 h-3.5" /> : null}
                <span>{savedToast ? 'Tersimpan!' : 'Simpan Semua Perubahan'}</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
