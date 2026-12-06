/**
 * WhatsApp integration utilities for FGPerfume Malaysia (+60)
 */

export function cleanMalaysianPhoneNumber(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  if (!digits) return '601153604570'; // fallback to official FGPerfume concierge

  if (digits.startsWith('0')) {
    return '60' + digits.slice(1);
  }
  if (digits.startsWith('60')) {
    return digits;
  }
  return '60' + digits;
}

export interface DirectOrderPayload {
  productName: string;
  category: string;
  size: string;
  quantity: number;
  unitPriceMYR: number;
  originalPriceMYR?: number;
  lang?: 'en' | 'bm';
}

export function buildDirectOrderWhatsAppUrl(
  phoneNumber: string,
  payload: DirectOrderPayload
): string {
  const cleanPhone = cleanMalaysianPhoneNumber(phoneNumber);
  const isBM = payload.lang === 'bm';
  const totalMYR = (payload.unitPriceMYR * payload.quantity).toFixed(2);
  const unitMYR = payload.unitPriceMYR.toFixed(2);
  const origMYR = payload.originalPriceMYR ? payload.originalPriceMYR.toFixed(2) : '89.90';

  if (isBM) {
    const message = [
      `*PESANAN RASMI FGPERFUME MALAYSIA* 🇲🇾`,
      `Salam Concierge FGPerfume, saya ingin membuat pesanan promosi rasmi seperti berikut:`,
      ``,
      `*Butiran Wangian:*`,
      `• Produk: *${payload.productName}* (${payload.category})`,
      `• Saiz: *${payload.size}* (Kotak Hadiah Eksklusif Disertakan)`,
      `• Harga Promosi: *RM ${unitMYR}* / botol _(Harga Asal: RM ${origMYR})_`,
      `• Kuantiti: *${payload.quantity} unit*`,
      `• Jumlah Pesanan: *RM ${totalMYR}*`,
      ``,
      `*Pakej Istimewa:*`,
      `✓ Promosi Pelancaran Sah Sehingga 31 Januari 2027`,
      `✓ Jaminan Asli FG Universal Empire (Puncak Alam, Selangor)`,
      ``,
      `*Maklumat Penghantaran:*`,
      `Nama Penerima: `,
      `Alamat Lengkap: `,
      `No. Telefon: `,
      ``,
      `Sila kongsikan akaun pembayaran (FPX / DuitNow / Online Banking) untuk saya selesaikan tempahan ini. Terima kasih!`,
    ].join('\n');

    return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
  }

  // English Version (Default)
  const message = [
    `*OFFICIAL FGPERFUME ORDER INQUIRY* 🇲🇾`,
    `Hello FGPerfume Concierge, I would like to place an order for the launch promotion:`,
    ``,
    `*Order Details:*`,
    `• Fragrance: *${payload.productName}* (${payload.category})`,
    `• Volume: *${payload.size}* (Includes Luxury Presentation Box)`,
    `• Promo Price: *RM ${unitMYR}* / bottle _(Standard: RM ${origMYR})_`,
    `• Quantity: *${payload.quantity} unit(s)*`,
    `• Total Investment: *RM ${totalMYR}*`,
    ``,
    `*Launch Privilege:*`,
    `✓ Launch Promotion Valid Until 31 January 2027`,
    `✓ 100% Genuine FG Universal Empire (Puncak Alam Atelier)`,
    ``,
    `*Delivery Details:*`,
    `Recipient Name: `,
    `Shipping Address: `,
    `Contact Number: `,
    ``,
    `Kindly provide payment details (FPX / DuitNow / Online Banking) to confirm dispatch. Thank you!`,
  ].join('\n');

  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

export function buildCartOrderWhatsAppUrl(
  phoneNumber: string,
  items: Array<{ name: string; size: string; quantity: number; priceText: string }>,
  deliveryState: string,
  lang: 'en' | 'bm' = 'en'
): string {
  const cleanPhone = cleanMalaysianPhoneNumber(phoneNumber);
  const isBM = lang === 'bm';

  if (isBM) {
    const itemsText = items
      .map(
        (item, idx) =>
          `${idx + 1}. *${item.name}* (${item.size}) × ${item.quantity} [${item.priceText}]`
      )
      .join('\n');

    const message = [
      `*PESANAN BEG CONCIERGE FGPERFUME* 🇲🇾`,
      `Salam FGPerfume Malaysia, saya ingin membuat pesanan bagi item berikut:`,
      ``,
      itemsText,
      ``,
      `*Destinasi Penghantaran:* ${deliveryState}, Malaysia`,
      ``,
      `*Maklumat Pelanggan:*`,
      `Nama: `,
      `Alamat Lengkap: `,
      `No. Telefon: `,
      ``,
      `Sila kongsikan nombor akaun dan invois untuk pembayaran. Terima kasih!`,
    ].join('\n');

    return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
  }

  const itemsText = items
    .map(
      (item, idx) =>
        `${idx + 1}. *${item.name}* (${item.size}) × ${item.quantity} [${item.priceText}]`
    )
    .join('\n');

  const message = [
    `*FGPERFUME CONCIERGE BAG ORDER* 🇲🇾`,
    `Hello FGPerfume Malaysia, I would like to confirm my order for:`,
    ``,
    itemsText,
    ``,
    `*Delivery Destination:* ${deliveryState}, Malaysia`,
    ``,
    `*Customer Details:*`,
    `Name: `,
    `Full Address: `,
    `Phone: `,
    ``,
    `Please provide invoice and payment instructions (FPX / DuitNow) to proceed. Thank you!`,
  ].join('\n');

  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

export function buildProductInquiryWhatsAppUrl(
  phoneNumber: string,
  payload: {
    productName: string;
    category: string;
    size?: string;
    quantity?: number;
    priceText?: string;
    deliveryLocation?: string;
    lang?: 'en' | 'bm';
  }
): string {
  return buildDirectOrderWhatsAppUrl(phoneNumber, {
    productName: payload.productName,
    category: payload.category,
    size: payload.size || '30ml Extrait de Parfum',
    quantity: payload.quantity || 1,
    unitPriceMYR: 49.99,
    originalPriceMYR: 89.9,
    lang: payload.lang || 'en',
  });
}
