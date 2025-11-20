import {
  ActivityIndicator,
  FlatList,
  ToastAndroid,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useCallback, useState } from 'react';
import TransactionBanner from '../../components/Transaction/TransactionBanner';
import { useThemeColors } from '../../constants/theme';
import KText from '../../components/global/KText';
import { FONTS } from '../../constants/fonts';
import { ICONS } from '../../constants/assetsPath';
import SelectCategory from '../../components/addTransaction/SelectCategory';
import Category from '../../database/model/Category';
import { DateType } from 'react-native-ui-datepicker';
import DateSelect from '../../components/addTransaction/DateSelect';
import TransactionFilter from '../../components/Transaction/TransactionFilter';
import { deleteTransaction, getTransactions } from '../../helper/transaction';
import { useFocusEffect } from '@react-navigation/native';
import { useThemeContext } from '../../context/ThemeContext';
import { COLOR_PALETTE } from '../../constants/colors';
import TransactionModal from '../../components/Transaction/TransactionModal';
import DeletedPermission from '../../components/common/DeletedPermission';

type CategoryType = 'income' | 'expense' | 'transfer' | 'default';
const Item = ({ item, setShowModal, setSelectedTransactions }: any) => {
  const { isDark } = useThemeContext();
  const { border } = useThemeColors();

  const iconBG =
    COLOR_PALETTE[isDark ? 'DARK' : 'LIGHT'].iconWrapper[
      (item.type.toLowerCase() as CategoryType) || 'default'
    ];

  const amountColor =
    COLOR_PALETTE.ACCENT[
      item.type.toLowerCase() as keyof typeof COLOR_PALETTE.ACCENT
    ] || COLOR_PALETTE.LIGHT.text.default;

  const IconComponent =
    ICONS.category[item.category_icon as keyof typeof ICONS.category];

  return (
    <TouchableOpacity
      onPress={() => {
        setSelectedTransactions(item);
        setShowModal(true);
      }}
      style={{ borderColor: border }}
      className="border px-4 py-4 rounded-xl flex-row justify-between items-center"
    >
      <View className="flex-row items-center gap-4">
        <View
          style={{
            backgroundColor: iconBG,
          }}
          className="p-2 rounded-full"
        >
          {IconComponent ? <IconComponent /> : <KText>No Icon</KText>}
        </View>
        <View>
          <KText>{item.title}</KText>
          <KText>{new Date(item?.date as any).toLocaleDateString()}</KText>
        </View>
      </View>
      <KText color={amountColor}>{item.amount}</KText>
    </TouchableOpacity>
  );
};

export default function TransactionScreen() {
  const [activeTab, setActiveTab] = useState<'Income' | 'Transfer' | 'Expense'>(
    'Expense',
  );
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [showCategoyModal, setShowCategoryModal] = useState(false);
  const [showTransactionModal, setShowTransactionModal] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(
    null,
  );
  const [showDateModal, setShowDateModal] = useState(false);
  const [date, setDate] = useState<DateType>(null);
  const [transactions, setTransactions] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const [showDeletedPermissionModal, setShowDeletedPermissionModal] =
    useState(false);
  const [selectedTransactions, setSelectedTransactions] = useState<any | null>(
    null,
  );

  const newDate = new Date(date as any).getTime();
  useFocusEffect(
    useCallback(() => {
      const fetchTransaction = async () => {
        if (transactions.length === 0) {
          setLoading(true);
        }

        try {
          const data = await getTransactions({
            type: activeTab,
            category_id: selectedCategory?.id,
            date: newDate,
          });
          setTransactions(data);
        } catch (error) {
          console.error('Error fetching transactions:', error);
        } finally {
          setLoading(false);
        }
      };

      fetchTransaction();
    }, [activeTab, selectedCategory, newDate, transactions.length]),
  );

  // const handleDelete = async () => {
  //   const success = await deleteTransaction(selectedTransactions?.id);
  //   if (success) {
  //     ToastAndroid.show('Transaction has been removed.', ToastAndroid.SHORT);
  //     setShowDeletedPermissionModal(false);
  //   } else {
  //     ToastAndroid.show('Failed to delete transaction.', ToastAndroid.SHORT);
  //   }
  // };

  const handleDelete = async () => {
    const success = await deleteTransaction(selectedTransactions?.id);
    if (success) {
      ToastAndroid.show('Transaction has been removed.', ToastAndroid.SHORT);
      setShowDeletedPermissionModal(false);

      setTransactions(prev =>
        prev.filter(tx => tx.id !== selectedTransactions?.id),
      );
    } else {
      ToastAndroid.show('Failed to delete transaction.', ToastAndroid.SHORT);
    }
  };

  const { backgroundSecondary } = useThemeColors();
  return (
    <View className="flex-1">
      <TransactionBanner activeTab={activeTab} setActiveTab={setActiveTab} />
      <View
        style={{ backgroundColor: backgroundSecondary }}
        className="flex-1 rounded-t-3xl  gap-6"
      >
        <View className="px-[5%] pt-6 flex-row justify-between items-center">
          <KText variant="h2" fontFamily={FONTS.semiBold}>
            Transactions
          </KText>

          <TouchableOpacity
            onPress={() => setShowFilterModal(true)}
            className="flex-row  items-center gap-1"
          >
            <ICONS.common.FilterIcon />
            <KText variant="h2">Filter</KText>
          </TouchableOpacity>
        </View>
        <View className="flex-1">
          {loading ? (
            <View className="flex-1 items-center justify-center">
              <ActivityIndicator size="large" color="#007AFF" />
              <KText>Loading transactions...</KText>
            </View>
          ) : (
            <FlatList
              data={transactions}
              renderItem={({ item }) => (
                <Item
                  item={item}
                  setShowModal={setShowTransactionModal}
                  setSelectedTransactions={setSelectedTransactions}
                />
              )}
              keyExtractor={item => item.id}
              contentContainerClassName="gap-3 px-[5%] pb-6 flex-grow"
              ListEmptyComponent={() => (
                <View className="flex-1 items-center justify-center mt-10">
                  <KText>No transactions found 😶</KText>
                </View>
              )}
            />
          )}
        </View>
      </View>

      <TransactionModal
        showModal={showTransactionModal}
        setShowModal={setShowTransactionModal}
        selectedTransactions={selectedTransactions}
        setShowDeletedPermissionModal={setShowDeletedPermissionModal}
      />

      <DeletedPermission
        showModal={showDeletedPermissionModal}
        setShowModal={setShowDeletedPermissionModal}
        title="Delete Transaction"
        description="Are you sure you want to delete this transaction? This action cannot be undone."
        onConfirmDelete={handleDelete}
        category={selectedTransactions}
      />

      {/* FILTER MODAL */}
      <TransactionFilter
        showFilterModal={showFilterModal}
        setShowFilterModal={setShowFilterModal}
        setShowCategoryModal={setShowCategoryModal}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        setShowDateModal={setShowDateModal}
        date={date}
        setDate={setDate}
      />

      {/* SELECT CATEGORY MODAL */}
      <SelectCategory
        showModal={showCategoyModal}
        setShowModal={setShowCategoryModal}
        activeTab={activeTab}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
      />

      {/* SELECT DATE MODAL */}
      <DateSelect
        showModal={showDateModal}
        setShowModal={setShowDateModal}
        date={date}
        setDate={setDate}
        hasDefaultDate={false}
      />
    </View>
  );
}
