import { appSchema, tableSchema } from '@nozbe/watermelondb';

export const mySchema = appSchema({
  version: 1,
  tables: [
    // Accounts
    tableSchema({
      name: 'accounts',
      columns: [
        { name: 'name', type: 'string' }, // e.g., Cash, Bank, Card
        { name: 'balance', type: 'number' },
        { name: 'type', type: 'string' }, // cash | bank | card | wallet
      ],
    }),

    // Categories
    tableSchema({
      name: 'categories',
      columns: [
        { name: 'name', type: 'string' }, // category name
        { name: 'type', type: 'string' }, // income | expense | transfer
        { name: 'icon', type: 'string', isOptional: true },
      ],
    }),

    // Transactions
    tableSchema({
      name: 'transactions',
      columns: [
        { name: 'amount', type: 'number' },
        { name: 'title', type: 'string' },
        { name: 'note', type: 'string', isOptional: true },
        { name: 'date', type: 'number' }, // timestamp
        { name: 'type', type: 'string' }, // income | expense
        { name: 'category_id', type: 'string', isIndexed: true },

        { name: 'is_giving', type: 'boolean', isOptional: true }, // true = আমি দিচ্ছি, false = আমি নিচ্ছি
        { name: 'from_person', type: 'string', isOptional: true }, // কার কাছ থেকে নিচ্ছি
        { name: 'to_person', type: 'string', isOptional: true }, // কাকে দিচ্ছি
        { name: 'return_date', type: 'number', isOptional: true }, // কবে টাকা ফেরত দেবে/নেবে (timestamp)
      ],
    }),

    // Transfers
    tableSchema({
      name: 'transfers',
      columns: [
        { name: 'amount', type: 'number' },
        { name: 'note', type: 'string', isOptional: true },
        { name: 'date', type: 'number' },
        { name: 'from_account_id', type: 'string', isIndexed: true },
        { name: 'to_account_id', type: 'string', isIndexed: true },
        { name: 'card_number', type: 'string', isOptional: true },
      ],
    }),
  ],
});
