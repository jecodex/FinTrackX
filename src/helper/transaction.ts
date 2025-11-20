import { Q } from '@nozbe/watermelondb';
import { database } from '../database/database';
import Transaction from '../database/model/Transaction';
import { useEffect, useState } from 'react';
import Category from '../database/model/Category';

export const getTransactions = async (options: {
  type: 'Income' | 'Expense' | 'Transfer';
  category_id?: string;
  date?: number;
}) => {
  const transactionsCollection =
    database.collections.get<Transaction>('transactions');

  const conditions: any[] = [Q.where('type', options.type)];

  if (options.category_id) {
    conditions.push(Q.where('category_id', options.category_id));
  }

  if (options.date) {
    const startOfDay = new Date(options.date);
    startOfDay.setHours(0, 0, 0, 0);
    const endOfDay = new Date(options.date);
    endOfDay.setHours(23, 59, 59, 999);

    conditions.push(
      Q.where('date', Q.between(startOfDay.getTime(), endOfDay.getTime())),
    );
  }

  const matchedTransactions = await transactionsCollection
    .query(...conditions)
    .fetch();

  const transactionsWithCategory = await Promise.all(
    matchedTransactions.map(async tx => {
      const category = await tx.category.fetch();
      return {
        id: tx.id,
        amount: tx.amount,
        title: tx.title,
        note: tx.note,
        date: tx.date,
        type: tx.type,
        is_giving: tx.is_giving,
        from_person: tx.from_person,
        to_person: tx.to_person,
        return_date: tx.return_date,

        category_id: tx.category_id,
        category_name: category?.name || 'Unknown',
        category_icon: category?.icon || 'Unknown',
      };
    }),
  );

  // 🔹 Step 4: Sort latest first
  return transactionsWithCategory.sort((a, b) => b.date - a.date);
};

export const getTransactionsByCategory = async (category_id?: string) => {
  const transactionsCollection =
    database.collections.get<Transaction>('transactions');

  const query = category_id
    ? transactionsCollection.query(Q.where('category_id', category_id))
    : transactionsCollection.query();

  const transactions = await query.fetch();

  // category relation থেকে icon, name আনো
  const results = await Promise.all(
    transactions.map(async tx => {
      const category = await tx.category.fetch(); // relation থেকে category object আনবে

      return {
        ...tx._raw,
        category_icon: category?.icon || null,
        category_name: category?.name || 'Unknown',
      };
    }),
  );

  // Date অনুযায়ী sort করে রিটার্ন করো
  results.sort((a, b) => b.date - a.date);
  return results;
};

export const useTransactions = (category_id?: string) => {
  const [transactions, setTransactions] = useState<any[]>([]);

  useEffect(() => {
    const transactionsCollection =
      database.collections.get<Transaction>('transactions');

    const query = category_id
      ? transactionsCollection.query(Q.where('category_id', category_id))
      : transactionsCollection.query();

    // observe() → automatic update
    const subscription = query.observe().subscribe(newTransactions => {
      setTransactions(
        newTransactions.map(tx => ({
          ...tx._raw,
          category_icon: tx.category_icon,
          category_name: tx.category_name,
        })),
      );
    });

    return () => subscription.unsubscribe();
  }, [category_id]);

  return transactions;
};

// export const createTransaction = async ({
//   amount,
//   title,
//   note,
//   date,
//   type,
//   category_id,
//   is_giving,
//   from_person,
//   to_person,
//   return_date,
// }: any) => {
//   try {
//     const categoryCollection = database.collections.get<Category>('categories');
//   const category = await categoryCollection.find(data.category_id);

//     const transactionsCollection =
//       database.collections.get<Transaction>('transactions');

//     await database.write(async () => {
//       await transactionsCollection.create(tx => {
//         tx.amount = Number(amount);
//         tx.title = title || '';
//         tx.note = note || '';
//         tx.date = Number(date);
//         tx.type = type;
//         tx.category_id = category_id;
//         tx.category_icon = category.icon;

