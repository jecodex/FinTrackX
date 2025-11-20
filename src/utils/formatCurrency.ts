import { currencies } from '../constants/currencies';

export const formatCurrency = (
  amount: number,
  code: keyof typeof currencies,
) => {
  const { locale } = currencies[code];
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: code,
    minimumFractionDigits: 0,
  }).format(amount);
};
