export const getStartOfWeek = (date: Date) => {
  const day = date.getDay();
  const diff = date.getDate() - day + (day === 0 ? -6 : 1);
  return new Date(date.getFullYear(), date.getMonth(), diff);
};

export const getStartOfMonth = (date: Date) =>
  new Date(date.getFullYear(), date.getMonth(), 1);

export const getStartOfYear = (date: Date) =>
  new Date(date.getFullYear(), 0, 1);

export const formatDateShort = (date: Date, mode: 'day' | 'month' | 'year') => {
  const months = [
    'Jan',
    'Feb',
    'Mar',
    'Apr',
    'May',
    'Jun',
    'Jul',
    'Aug',
    'Sep',
    'Oct',
    'Nov',
    'Dec',
  ];
  if (mode === 'day') return date.toDateString().slice(0, 3); // Mon, Tue
  if (mode === 'month') return months[date.getMonth()];
  return date.getFullYear().toString();
};

// utils/transactionAnalysis.ts

export const processTransactionsForChart = (
  transactions: any[],
  period: 'Daily' | 'Weekly' | 'Monthly' | 'Yearly',
) => {
  const now = new Date();

  switch (period) {
    case 'Daily':
      return Array.from({ length: 7 }, (_, i) => {
        const day = new Date(now);
        day.setDate(now.getDate() - (6 - i));
        const value = transactions
          .filter(t => {
            const date = new Date(t.date);
            return (
              date.getDate() === day.getDate() &&
              date.getMonth() === day.getMonth() &&
              date.getFullYear() === day.getFullYear()
            );
          })
          .reduce((sum, t) => sum + t.amount, 0);
        return { label: formatDateShort(day, 'day').charAt(0), value };
      });

    case 'Weekly':
      return Array.from({ length: 4 }, (_, i) => {
        const start = getStartOfWeek(
          new Date(now.getTime() - (3 - i) * 7 * 24 * 60 * 60 * 1000),
        );
        const end = new Date(start);
        end.setDate(start.getDate() + 6);
        const value = transactions
          .filter(t => {
            const date = new Date(t.date);
            return date >= start && date <= end;
          })
          .reduce((sum, t) => sum + t.amount, 0);
        return { label: `${i + 1}W`, value };
      });

    case 'Monthly':
      return Array.from({ length: 12 }, (_, i) => {
        const label = formatDateShort(new Date(2024, i, 1), 'month');
        const value = transactions
          .filter(t => new Date(t.date).getMonth() === i)
          .reduce((sum, t) => sum + t.amount, 0);
        return { label, value };
      });

    case 'Yearly':
      const currentYear = now.getFullYear();
      return Array.from({ length: 6 }, (_, i) => {
        const year = currentYear - (5 - i);
        const value = transactions
          .filter(t => new Date(t.date).getFullYear() === year)
          .reduce((sum, t) => sum + t.amount, 0);
        return { label: String(year), value };
      });

    default:
      return [];
  }
};
