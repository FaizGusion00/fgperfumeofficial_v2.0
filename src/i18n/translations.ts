export type Language = 'en' | 'bm';

export interface Translations {
  nav: {
    collection: string;
    story: string;
    guide: string;
    trust: string;
    contact: string;
    conciergeBag: string;
    brandPortal: string;
    backToCollection: string;
    share: string;
    copied: string;
  };
  hero: {
    kicker: string;
    headlinePart1: string;
    headlinePart2: string;
    description: string;
    promoTag: string;
    discoverCTA: string;
    storyCTA: string;
    proofDual: string;
    proofVolume: string;
    proofPackaging: string;
    cardBadge: string;
    inspectNote: string;
    scrollDown: string;
  };
  collection: {
    kicker: string;
    title: string;
    description: string;
    filterAll: string;
    filterMasculine: string;
    filterFeminine: string;
    bannerTitle: string;
    bannerSub: string;
    bannerExpiry: string;
    flaconSpecs: string;
    authenticNote: string;
    discoverBtn: string;
    orderWhatsApp: string;
    saveBadge: (savedAmount: number, pct: number) => string;
  };
  pdp: {
    flaconTitle: string;
    flaconSubtitle: string;
    promoBoxTitle: string;
    promoBoxExpiry: string;
    includesBox: string;
    sizeLabel: string;
    sizeValue: string;
    quantityLabel: string;
    whatsappOrderBtn: string;
    addToBagBtn: string;
    addedToBagBtn: string;
    fastCourier: string;
    authenticGuaranteed: string;
    pyramidTitle: string;
    pyramidSubtitle: string;
    topNotesTitle: string;
    topNotesTime: string;
    heartNotesTitle: string;
    heartNotesTime: string;
    baseNotesTitle: string;
    baseNotesTime: string;
    companionTitle: string;
    viewDetails: string;
  };
  story: {
    kicker: string;
    title: string;
    p1: string;
    p2: string;
    cta: string;
    manifestoKicker: string;
    quote: string;
    location: string;
    pillar1Title: string;
    pillar1Text: string;
    pillar2Title: string;
    pillar2Text: string;
    pillar3Title: string;
    pillar3Text: string;
    pillar4Title: string;
    pillar4Text: string;
  };
  guide: {
    kicker: string;
    title: string;
    description: string;
    step1Title: string;
    step2Title: string;
    matchKicker: string;
    discoverMatch: (name: string) => string;
    persona1Title: string;
    persona1Desc: string;
    persona2Title: string;
    persona2Desc: string;
    persona3Title: string;
    persona3Desc: string;
    persona4Title: string;
    persona4Desc: string;
    occasion1Title: string;
    occasion1Desc: string;
    occasion2Title: string;
    occasion2Desc: string;
    occasion3Title: string;
    occasion3Desc: string;
    occasion4Title: string;
    occasion4Desc: string;
  };
  campaign: {
    kicker: string;
    headlinePart1: string;
    headlinePart2: string;
    description: string;
    cta: string;
  };
  trust: {
    kicker: string;
    title: string;
    subtitle: string;
    deliveryTitle: string;
    deliveryDesc: string;
    deliveryTag: string;
    authTitle: string;
    authDesc: string;
    authTag: string;
    conciergeTitle: string;
    conciergeDesc: string;
    conciergeTag: string;
    packagingTitle: string;
    packagingDesc: string;
    packagingTag: string;
    footerNote: string;
  };
  cart: {
    title: string;
    emptyTitle: string;
    emptyDesc: string;
    exploreBtn: string;
    destinationLabel: string;
    subtotalLabel: string;
    checkoutBtn: string;
    conciergeNote: string;
    clearBtn: string;
  };
  footer: {
    brandDesc: string;
    whatsappBtn: string;
    suiteBtn: string;
    catalogTitle: string;
    quickLinksTitle: string;
    contactTitle: string;
    locationAddress: string;
    shippingInfo: string;
    authPolicy: string;
    privacyPolicy: string;
    termsPolicy: string;
    rightsReserved: string;
  };
}

