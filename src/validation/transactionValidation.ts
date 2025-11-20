import { ToastAndroid } from 'react-native';
import { CategoryType } from '../helper/category';

type Category = {
  id: string;
  name: string;
  type: CategoryType;
  icon: string;
};

export const validateTransaction = (
  amount: string,
  category: Category | null,
  title: string,
): boolean => {
  if (!amount || isNaN(Number(amount)) || Number(amount) <= 0) {
    ToastAndroid.show('❌ Please enter a valid amount', ToastAndroid.SHORT);
    return false;
  }

  if (!category) {
    ToastAndroid.show('❌ Please select a category', ToastAndroid.SHORT);
    return false;
  }

  if (!title || title.trim() === '') {
    ToastAndroid.show('❌ Please enter a title', ToastAndroid.SHORT);
    return false;
  }

  return true;
};
