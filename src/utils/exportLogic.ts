export interface ProductItem {
  index: string;
  title: string;
  description: string;
  selectValue: string;
}

export interface CoreValue {
  num: string;
  title: string;
  description: string;
}

export interface InquiryFormData {
  name: string;
  company: string;
  email: string;
  phone: string;
  productInterest: string;
  quantity: string;
  destinationPort: string;
  message: string;
}

export interface ValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof InquiryFormData, string>>;
}

export const WHATSAPP_NUMBER = '918600190300';
export const LOGO_ASSET_URL = '/assets/extracted/logo.png';
export const HERO_TURMERIC_URL = '/assets/extracted/hero_turmeric.jpg';
export const RHIZOME_SLICE_URL = '/assets/extracted/rhizome_slice.jpg';
export const LEAF_LEFT_URL = '/assets/extracted/leaf_left.png';
export const LEAF_RIGHT_URL = '/assets/extracted/leaf_right.png';

export const COMPANY_INFO = {
  name: 'Mhalsai Global',
  wordmark: 'MHALSAI GLOBAL',
  tagline: 'Driven by Excellence. Defined by Integrity.',
  email: 'mhalsaiglobal@gmail.com',
  phoneDisplay: '+91 86001 90300',
  phoneHref: '+918600190300',
  address: 'R.H. No. 23, Vastu Nagar, Savkheda, Jalgaon, 425001, Maharashtra, India',
  domain: 'www.mhalsaiglobal.com',
  facebookUrl: 'https://www.facebook.com/people/Mhalsai-Global/61597177751959/',
  instagramUrl: 'https://www.instagram.com/mhalsaiglobal/',
};

export const HERO_PILLS = [
  'Indian Origin',
  'Bulk Supply Enquiries',
  'Custom Packaging',
  'Specs on Request',
];

export const CORE_VALUES: CoreValue[] = [
  {
    num: '01',
    title: 'Quality & Consistency',
    description:
      'Sourced with care, against a specification agreed with you before the order.',
  },
  {
    num: '02',
    title: 'Honesty & Transparency',
    description:
      'Straight answers on what we can supply, at what price and by when.',
  },
  {
    num: '03',
    title: 'Reliable Partnerships',
    description:
      'We follow through and keep you informed, from the first order to the next.',
  },
];

export const ENQUIRY_STEPS: Array<{ num: string; title: string; description: string }> = [
  {
    num: '1',
    title: 'Send your requirement',
    description: 'Product, quantity, packaging and destination port.',
  },
  {
    num: '2',
    title: 'Receive a quotation',
    description: 'Availability, price and trade terms in writing.',
  },
  {
    num: '3',
    title: 'Agree the details',
    description: 'Specification, sample and documents, as needed.',
  },
  {
    num: '4',
    title: 'Confirm the order',
    description: 'Payment terms, packing and dispatch plan agreed.',
  },
];

export const TURMERIC_BADGES = [
  'Indian Origin',
  'Product Specifications on Request',
  'Bulk Supply Enquiries',
];

export const OTHER_PRODUCTS: ProductItem[] = [
  {
    index: '01',
    title: 'Dehydrated Onion & Garlic',
    description:
      'Convenient, shelf-stable ingredients suitable for food processing, seasoning, and commercial kitchen applications.',
    selectValue: 'Dehydrated Onion & Garlic',
  },
  {
    index: '02',
    title: 'Fruit, Veg & Banana Powders',
    description:
      'Versatile powders made from fruits and vegetables for use in food manufacturing, beverages, and other applications.',
    selectValue: 'Fruit, Veg & Banana Powders',
  },
  {
    index: '03',
    title: 'Spice Blends',
    description:
      'Carefully prepared spice combinations designed to meet different culinary preferences and food industry requirements.',
    selectValue: 'Spice Blends',
  },
];

export const PRODUCT_OPTIONS: Array<{ value: string; label: string }> = [
  { value: 'Turmeric Powder', label: 'Turmeric Powder' },
  { value: 'Dehydrated Onion & Garlic', label: 'Dehydrated Onion & Garlic' },
  { value: 'Fruit, Veg & Banana Powders', label: 'Fruit, Veg & Banana Powders' },
  { value: 'Spice Blends', label: 'Spice Blends' },
];