//         // 🟢 Transfer টাইপ হলে extra ফিল্ডগুলো save হবে
//         if (type === 'Transfer') {
//           tx.is_giving = is_giving ?? null;
//           tx.from_person = from_person || '';
//           tx.to_person = to_person || '';
//           tx.return_date = Number(return_date);
//         }
//       });
//     });

//     console.log('✅ Transaction created successfully!');
//     return true;
//   } catch (error) {
//     console.error('❌ Error creating transaction:', error);
//     return false;
//   }
// };
interface TransactionInput {
  amount: number | string;
  title?: string;
  note?: string;
  date: number | string;
  type: string; // Income | Expense | Transfer
  category_id: string;
  is_giving?: boolean;
  from_person?: string;
  to_person?: string;
  return_date?: number | string;
}
export const createTransaction = async ({
  amount,
  title,
  note,
  date,
  type,
  category_id,
  is_giving,
  from_person,
  to_person,
  return_date,
}: TransactionInput) => {
  try {
    const categoryCollection = database.collections.get<Category>('categories');
    const category = await categoryCollection.find(category_id);

    const transactionsCollection =
      database.collections.get<Transaction>('transactions');

    await database.write(async () => {
      await transactionsCollection.create(tx => {
        tx.amount = Number(amount);
        tx.title = title || '';
        tx.note = note || '';
        tx.date = Number(date);
        tx.type = type;
        tx.category_id = category_id;
        tx.category_icon = category.icon || '';
        tx.category_name = category.name || ''; // name auto-set

        if (type === 'Transfer') {
          tx.is_giving = is_giving ?? undefined;
          tx.from_person = from_person || '';
          tx.to_person = to_person || '';
          tx.return_date = return_date ? Number(return_date) : undefined;
        }
      });
    });

    console.log('✅ Transaction created successfully!');
    return true;
  } catch (error) {
    console.error('❌ Error creating transaction:', error);
    return false;
  }
};

export const deleteTransaction = async (id: string) => {
  try {
    const transactionsCollection =
      database.collections.get<Transaction>('transactions');
    const transaction = await transactionsCollection.find(id);

    await database.write(async () => {
      await transaction.markAsDeleted(); // soft delete
      await transaction.destroyPermanently(); // hard delete
    });

    console.log(`✅ Transaction "${id}" deleted successfully`);
    return true;
  } catch (error) {
    console.error('❌ Error deleting transaction:', error);
    return false;
  }
};

export const updateTransaction = async (
  id: string,
  data: {
    amount?: number;
    title?: string;
    note?: string;
    date?: number;
    type?: 'Expense' | 'Income' | 'Transfer';
    category_id?: string;
    is_giving?: any;
    from_person?: string;
    to_person?: string;
    return_date?: number;
  },
) => {
  try {
    const transactionsCollection =
      database.collections.get<Transaction>('transactions');
    const transaction = await transactionsCollection.find(id);

    await database.write(async () => {
      await transaction.update(tx => {
        if (data.amount !== undefined) tx.amount = Number(data.amount);
        if (data.title !== undefined) tx.title = data.title;
        if (data.note !== undefined) tx.note = data.note;
        if (data.date !== undefined) tx.date = Number(data.date);
        if (data.type !== undefined) tx.type = data.type;
        if (data.category_id !== undefined) tx.category_id = data.category_id;

        // 🟢 Transfer টাইপের জন্য extra fields
        if (data.type === 'Transfer') {
          tx.is_giving = data.is_giving ?? null;
          tx.from_person = data.from_person || '';
          tx.to_person = data.to_person || '';
          tx.return_date = Number(data.return_date);
        }
      });
    });

    console.log(`✅ Transaction "${id}" updated successfully!`);
    return true;
  } catch (error) {
    console.error('❌ Error updating transaction:', error);
    return false;
  }
};
