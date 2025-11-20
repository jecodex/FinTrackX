import { MMKV } from 'react-native-mmkv';
import { database } from '../database/database';

// driveBackup.ts
export const uploadBackup = async (data: any, accessToken: string) => {
  try {
    // File metadata
    const metadata = {
      name: `backup_${Date.now()}.json`,
      mimeType: 'application/json',
      // parents: ['appDataFolder'], // app-specific folder
    };

    // Boundary for multipart request
    const boundary = 'foo_bar_baz';
    const body = `--${boundary}
Content-Type: application/json; charset=UTF-8

${JSON.stringify(metadata)}

--${boundary}
Content-Type: application/json

${JSON.stringify(data)}

--${boundary}--`;

    // Upload request
    const res = await fetch(
      'https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart',
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': `multipart/related; boundary=${boundary}`,
        },
        body,
      },
    );

    const result = await res.json();
    console.log('Drive upload result:', result);
    return result;
  } catch (err) {
    console.error('Upload error:', err);
    throw err;
  }
};

export const getLocalData = async () => {
  try {
    const categoriesCollection = database.get('categories');
    const transactionsCollection = database.get('transactions');

    const categories = await categoriesCollection.query().fetch();
    const transactions = await transactionsCollection.query().fetch();

    // Data ke simple JSON e convert
    const categoriesJSON = categories.map(cat => ({
      id: cat.id,
      name: cat.name,
      type: cat.type,
      icon: cat.icon,
    }));

    const transactionsJSON = transactions.map(tr => ({
      id: tr.id,
      amount: tr.amount,
      title: tr.title,
      note: tr.note,
      date: tr.date,
      type: tr.type,
      category_id: tr.category_id,
      is_giving: tr.is_giving,
      from_person: tr.from_person,
      to_person: tr.to_person,
      return_date: tr.return_date,
    }));

    return { categories: categoriesJSON, transactions: transactionsJSON };
  } catch (err) {
    console.error('Fetch local data error:', err);
    return { categories: [], transactions: [] };
  }
};

const storage = new MMKV();
export const backupToGoogleDrive = async () => {
  const token = storage.getString('auth_token'); // MMKV e save token
  if (!token) throw new Error('No Google token found, login first');

  const localData = await getLocalData(); // Step 1 theke data

  const result = await uploadBackup(localData, token); // Step 2 theke function
  return result;
};