export const TYPICAL_PARAMETERS: Array<{ label: string; value: string }> = [
  { label: 'Botanical Name', value: 'Curcuma longa L.' },
  { label: 'Origin', value: 'India' },
  { label: 'Typical Form', value: 'Fine ground powder (60 to 80 mesh on request)' },
  { label: 'Curcumin Options', value: 'Discussed per order (lab test report on request)' },
  { label: 'Moisture Target', value: 'Confirmed in writing per order and packing' },
  { label: 'Packing Options', value: '25 kg / 50 kg bags or custom buyer formats' },
  { label: '20 ft Container Load', value: 'Confirmed per bag size and packing plan' },
  { label: 'Documentation & Labeling', value: 'Discussed and confirmed per destination market' },
];

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function buildProductWhatsAppMessage(productName: string): string {
  return `Hello Mhalsai Global, I would like to enquire about ${productName}. Please share availability and typical specifications.`;
}

export function buildInquiryEmailSubject(productName: string, destinationPort: string): string {
  const product = productName.trim() || 'Export Enquiry';
  const dest = destinationPort.trim();
  return dest ? `Export Enquiry: ${product} - ${dest}` : `Export Enquiry: ${product}`;
}

export function buildInquiryWhatsAppText(data: Partial<InquiryFormData>): string {
  const lines = [
    'Hello Mhalsai Global, sharing my export enquiry:',
    data.name?.trim() ? `Name: ${data.name.trim()}` : '',
    data.company?.trim() ? `Company: ${data.company.trim()}` : '',
    data.email?.trim() ? `Email: ${data.email.trim()}` : '',
    data.phone?.trim() ? `Phone: ${data.phone.trim()}` : '',
    data.productInterest?.trim() ? `Product: ${data.productInterest.trim()}` : '',
    data.quantity?.trim() ? `Quantity: ${data.quantity.trim()}` : '',
    data.destinationPort?.trim() ? `Destination: ${data.destinationPort.trim()}` : '',
    data.message?.trim() ? `Notes: ${data.message.trim()}` : '',
  ].filter(Boolean);

  return lines.join('\n');
}

export function validateInquiryForm(data: InquiryFormData): ValidationResult {
  const errors: Partial<Record<keyof InquiryFormData, string>> = {};
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!data.name.trim()) {
    errors.name = 'Please enter your name.';
  }
  if (!data.email.trim() || !emailRegex.test(data.email.trim())) {
    errors.email = 'Please enter a valid work email address.';
  }
  if (data.phone.replace(/\D/g, '').length < 7) {
    errors.phone = 'Please enter a valid WhatsApp or phone number.';
  }
  if (!data.message.trim()) {
    errors.message = 'Please share your quantity, packaging, or enquiry details.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function isWeb3FormsPlaceholderKey(key: string): boolean {
  const trimmed = key.trim();
  return !trimmed || trimmed === 'YOUR_ACCESS_KEY_HERE';
}

/**
 * Pure parallax calculation helper producing GPU-friendly Y drift (±45px max)
 * and subtle rotation (±5deg max) based on normalized element viewport progress.
 */
export function computeParallaxTransform(
  progress: number,
  speed = 40,
  maxRotateDeg = 4
): { y: number; rotate: number } {
  const clamped = Math.max(-1, Math.min(1, progress));
  const y = Number((clamped * Math.max(-45, Math.min(45, speed))).toFixed(2));
  const rotate = Number((clamped * Math.max(-5, Math.min(5, maxRotateDeg))).toFixed(2));
  return { y, rotate };
}

/**
 * Computes normalized scroll progress [0..1] for the sticky header hairline.
 */
export function computeScrollProgress(scrollY: number, maxScroll: number): number {
  if (maxScroll <= 0) return 0;
  return Math.max(0, Math.min(1, scrollY / maxScroll));
}