export const TRANSLATIONS: Record<Language, Translations> = {
  en: {
    nav: {
      collection: 'The Collection',
      story: 'Our Story',
      guide: 'Fragrance Guide',
      trust: 'Craft & Trust',
      contact: 'Contact',
      conciergeBag: 'Bag',
      brandPortal: 'Brand Portal',
      backToCollection: 'Return to Collection',
      share: 'Share',
      copied: 'Link Copied',
    },
    hero: {
      kicker: 'FG Universal Empire · Haute Parfumerie Malaysia',
      headlinePart1: 'A Scent That Becomes',
      headlinePart2: 'Your Signature.',
      description:
        'Discover your signature fragrance with FGPerfume. Uncompromising craftsmanship meets accessible luxury—created for discerning individuals in Malaysia with formulations engineered for tropical longevity.',
      promoTag: 'Official Launch Offer: Only RM 49.99 (Standard RM 89.90). Valid until 31 January 2027.',
      discoverCTA: 'Discover The Duology',
      storyCTA: 'Our Philosophy',
      proofDual: 'Two Signature Pillars',
      proofVolume: '30ml Extrait de Parfum',
      proofPackaging: 'Luxury Rigid Presentation Box',
      cardBadge: 'Signature Duology',
      inspectNote: 'Select any creation to inspect olfactory notes & concierge order',
      scrollDown: 'Scroll to Explore',
    },
    collection: {
      kicker: 'Official Duology Catalog · 30ml Extrait',
      title: 'The Signature Duology',
      description:
        'Two distinct olfactory masterworks formulated with precious essences. Each presented in a heavyweight 30ml flacon accompanied by a bespoke collector presentation box.',
      filterAll: 'Complete Duology',
      filterMasculine: 'Masculine · Ice Nova',
      filterFeminine: 'Feminine · Royal Musc',
      bannerTitle: 'Exclusive Launch Privilege: RM 49.99 Each',
      bannerSub: 'Standard retail RM 89.90. Save RM 39.91 on each 30ml bottle with luxury presentation gift box.',
      bannerExpiry: 'Valid Until 31 January 2027',
      flaconSpecs: 'Specification: 30ml Extrait de Parfum with Gift Box',
      authenticNote:
        'FG Universal Empire Authenticity: Formulated, tested, and sealed in Puncak Alam, Selangor with IFRA compliance.',
      discoverBtn: 'Discover',
      orderWhatsApp: 'Order via WhatsApp',
      saveBadge: (saved, pct) => `Save RM ${saved.toFixed(2)} (${pct}% OFF)`,
    },
    pdp: {
      flaconTitle: 'FLACON & RIGID PRESENTATION BOX',
      flaconSubtitle: '30ML EXTRAIT · PUNCAK ALAM ATELIER',
      promoBoxTitle: 'Exclusive Launch Promotion',
      promoBoxExpiry: 'Valid Until End of January 2027',
      includesBox: 'Includes 30ml flacon & luxury gift box',
      sizeLabel: 'Official Volume & Presentation:',
      sizeValue: '30ml Extrait de Parfum + Collector Box',
      quantityLabel: 'Quantity:',
      whatsappOrderBtn: 'Order Launch Promo RM 49.99 on WhatsApp',
      addToBagBtn: 'Add to Bag',
      addedToBagBtn: 'Added to Bag ✓',
      fastCourier: 'Express dispatch from Puncak Alam across Peninsular & East Malaysia',
      authenticGuaranteed: '100% Genuine formulation under FG Universal Empire warranty',
      pyramidTitle: 'Olfactory Architecture',
      pyramidSubtitle: 'High Extrait concentration layered for nuanced evolution on skin.',
      topNotesTitle: 'Initial Aura',
      topNotesTime: 'Top Nuances (0 – 30 mins)',
      heartNotesTitle: 'Signature Core',
      heartNotesTime: 'Heart Nuances (30 mins – 4 hrs)',
      baseNotesTitle: 'Enduring Sillage',
      baseNotesTime: 'Base Nuances (4 – 12+ hrs)',
      companionTitle: 'Explore The Companion Creation',
      viewDetails: 'View Details →',
    },
    story: {
      kicker: 'Maison Philosophy',
      title: 'Where Malaysian Refinement Meets World-Class Olfaction.',
      p1: 'Founded under FG Universal Empire and headquartered in Puncak Alam, Selangor, FGPerfume was created with a clear conviction: exceptional luxury fragrances should be an attainable daily ritual, not an unreachable luxury.',
      p2: 'Every drop is blended from high-grade raw aromatics, designed to blossom cleanly on pulse points in tropical climates without cloying or fading prematurely.',
      cta: 'Explore The Duology',
      manifestoKicker: 'Manifesto · FG Universal Empire',
      quote:
        '“True luxury is not defined by exorbitant advertising markup. It is rooted in the depth of the accord, the weight of the glass, and the quiet assurance it instills in the wearer.”',
      location: 'Puncak Alam, Selangor · Malaysia',
      pillar1Title: 'Accessible Haute Luxury',
      pillar1Text:
        'We bypass artificial luxury markups to deliver opulent scent concentrations directly into every flacon.',
      pillar2Title: 'Tropical Climate Engineered',
      pillar2Text:
        'Formulated specifically to endure Malaysia’s heat and humidity with clean, lasting sillage.',
      pillar3Title: 'FG Universal Empire Integrity',
      pillar3Text:
        'Sealed under rigorous quality standards in Selangor, guaranteeing genuine batch integrity.',
      pillar4Title: 'Indelible Personal Signature',
      pillar4Text:
        'An evocative invisible signature that commands presence and leaves lasting impressions.',
    },
    guide: {
      kicker: 'Olfactory Concierge',
      title: 'Discover Your Signature Match',
      description:
        'Select your personal presence and primary setting to reveal whether Ice Nova or Royal Musc is your quintessential olfactive match.',
      step1Title: '01. Your Desired Olfactive Aura',
      step2Title: '02. Primary Occasion & Setting',
      matchKicker: 'Your Quintessential Match',
      discoverMatch: (name) => `Discover ${name} (RM 49.99)`,
      persona1Title: 'Crisp & Magnetic (Masculine)',
      persona1Desc: 'Invigorating sub-zero clarity, aromatic woods, sharp modern charisma.',
      persona2Title: 'Soft & Alluring (Feminine)',
      persona2Desc: 'Velvety white musk, powdery iris, intimate radiant warmth.',
      persona3Title: 'Bold & Commanding (Masculine)',
      persona3Desc: 'Nocturnal smoked woods, cedarwood, deep executive authority.',
      persona4Title: 'Graceful & Luminous (Feminine)',
      persona4Desc: 'Petal dew accords, delicate damask rose, creamy sandalwood base.',
      occasion1Title: 'Daily Office & Executive Daytime',
      occasion1Desc: 'Refined freshness that stays composed and crisp throughout the working day.',
      occasion2Title: 'Intimate Evenings & Romance',
      occasion2Desc: 'Skin-scent elegance that draws people in with warmth and memory.',
      occasion3Title: 'Formal Galas & Celebrations',
      occasion3Desc: 'Commanding olfactory presence designed for memorable evening occasions.',
      occasion4Title: 'Weekend Leisure & Coastal Escapes',
      occasion4Desc: 'Effortless luxury that feels light, relaxed, and distinctive.',
    },
    campaign: {
      kicker: 'FGPerfume Campaign · Puncak Alam Atelier',
      headlinePart1: 'Memory Is Fragile.',
      headlinePart2: 'Scent Is Indelible.',
      description:
        'Distilled with exceptional Extrait concentration to resonate through the heat, rain, and nocturnal elegance of Malaysia. Crafted without compromise under FG Universal Empire.',
      cta: 'Explore The 30ml Duology',
    },
    trust: {
      kicker: 'Standards & Fulfillment',
      title: 'Client Assurance & Puncak Alam Fulfillment',
      subtitle: 'Verified standards serving discerning perfume enthusiasts across Malaysia.',
      deliveryTitle: 'Nationwide Courier Dispatch',
      deliveryDesc:
        'Daily express shipments from our Puncak Alam fulfillment hub to Peninsular Malaysia (2–4 days) and East Malaysia (4–7 days).',
      deliveryTag: 'Direct from Puncak Alam',
      authTitle: 'Authentic FG Guarantee',
      authDesc:
        '100% genuine formulation sealed under FG Universal Empire supervision with IFRA compliance.',
      authTag: 'FG Universal Empire',
      conciergeTitle: 'WhatsApp Concierge',
      conciergeDesc:
        'Direct consultation, gifting inquiries, and instant order confirmations via +60 11-5360 4570.',
      conciergeTag: 'Personal Concierge',
      packagingTitle: 'Rigid Collector Box',
      packagingDesc:
        'Every 30ml flacon is encased in custom foam-insulated luxury gift packaging for flawless transit.',
      packagingTag: 'Collector Presentation',
      footerNote:
        'Distributed by FG Universal Empire · Puncak Alam, 42300 Bandar Puncak Alam, Selangor Darul Ehsan, Malaysia.',
    },
    cart: {
      title: 'Concierge Bag',
      emptyTitle: 'Your bag is empty.',
      emptyDesc: 'Select Ice Nova or Royal Musc to reserve with our promotional pricing.',
      exploreBtn: 'Explore The Duology',
      destinationLabel: 'Malaysian Delivery Destination:',
      subtotalLabel: 'Estimated Total:',
      checkoutBtn: 'Submit Order via WhatsApp',
      conciergeNote: 'Direct Malaysian Concierge (+60 11-5360 4570)',
      clearBtn: 'Clear Bag',
    },
    footer: {
      brandDesc:
        'Haute perfumerie crafted under FG Universal Empire in Puncak Alam, Selangor. Delivering world-class olfactory sophistication with accessible Malaysian luxury.',
      whatsappBtn: 'WhatsApp Concierge',
      suiteBtn: 'Settings',
      catalogTitle: 'Signature Duology (30ml)',
      quickLinksTitle: 'Navigation',
      contactTitle: 'Atelier Contact',
      locationAddress: 'Puncak Alam, Selangor, Malaysia',
      shippingInfo: 'Delivery & Shipping Info',
      authPolicy: 'FG Authenticity Guarantee',
      privacyPolicy: 'Privacy Policy',
      termsPolicy: 'Terms & Conditions',
      rightsReserved: 'All rights reserved.',
    },
  },
  bm: {
    nav: {
      collection: 'Koleksi Wangian',
      story: 'Kisah Kami',
      guide: 'Panduan Bau',
      trust: 'Kualiti & Jaminan',
      contact: 'Hubungi',
      conciergeBag: 'Beg',
      brandPortal: 'Portal Jenama',
      backToCollection: 'Kembali ke Koleksi',
      share: 'Kongsi',
      copied: 'Pautan Disalin',
    },
    hero: {
      kicker: 'FG Universal Empire · Haute Parfumerie Malaysia',
      headlinePart1: 'Aroma Yang Menjadi',
      headlinePart2: 'Tandatangan Diri Anda.',
      description:
        'Temui keharuman tandatangan dengan FGPerfume. Pertemuan ketukangan unggul dan kemewahan mampu milik—dua ciptaan istimewa yang diformulasi khas untuk ketahanan cuaca tropika Malaysia.',
      promoTag: 'Promosi Pelancaran Rasmi: Hanya RM 49.99 (Harga Asal RM 89.90). Sah hingga 31 Januari 2027.',
      discoverCTA: 'Lihat Dua Ciptaan',
      storyCTA: 'Falsafah Jenama',
      proofDual: 'Dua Ciptaan Utama',
      proofVolume: '30ml Extrait de Parfum',
      proofPackaging: 'Kotak Hadiah Eksklusif',
      cardBadge: 'Koleksi Tandatangan',
      inspectNote: 'Pilih wangian untuk melihat piramid nota & tempahan rasmi',
      scrollDown: 'Skrol ke Bawah',
    },
    collection: {
      kicker: 'Koleksi Rasmi Dua Wangian · 30ml Extrait',
      title: 'Dua Ciptaan Utama',
      description:
        'Dua karya seni olfaktori yang diadun teliti dengan pati wangian bermutu tinggi. Setiap satu didatangkan dalam botol kaca 30ml bersama kotak hadiah tegar eksklusif.',
      filterAll: 'Semua Koleksi',
      filterMasculine: 'Masculine · Ice Nova',
      filterFeminine: 'Feminine · Royal Musc',
      bannerTitle: 'Tawaran Pelancaran Istimewa: RM 49.99 Sahaja',
      bannerSub: 'Harga asal RM 89.90. Jimat RM 39.91 untuk setiap botol 30ml berserta kotak eksklusif.',
      bannerExpiry: 'Sah Sehingga 31 Januari 2027',
      flaconSpecs: 'Spesifikasi: 30ml Extrait de Parfum bersama Kotak Hadiah',
      authenticNote:
        'Jaminan Ketulenan FG Universal Empire: Dihasilkan, diuji, dan dimeterai di Puncak Alam, Selangor mengikut piawaian IFRA.',
      discoverBtn: 'Lihat Butiran',
      orderWhatsApp: 'Pesan via WhatsApp',
      saveBadge: (saved, pct) => `Jimat RM ${saved.toFixed(2)} (${pct}% OFF)`,
    },
    pdp: {
      flaconTitle: 'BOTOL KACA MEWAH & KOTAK HADIAH TEGAR',
      flaconSubtitle: '30ML EXTRAIT · ATELIER PUNCAK ALAM',
      promoBoxTitle: 'Promosi Pelancaran Khas',
      promoBoxExpiry: 'Sah Sehingga Akhir Januari 2027',
      includesBox: 'Termasuk botol 30ml & kotak hadiah eksklusif',
      sizeLabel: 'Saiz & Pembungkusan Rasmi:',
      sizeValue: '30ml Extrait de Parfum + Kotak Premium',
      quantityLabel: 'Kuantiti:',
      whatsappOrderBtn: 'Pesan Promosi RM 49.99 via WhatsApp',
      addToBagBtn: 'Tambah ke Beg',
      addedToBagBtn: 'Ditambah ke Beg ✓',
      fastCourier: 'Penghantaran pantas dari Puncak Alam ke seluruh Semenanjung, Sabah & Sarawak',
      authenticGuaranteed: '100% Asli di bawah jaminan kualiti FG Universal Empire',
      pyramidTitle: 'Seni Olfaktori',
      pyramidSubtitle: 'Formulasi kepekatan Extrait de Parfum yang mekar secara berperingkat pada kulit.',
      topNotesTitle: 'Aura Permulaan',
      topNotesTime: 'Top Nuances (0 – 30 minit)',
      heartNotesTitle: 'Teras Karakter',
      heartNotesTime: 'Heart Nuances (30 minit – 4 jam)',
      baseNotesTitle: 'Jejak Menawan',
      baseNotesTime: 'Base Nuances (4 – 12+ jam)',
      companionTitle: 'Koleksi Pasangan',
      viewDetails: 'Lihat Butiran →',
    },
    story: {
      kicker: 'Falsafah Kami',
      title: 'Kemewahan Malaysia Bertaraf Antarabangsa.',
      p1: 'Diasaskan di bawah naungan FG Universal Empire dan berpusat di Puncak Alam, Selangor, FGPerfume lahir daripada keyakinan bahawa wangian mewah sepatutnya menjadi amalan harian yang mampu dinikmati, bukan kemewahan melampau.',
      p2: 'Setiap titisan diadun daripada pati aromatik terpilih, direka khusus agar kekal segar di titik nadi dalam cuaca tropika Malaysia tanpa rasa pening atau cepat pudar.',
      cta: 'Terokai Koleksi',
      manifestoKicker: 'Manifesto · FG Universal Empire',
      quote:
        '“Kemewahan sejati bukan terletak pada kos iklan yang melambung tinggi. Ia terpancar pada kehalusan adunan pati, kualiti botol kaca, dan keyakinan tenang yang dizahirkan kepada si pemakai.”',
      location: 'Puncak Alam, Selangor · Malaysia',
      pillar1Title: 'Mewah Mampu Milik',
      pillar1Text:
        'Kami menghapuskan kos orang tengah untuk menyalurkan kepekatan pati wangian maksimum ke dalam setiap botol.',
      pillar2Title: 'Ketahanan Cuaca Tropika',
      pillar2Text:
        'Diformulasi khas agar kekal wangi dan tahan lama dalam cuaca panas dan lembap Malaysia.',
      pillar3Title: 'Integriti FG Universal Empire',
      pillar3Text:
        'Dimeterai mengikut piawaian ketat di Selangor bagi menjamin ketulenan setiap kelompok wangian.',
      pillar4Title: 'Tandatangan Memori',
      pillar4Text:
        'Aroma tidak kelihatan yang meninggalkan kesan berpanjangan dan membina keyakinan diri.',
    },
    guide: {
      kicker: 'Panduan Wangian',
      title: 'Pilih Wangian Sempurna Anda',
      description:
        'Pilih gaya penampilan dan suasana penggunaan harian anda untuk mengetahui sama ada Ice Nova atau Royal Musc yang paling serasi.',
      step1Title: '01. Karakter & Aura Idaman',
      step2Title: '02. Waktu & Suasana Penggunaan',
      matchKicker: 'Padanan Ideal Anda',
      discoverMatch: (name) => `Lihat ${name} (RM 49.99)`,
      persona1Title: 'Segar & Berkarisma (Masculine)',
      persona1Desc: 'Kejelasan aroma dingin, kayu aromatik, dan karisma moden.',
      persona2Title: 'Sensual & Memikat (Feminine)',
      persona2Desc: 'Kelembutan velvet white musk, flora mewah, dan keanggunan intim.',
      persona3Title: 'Tegas & Berkeyakinan (Masculine)',
      persona3Desc: 'Aura pemimpin berani dengan sentuhan mineral amber dan cedarwood.',
      persona4Title: 'Anggun & Berseri (Feminine)',
      persona4Desc: 'Petal dew accords, damask rose halus, dan sentuhan sandalwood berkrim.',
      occasion1Title: 'Penggunaan Harian & Pejabat',
      occasion1Desc: 'Kekal segar dan berkarisma sepanjang hari dalam iklim tropika.',
      occasion2Title: 'Makan Malam Romantik & Acara Intim',
      occasion2Desc: 'Aura dekat yang meninggalkan memori manis dan mendalam.',
      occasion3Title: 'Majlis Formal & Malam Gemilang',
      occasion3Desc: 'Impak kehadiran yang memukau dan dihormati ramai.',
      occasion4Title: 'Santai Hujung Minggu & Percutian',
      occasion4Desc: 'Sensasi relaks, tenang, dan sentiasa wangi mempesona.',
    },
    campaign: {
      kicker: 'Kempen FGPerfume · Atelier Puncak Alam',
      headlinePart1: 'Memori Boleh Pudar.',
      headlinePart2: 'Aroma Kekal Abadi.',
      description:
        'Diadun dengan kepekatan Extrait de Parfum luar biasa agar terus mekar merentasi bahang siang dan kesejukan malam Malaysia. Dihasilkan tanpa kompromi di bawah FG Universal Empire.',
      cta: 'Terokai Dua Wangian 30ml',
    },
    trust: {
      kicker: 'Piawaian & Penghantaran',
      title: 'Jaminan Pelanggan & Pengedaran Puncak Alam',
      subtitle: 'Piawaian terbukti yang memenuhi citarasa pencinta wangian seluruh Malaysia.',
      deliveryTitle: 'Penghantaran Kurier Pantas',
      deliveryDesc:
        'Pengeposan harian dari pusat operasi kami di Puncak Alam ke seluruh Semenanjung (2–4 hari) dan Sabah/Sarawak (4–7 hari).',
      deliveryTag: 'Terus dari Puncak Alam',
      authTitle: 'Jaminan Asli FG Universal Empire',
      authDesc:
        '100% formulasi asli yang dimeterai rapi di bawah kawalan mutu FG Universal Empire berpandukan IFRA.',
      authTag: 'FG Universal Empire',
      conciergeTitle: 'Konsultasi WhatsApp',
      conciergeDesc:
        'Perkhidmatan mesra pelanggan untuk sebarang pertanyaan dan pengesahan pesanan terus di talian +60 11-5360 4570.',
      conciergeTag: 'Khidmat Pelanggan',
      packagingTitle: 'Kotak Hadiah Tegar Eksklusif',
      packagingDesc:
        'Setiap botol 30ml disertakan kotak hadiah tegar yang empuk dan selamat untuk perlindungan pos sempurna.',
      packagingTag: 'Kotak Eksklusif',
      footerNote:
        'Diedarkan oleh FG Universal Empire · Puncak Alam, 42300 Bandar Puncak Alam, Selangor Darul Ehsan, Malaysia.',
    },
    cart: {
      title: 'Beg Tempahan',
      emptyTitle: 'Beg anda masih kosong.',
      emptyDesc: 'Pilih Ice Nova atau Royal Musc untuk menikmati harga promosi pelancaran.',
      exploreBtn: 'Lihat Koleksi Wangian',
      destinationLabel: 'Destinasi Penghantaran Malaysia:',
      subtotalLabel: 'Jumlah Anggaran:',
      checkoutBtn: 'Hantar Pesanan via WhatsApp',
      conciergeNote: 'Talian Rasmi Puncak Alam (+60 11-5360 4570)',
      clearBtn: 'Kosongkan Beg',
    },
    footer: {
      brandDesc:
        'Jenama wangian mewah Malaysia di bawah FG Universal Empire, berpusat di Puncak Alam, Selangor. Mempersembahkan keharuman bertaraf dunia pada harga mampu milik.',
      whatsappBtn: 'WhatsApp Tempahan',
      suiteBtn: 'Tetapan',
      catalogTitle: 'Dua Wangian Utama (30ml)',
      quickLinksTitle: 'Pautan Pantas',
      contactTitle: 'Hubungi Atelier',
      locationAddress: 'Puncak Alam, Selangor, Malaysia',
      shippingInfo: 'Maklumat Penghantaran',
      authPolicy: 'Jaminan Ketulenan FG',
      privacyPolicy: 'Dasar Privasi',
      termsPolicy: 'Terma & Syarat',
      rightsReserved: 'Hak cipta terpelihara.',
    },
  },
};
