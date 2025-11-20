// schema/transaction.ts
import { tableSchema } from '@nozbe/watermelondb/Schema';

export const transactionSchema = tableSchema({
  name: 'transactions',
  columns: [
    { name: 'category_id', type: 'string', isIndexed: true }, // foreign key
    { name: 'amount', type: 'number' },
    { name: 'type', type: 'string' }, // income | expense | transfer
    { name: 'date', type: 'number' }, // timestamp
    { name: 'title', type: 'string' },
    { name: 'note', type: 'string', isOptional: true },
  ],
});
