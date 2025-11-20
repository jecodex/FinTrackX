import { useEffect, useState } from 'react';
import { database } from '../database/database';
import Category from '../database/model/Category';
import { Q } from '@nozbe/watermelondb';
import Transaction from '../database/model/Transaction';

export type CategoryType = 'income' | 'expense' | 'transfer';

export const addCategory = async ({
  name,
  type,
  icon,
}: {
  name: string;
  type: CategoryType;
  icon?: string;
}) => {
  const categoriesCollection = database.collections.get<Category>('categories');

  await database.write(async () => {
    await categoriesCollection.create(category => {
      category.name = name;
      category.type = type;
      if (icon) category.icon = icon;
    });
  });

  console.log(`✅ Category "${name}" added as ${type}`);
};

export const getCategories = async () => {
  const categoriesCollection = database.collections.get<Category>('categories');
  const allCategories = await categoriesCollection.query().fetch();
  return allCategories; // returns array of Category models
};

export const updateCategory = async (
  id: string,
  data: { name?: string; type?: CategoryType; icon?: string },
) => {
  const categoriesCollection = database.collections.get<Category>('categories');
  const category = await categoriesCollection.find(id);

  await database.write(async () => {
    await category.update(c => {
      if (data.name) c.name = data.name;
      if (data.type) c.type = data.type;
      if (data.icon) c.icon = data.icon;
    });
  });

  console.log(`✅ Category "${id}" updated`);
};

export const useCategories = (type?: 'income' | 'expense' | 'transfer') => {
  const [categories, setCategories] = useState<Category[]>([]);

  useEffect(() => {
    const categoriesCollection =
      database.collections.get<Category>('categories');
    const query = type
      ? categoriesCollection.query(Q.where('type', type))
      : categoriesCollection.query();

    const subscription = query.observe().subscribe(cats => {
      setCategories(cats);
    });

    return () => subscription.unsubscribe();
  }, [type]);

  return categories;
};

export const deleteCategory = async (id: string) => {
  const categoriesCollection = database.collections.get<Category>('categories');
  const transactionsCollection =
    database.collections.get<Transaction>('transactions');

  try {
    const category = await categoriesCollection.find(id);

    const relatedTransactions = await transactionsCollection
      .query(Q.where('category_id', id))
      .fetch();

    await database.write(async () => {
      for (const tx of relatedTransactions) {
        await tx.markAsDeleted(); // soft delete
      }

      await category.markAsDeleted();
    });

    console.log(
      `✅ Category "${category.name}" এবং ${relatedTransactions.length} টি transaction ডিলিট হয়েছে`,
    );
  } catch (error) {
    console.error('❌ deleteCategory error:', error);
  }
};
