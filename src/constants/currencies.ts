export interface CurrencyInfo {
  symbol: string;
  name: string;
  locale: string;
}

export const currencies: Record<string, CurrencyInfo> = {
  BDT: { symbol: '৳', name: 'Bangladeshi Taka', locale: 'bn-BD' },
  USD: { symbol: '$', name: 'US Dollar', locale: 'en-US' },
  EUR: { symbol: '€', name: 'Euro', locale: 'fr-FR' },
  GBP: { symbol: '£', name: 'British Pound Sterling', locale: 'en-GB' },
  INR: { symbol: '₹', name: 'Indian Rupee', locale: 'en-IN' },
  PKR: { symbol: '₨', name: 'Pakistani Rupee', locale: 'ur-PK' },
  NPR: { symbol: '₨', name: 'Nepalese Rupee', locale: 'ne-NP' },
  CAD: { symbol: 'C$', name: 'Canadian Dollar', locale: 'en-CA' },
  AUD: { symbol: 'A$', name: 'Australian Dollar', locale: 'en-AU' },
  SGD: { symbol: 'S$', name: 'Singapore Dollar', locale: 'en-SG' },
  MYR: { symbol: 'RM', name: 'Malaysian Ringgit', locale: 'ms-MY' },
  JPY: { symbol: '¥', name: 'Japanese Yen', locale: 'ja-JP' },
  CNY: { symbol: '¥', name: 'Chinese Yuan', locale: 'zh-CN' },
  KWD: { symbol: 'KD', name: 'Kuwaiti Dinar', locale: 'ar-KW' },
  SAR: { symbol: '﷼', name: 'Saudi Riyal', locale: 'ar-SA' },
  AED: { symbol: 'د.إ', name: 'UAE Dirham', locale: 'ar-AE' },
  QAR: { symbol: '﷼', name: 'Qatari Riyal', locale: 'ar-QA' },
  THB: { symbol: '฿', name: 'Thai Baht', locale: 'th-TH' },
  IDR: { symbol: 'Rp', name: 'Indonesian Rupiah', locale: 'id-ID' },
  KRW: { symbol: '₩', name: 'South Korean Won', locale: 'ko-KR' },
  ZAR: { symbol: 'R', name: 'South African Rand', locale: 'en-ZA' },
};
