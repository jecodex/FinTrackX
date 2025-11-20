// schema/category.ts
import { tableSchema } from '@nozbe/watermelondb/Schema';

export const categorySchema = tableSchema({
  name: 'categories',
  columns: [
    { name: 'name', type: 'string' }, // উদাহরণঃ Salary, Food, Transfer
    { name: 'type', type: 'string' }, // income | expense | transfer
    { name: 'icon', type: 'string' }, // income | expense | transfer
  ],
});
