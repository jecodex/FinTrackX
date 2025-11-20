import { useEffect, useState } from 'react';
import { database } from '../database/database';
import Transaction from '../database/model/Transaction';

export const useTotals = () => {
  const [totals, setTotals] = useState({
    income: 0,
    expense: 0,
    transfer: 0,
    balance: 0,
  });

  useEffect(() => {
    const transactionsCollection =
      database.collections.get<Transaction>('transactions');

    const subscription = transactionsCollection
      .query()
      .observeWithColumns([
        'amount',
        'type',
        'category_id',
        'title',
        'note',
        'date',
        'is_giving',
        'from_person',
        'to_person',
        'return_date',
      ])
      .subscribe((transactions: Transaction[]) => {
        const income = transactions
          .filter(t => t.type === 'Income')
          .reduce((sum, t) => sum + t.amount, 0);
        const expense = transactions
          .filter(t => t.type === 'Expense')
          .reduce((sum, t) => sum + t.amount, 0);
        const transfer = transactions
          .filter(t => t.type === 'Transfer')
          .reduce((sum, t) => sum + t.amount, 0);

        setTotals({
          income,
          expense,
          transfer,
          balance: income - expense - transfer,
        });
      });

    return () => subscription.unsubscribe();
  }, []);

  return totals;
};
