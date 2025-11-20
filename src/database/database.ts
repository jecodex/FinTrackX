// import SQLiteAdapter from '@nozbe/watermelondb/adapters/sqlite';
// import { mySchema } from './schema/schema';
// import { Database } from '@nozbe/watermelondb';
// import Test from './model/test';

// const adapter = new SQLiteAdapter({
//   dbName: 'FinTrackDB',
//   schema: mySchema,
// });

// export const database = new Database({
//   adapter,
//   modelClasses: [Test],
// });

// database/database.ts
import SQLiteAdapter from '@nozbe/watermelondb/adapters/sqlite';
import { Database } from '@nozbe/watermelondb';
import { mySchema } from './schema/schema';
import Account from './model/Account';
import Category from './model/Category';
import Transaction from './model/Transaction';
import Transfer from './model/Transfer';

const adapter = new SQLiteAdapter({
  dbName: 'FinTrackDB',
  schema: mySchema,
});

export const database = new Database({
  adapter,
  modelClasses: [Account, Category, Transaction, Transfer],
});
