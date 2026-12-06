import test from 'node:test';
import assert from 'node:assert/strict';
import {
  cleanMalaysianPhoneNumber,
  buildDirectOrderWhatsAppUrl,
  buildCartOrderWhatsAppUrl,
} from './whatsapp.ts';
import { formatPriceMYR, formatSavingsMYR } from './formatters.ts';
import { matchFragranceSlug } from './fragranceMatcher.ts';

test('cleanMalaysianPhoneNumber handles local and international formats correctly', () => {
  assert.equal(cleanMalaysianPhoneNumber('+601153604570'), '601153604570');
  assert.equal(cleanMalaysianPhoneNumber('011-5360 4570'), '601153604570');
  assert.equal(cleanMalaysianPhoneNumber('+60 19-876 5432'), '60198765432');
  assert.equal(cleanMalaysianPhoneNumber(''), '601153604570');
});

test('buildDirectOrderWhatsAppUrl creates detailed, formatted WhatsApp order with quantity and total', () => {
  const url = buildDirectOrderWhatsAppUrl('601153604570', {
    productName: 'Ice Nova',
    category: 'Masculine',
    size: '30ml Extrait de Parfum',
    quantity: 2,
    unitPriceMYR: 49.99,
    originalPriceMYR: 89.90,
    lang: 'bm',
  });

  assert.ok(url.startsWith('https://wa.me/601153604570?text='));
  assert.ok(url.includes(encodeURIComponent('Ice Nova')));
  assert.ok(url.includes(encodeURIComponent('2 unit')));
  assert.ok(url.includes(encodeURIComponent('RM 99.98')));
  assert.ok(url.includes(encodeURIComponent('Puncak Alam')));
});

test('buildCartOrderWhatsAppUrl includes all items and delivery destination', () => {
  const url = buildCartOrderWhatsAppUrl(
    '601153604570',
    [
      { name: 'Ice Nova', size: '30ml', quantity: 1, priceText: 'RM 49.99' },
      { name: 'Royal Musc', size: '30ml', quantity: 2, priceText: 'RM 49.99' },
    ],
    'Selangor (Puncak Alam)'
  );

  assert.ok(url.startsWith('https://wa.me/601153604570?text='));
  assert.ok(url.includes(encodeURIComponent('*Ice Nova* (30ml) × 1')));
  assert.ok(url.includes(encodeURIComponent('*Royal Musc* (30ml) × 2')));
  assert.ok(url.includes(encodeURIComponent('Selangor (Puncak Alam)')));
});

test('formatPriceMYR properly handles numbers and promotional savings', () => {
  assert.equal(formatPriceMYR(49.99), 'RM 49.99');
  assert.equal(formatPriceMYR(89.90), 'RM 89.90');
  assert.equal(formatSavingsMYR(89.90, 49.99), 'Save RM 39.91 (44% OFF)');
});

test('matchFragranceSlug matches quiz answers accurately between the 2 creations', () => {
  assert.equal(matchFragranceSlug({ personality: 'fresh-magnetic' }), 'ice-nova');
  assert.equal(matchFragranceSlug({ personality: 'soft-alluring' }), 'royal-musc');
  assert.equal(matchFragranceSlug({ personality: 'bold-commanding' }), 'ice-nova');
  assert.equal(matchFragranceSlug({}), 'royal-musc');
});
