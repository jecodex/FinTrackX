import { FlatList, ToastAndroid, TouchableOpacity, View } from 'react-native';
import React, { memo, useCallback, useEffect, useState } from 'react';
import HomeHeader from '../../components/home/HomeHeader';
import BalanceCard from '../../components/home/BalanceCard';
import { COLOR_PALETTE } from '../../constants/colors';
import { ICONS } from '../../constants/assetsPath';
import KText from '../../components/global/KText';
import { FONTS } from '../../constants/fonts';
import CategoryItem from '../../components/home/CategoryItem';
import { useThemeColors } from '../../constants/theme';
import { useThemeContext } from '../../context/ThemeContext';
import {
  deleteTransaction,
  getTransactionsByCategory,
} from '../../helper/transaction';
import { useCategories } from '../../helper/category';
import DeletedPermission from '../../components/common/DeletedPermission';
import TransactionModal from '../../components/Transaction/TransactionModal';
import { useFocusEffect } from '@react-navigation/native';
import { useCurrency } from '../../context/CurrencyContext';
import { formatCurrency } from '../../utils/formatCurrency';
import { MMKV } from 'react-native-mmkv';
import SelectCurrency from '../../components/common/SelectCurrency';

type CategoryType = 'income' | 'expense' | 'transfer' | 'default';
const Item = memo(({ item, setShowModal, setSelectedTransactions }: any) => {
  // console.log('Item Rendered:', item.id);
  const { selectedCurrency } = useCurrency();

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
      <KText color={amountColor}>
        {formatCurrency(item.amount, selectedCurrency)}
      </KText>
    </TouchableOpacity>
  );
});

const storage = new MMKV();

export default function HomeScreen() {
  const [activeCategory, setActiveCategory] = useState('');
  const [showTransactionModal, setShowTransactionModal] = useState(false);
  const [selectedTransactions, setSelectedTransactions] = useState<any | null>(
    null,
  );
  const [showDeletedPermissionModal, setShowDeletedPermissionModal] =
    useState(false);
  const [transactions, setTransactions] = useState([]);

  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    const hasLaunched = storage.getString('hasLaunched');
    if (!hasLaunched) {
      setShowModal(true);
      storage.set('hasLaunched', 'true');
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      let isActive = true;

      const loadTransactions = async () => {
        const data = await getTransactionsByCategory(activeCategory);
        if (isActive) {
          setTransactions(data as any);
        }
      };

      loadTransactions();

      return () => {
        isActive = false;
      };
    }, [activeCategory]),
  );
  //console.log(transactions);

  const { backgroundSecondary } = useThemeColors();

  const categories = useCategories();

  const renderItem = useCallback(
    ({ item }: any) => (
      <Item
        item={item}
        setShowModal={setShowTransactionModal}
        setSelectedTransactions={setSelectedTransactions}
      />
    ),
    [],
  );
  // console.log(transactions);
  const handleDelete = async () => {
    const success = await deleteTransaction(selectedTransactions?.id);
    if (success) {
      ToastAndroid.show('Transaction has been removed.', ToastAndroid.SHORT);
      setShowDeletedPermissionModal(false);

      setTransactions(prev =>
        prev.filter(tx => tx.id !== selectedTransactions?.id),
      );

      getTransactionsByCategory(activeCategory).then(data =>
        setTransactions(data as any),
      );
    } else {
      ToastAndroid.show('Failed to delete transaction.', ToastAndroid.SHORT);
    }
  };

  return (
    <View className="flex-1">
      <HomeHeader />
      <View className="px-[5%] py-6 gap-6">
        <BalanceCard />
        <CategoryItem
          categories={categories.map(c => ({
            id: c.id,
            name: c.name,
            icon: c.icon,
          }))}
          activeCategoryId={activeCategory}
          onPressCategory={setActiveCategory}
        />
      </View>

      <View
        style={{ backgroundColor: backgroundSecondary }}
        className="flex-1 rounded-t-3xl  gap-4"
      >
        <View className="px-[5%] pt-6">
          <KText variant="h2" fontFamily={FONTS.semiBold}>
            Recent Transactions
          </KText>
        </View>
        <View className="flex-1">
          <FlatList
            data={transactions}
            renderItem={renderItem}
            keyExtractor={item => item.id}
            contentContainerClassName="gap-3 px-[5%] pb-6 flex-grow"
            initialNumToRender={10}
            windowSize={5}
            maxToRenderPerBatch={10}
            removeClippedSubviews
            ListEmptyComponent={() => (
              <View className="flex-1 items-center justify-center mt-10">
                <KText>No transactions found 😶</KText>
              </View>
            )}
          />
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

      <SelectCurrency showModal={showModal} setShowModal={setShowModal} />
    </View>
  );
}
