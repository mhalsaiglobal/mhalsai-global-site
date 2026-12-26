import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CORE_VALUES,
  ENQUIRY_STEPS,
  HERO_PILLS,
  OTHER_PRODUCTS,
  TURMERIC_BADGES,
  TYPICAL_PARAMETERS,
  buildInquiryEmailSubject,
  buildInquiryWhatsAppText,
  buildProductWhatsAppMessage,
  buildWhatsAppUrl,
  computeParallaxTransform,
  computeScrollProgress,
  isWeb3FormsPlaceholderKey,
  validateInquiryForm,
} from './exportLogic';

test('buildWhatsAppUrl targets +91 86001 90300 and encodes text', () => {
  const url = buildWhatsAppUrl('Hello Mhalsai Global');
  assert.equal(url, 'https://wa.me/918600190300?text=Hello%20Mhalsai%20Global');
});

test('buildProductWhatsAppMessage generates clean enquiry message without em-dashes', () => {
  const msg = buildProductWhatsAppMessage('Turmeric Powder');
  assert.ok(msg.includes('Turmeric Powder'));
  assert.ok(!msg.includes('—'));
});

test('buildInquiryWhatsAppText omits empty fields and preserves populated buyer details', () => {
  const text = buildInquiryWhatsAppText({
    name: 'Arjun',
    email: 'buyer@example.com',
    productInterest: 'Spice Blends',
    company: '',
  });
  assert.ok(text.includes('Name: Arjun'));
  assert.ok(text.includes('Product: Spice Blends'));
  assert.ok(!text.includes('Company:'));
  assert.ok(!text.includes('—'));
});

test('buildInquiryEmailSubject includes product and destination port cleanly', () => {
  assert.equal(
    buildInquiryEmailSubject('Turmeric Powder', 'Jebel Ali'),
    'Export Enquiry: Turmeric Powder - Jebel Ali'
  );
  assert.equal(
    buildInquiryEmailSubject('Spice Blends', ''),
    'Export Enquiry: Spice Blends'
  );
});

test('validateInquiryForm catches invalid email, short phone, and empty required fields', () => {
  const bad = validateInquiryForm({
    name: '',
    company: '',
    email: 'not-an-email',
    phone: '123',
    productInterest: 'Turmeric Powder',
    quantity: '',
    destinationPort: '',
    message: '',
  });
  assert.equal(bad.valid, false);
  assert.ok(bad.errors.name);
  assert.ok(bad.errors.email);
  assert.ok(bad.errors.phone);
  assert.ok(bad.errors.message);

  const good = validateInquiryForm({
    name: 'Aisha',
    company: 'Global Foods',
    email: 'aisha@globalfoods.com',
    phone: '+44 20 7946 0018',
    productInterest: 'Turmeric Powder',
    quantity: '500 kg trial',
    destinationPort: 'Felixstowe',
    message: 'Looking for bulk supply details.',
  });
  assert.equal(good.valid, true);
});

test('isWeb3FormsPlaceholderKey flags empty and placeholder keys', () => {
  assert.equal(isWeb3FormsPlaceholderKey(''), true);
  assert.equal(isWeb3FormsPlaceholderKey('YOUR_ACCESS_KEY_HERE'), true);
  assert.equal(isWeb3FormsPlaceholderKey('abc123-live-key'), false);
});

test('computeParallaxTransform clamps output within +/-45px drift and +/-5deg rotation', () => {
  const mid = computeParallaxTransform(0, 42, 4);
  assert.equal(mid.y, 0);
  assert.equal(mid.rotate, 0);

  const extreme = computeParallaxTransform(2, 60, 8);
  assert.equal(extreme.y, 45);
  assert.equal(extreme.rotate, 5);

  const neg = computeParallaxTransform(-1, 36, -3);
  assert.equal(neg.y, -36);
  assert.equal(neg.rotate, 3);
});

test('computeScrollProgress safely handles zero and out-of-range scroll', () => {
  assert.equal(computeScrollProgress(100, 0), 0);
  assert.equal(computeScrollProgress(-50, 1000), 0);
  assert.equal(computeScrollProgress(500, 1000), 0.5);
  assert.equal(computeScrollProgress(1500, 1000), 1);
});

test('copy arrays contain zero prohibited compliance claims or em-dashes', () => {
  const allCopy = [
    ...HERO_PILLS,
    ...TURMERIC_BADGES,
    ...CORE_VALUES.flatMap((v) => [v.title, v.description]),
    ...ENQUIRY_STEPS.flatMap((s) => [s.title, s.description]),
    ...OTHER_PRODUCTS.flatMap((p) => [p.title, p.description]),
    ...TYPICAL_PARAMETERS.flatMap((r) => [r.label, r.value]),
  ].join(' ');

  const banned = [
    'GSO/GCC Compliant',
    'Lead-Chromate Free',
    'NABL',
    'Certified',
    'FSSAI',
    'Spices Board',
    'CRES',
    'CEPA',
    '—',
    'specification-driven',
  ];
  for (const term of banned) {
    assert.equal(allCopy.includes(term), false, `Found banned term: ${term}`);
  }
});
