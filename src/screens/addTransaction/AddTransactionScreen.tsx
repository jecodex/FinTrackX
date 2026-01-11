import {
  View,
  TextInput,
  TouchableOpacity,
  ToastAndroid,
  ScrollView,
} from 'react-native';
import React, { useEffect, useLayoutEffect, useState } from 'react';
import KText from '../../components/global/KText';
import { RFValue } from 'react-native-responsive-fontsize';
import { FONTS } from '../../constants/fonts';
import { COLOR_PALETTE } from '../../constants/colors';
import { useThemeColors } from '../../constants/theme';
import KTabs from '../../components/global/KTabs';
import { ICONS } from '../../constants/assetsPath';
import DateSelect from '../../components/addTransaction/DateSelect';
import { DateType } from 'react-native-ui-datepicker';
import NoteInput from '../../components/addTransaction/NoteInput';
import SelectCategory from '../../components/addTransaction/SelectCategory';
import { CategoryType, getCategories, addCategory } from '../../helper/category';
import AddTitle from '../../components/addTransaction/AddTitle';
import { validateTransaction } from '../../validation/transactionValidation';
import { createTransaction, updateTransaction } from '../../helper/transaction';
import { goBack } from '../../utils/navigate';
import { useRoute } from '@react-navigation/native';
import { useCurrency } from '../../context/CurrencyContext';

type Category = {
  id: string;
  name: string;
  type: CategoryType;
  icon: string;
};

type TabType = 'Expense' | 'Income';

export default function AddTransactionScreen({ navigation }: any) {
  const route = useRoute();
  const { selectedCurrency } = useCurrency();
  const transactionItem =
    (route?.params as { transactionItem?: any })?.transactionItem || null;

  console.log('🟢 Transaction item:', transactionItem);

  const [amount, setAmount] = useState('');
  const [activeTab, setActiveTab] = useState<TabType>('Expense');
  const [showCategoyModal, setShowCategoryModal] = useState(false);
  const [showDateModal, setShowDateModal] = useState(false);
  const [showNoteModal, setShowNoteModal] = useState(false);
  const [showTitleModal, setShowTitleModal] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(
    null,
  );
  const [date, setDate] = useState<DateType>(new Date());
  const [title, setTitle] = useState<string>('');
  const [note, setNote] = useState<string>('');

  const { backgroundSecondary, card, border, activeButton } = useThemeColors();

  const tabs: TabType[] = ['Expense', 'Income'];
  const handleTabPress = (tab: TabType) => {
    setActiveTab(tab);
  };

  useEffect(() => {
    if (transactionItem) {
      setAmount(transactionItem.amount.toString());
      setActiveTab(transactionItem.type);
      setDate(new Date(transactionItem.date));
      setTitle(transactionItem.title);
      setNote(transactionItem.note || '');
      setSelectedCategory({
        id: transactionItem.category_id,
        name: transactionItem.category_name,
        type: transactionItem.type,
        icon: transactionItem.category_icon,
      });
    }
  }, [transactionItem]);

  const timestamp = new Date(date as any).getTime();

  // -------------------------
  // Helper: ensure selectedCategory exists in DB and return real DB id
  // -------------------------
  const resolveCategoryDbId = async (selCat: Category | null) => {
    if (!selCat) return null;

    try {
      // fetch all categories from DB
      const all = await getCategories(); // returns models (WatermelonDB records)
      // try match by DB id (some code paths may already provide DB id)
      let found = all.find(
        (c: any) => c._raw?.id === selCat.id || (c._raw?.name === selCat.name),
      );

      if (found) {
        return found._raw.id;
      }

      // not found: create in DB and re-fetch
      await addCategory({
        name: selCat.name,
        type: selCat.type,
        icon: selCat.icon,
      });

      // re-fetch and return the created one's id (match by name)
      const allAfter = await getCategories();
      const created = allAfter.find((c: any) => c._raw?.name === selCat.name);
      if (created) return created._raw.id;

      return null;
    } catch (err) {
      console.error('resolveCategoryDbId error:', err);
      return null;
    }
  };

  const handleSubmit = async () => {
    try {
      const isValid = validateTransaction(amount, selectedCategory, title);
      if (!isValid) return;

      // ensure category exists in DB and get real id
      const categoryDbId = await resolveCategoryDbId(selectedCategory);

      if (!categoryDbId) {
        ToastAndroid.show('Please select or create a valid category', ToastAndroid.SHORT);
        return;
      }

      const payload: any = {
        amount: Number(amount),
        title: title,
        note: note,
        date: timestamp,
        type: activeTab,
        category_id: categoryDbId,
      };

      const result = await createTransaction(payload);

      if (result) {
        console.log('✅ Transaction saved!');
        goBack();
        ToastAndroid.show(
          '✅ Transaction added successfully',
          ToastAndroid.SHORT,
        );
      } else {
        ToastAndroid.show('❌ Failed to save transaction', ToastAndroid.SHORT);
      }
    } catch (error) {
      console.error('Error creating transaction:', error);
      ToastAndroid.show('❌ Error creating transaction', ToastAndroid.SHORT);
    }
  };

  const handleUpdate = async () => {
    try {
      // ensure category exists in DB and get real id
      const categoryDbId = await resolveCategoryDbId(selectedCategory);

      if (!categoryDbId) {
        ToastAndroid.show('Please select a valid category before update', ToastAndroid.SHORT);
        return;
      }

      const success = await updateTransaction(transactionItem?.id, {
        amount: Number(amount),
        title: title,
        note: note,
        date: timestamp,
        type: activeTab,
        category_id: categoryDbId,
      });

      if (success) {
        goBack();
        ToastAndroid.show(
          '✅ Transaction updated successfully',
          ToastAndroid.SHORT,
        );
      } else {
        ToastAndroid.show('❌ Failed to update transaction', ToastAndroid.SHORT);
      }
    } catch (err) {
      console.error('Error updating transaction:', err);
      ToastAndroid.show('❌ Error updating transaction', ToastAndroid.SHORT);
    }
  };

  useLayoutEffect(() => {
    navigation.setOptions({
      title: transactionItem ? 'Update Transaction' : 'Add Transaction',
    });
  }, [navigation, transactionItem]);

  return (
    <View className="flex-1">
      <View className=" px-[5%] ">
        <View className="flex-row justify-center items-center ">
          <KText variant="h1" color={COLOR_PALETTE.ACCENT.income}>
            {selectedCurrency}
          </KText>
          <TextInput
            style={{
              fontSize: RFValue(24),
              fontFamily: FONTS.bold,
              color: COLOR_PALETTE.DARK.text.default,
            }}
            placeholderTextColor={COLOR_PALETTE.DARK.text.black}
            placeholder="0000000"
            keyboardType="numeric"
            value={amount}
            onChangeText={setAmount}
          />
        </View>
        <View
          className="border-b border-gray-300"
          style={{ borderColor: COLOR_PALETTE.ACCENT.income }}
        />
      </View>
      <View
        style={{ backgroundColor: backgroundSecondary }}
        className="flex-1 rounded-t-3xl "
      >
        <View className="px-[5%] py-6">
          <KTabs
            activeTab={activeTab}
            tabs={tabs}
            handleTabPress={handleTabPress}
          />
        </View>

        <ScrollView className="px-[5%] gap-4">
          <View className="gap-4 pb-24">
            {/* SELECT CATEGORY */}
            <TouchableOpacity
              onPress={() => setShowCategoryModal(true)}
              style={{ backgroundColor: card, borderColor: border }}
              className="border rounded-2xl p-4 flex-row justify-between items-center"
            >
              <View className="flex-row justify-between items-center gap-3">
                <ICONS.tab.CategoryOutlineIcon />
                <KText fontFamily={FONTS.semiBold}>Category</KText>
              </View>
              <View className="flex-row justify-center items-center gap-2">
                {selectedCategory && <KText>{selectedCategory?.name}</KText>}
                <ICONS.common.RightArrowIcon />
              </View>
            </TouchableOpacity>

            {/* SELECT TITLE */}
            <TouchableOpacity
              onPress={() => setShowTitleModal(true)}
              style={{ backgroundColor: card, borderColor: border }}
              className="border rounded-2xl p-4 flex-row justify-between items-center"
            >
              <View className="flex-row justify-between items-center gap-3">
                <ICONS.common.TitleIcon />
                <KText fontFamily={FONTS.semiBold}>Title</KText>
              </View>
              <View className="flex-row justify-center items-center gap-2">
                <KText>
                  {' '}
                  {title
                    ? title.length > 10
                      ? title.substring(0, 10) + '...'
                      : title
                    : ''}
                </KText>
                <ICONS.common.RightArrowIcon />
              </View>
            </TouchableOpacity>

            {/* SELECT NOTE */}
            <TouchableOpacity
              onPress={() => setShowNoteModal(true)}
              style={{ backgroundColor: card, borderColor: border }}
              className="border rounded-2xl p-4 flex-row justify-between items-center"
            >
              <View className="flex-row justify-between items-center gap-3">
                <ICONS.common.NoteIcon />
                <KText fontFamily={FONTS.semiBold}>Note</KText>
              </View>
              <View className="flex-row justify-center items-center gap-2">
                <KText>
                  {' '}
                  {note
                    ? note.length > 10
                      ? note.substring(0, 10) + '...'
                      : note
                    : ''}
                </KText>
                <ICONS.common.RightArrowIcon />
              </View>
            </TouchableOpacity>

            {/* SELECT DATE */}
            <TouchableOpacity
              onPress={() => setShowDateModal(true)}
              style={{ backgroundColor: card, borderColor: border }}
              className="border rounded-2xl p-4 flex-row justify-between items-center"
            >
              <View className="flex-row justify-between items-center gap-3">
                <ICONS.common.CalendarIcon />
                <KText fontFamily={FONTS.semiBold}>Date</KText>
              </View>
              <View className="flex-row justify-center items-center gap-2">
                <KText>
                  {date ? new Date(timestamp).toLocaleDateString() : ''}
                </KText>
                <ICONS.common.RightArrowIcon />
              </View>
            </TouchableOpacity>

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
            />

            {/* ADD TITLE MODAL */}
            <AddTitle
              showModal={showTitleModal}
              setShowModal={setShowTitleModal}
              title={title}
              setTitle={setTitle}
            />

            {/* NOTE INPUT MODAL */}
            <NoteInput
              showModal={showNoteModal}
              setShowModal={setShowNoteModal}
              note={note}
              setNote={setNote}
            />
          </View>
        </ScrollView>
        <View className="absolute bottom-0 w-full px-[5%] pb-6 ">
          {transactionItem ? (
            <TouchableOpacity
              onPress={handleUpdate}
              style={{ backgroundColor: activeButton }}
              className="py-4 rounded-full items-center"
            >
              <KText
                color={COLOR_PALETTE.LIGHT.text.white}
                fontFamily={FONTS.semiBold}
              >
                Update Transaction
              </KText>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              onPress={handleSubmit}
              style={{ backgroundColor: activeButton }}
              className="py-4 rounded-full items-center"
            >
              <KText
                color={COLOR_PALETTE.LIGHT.text.white}
                fontFamily={FONTS.semiBold}
              >
                Create Transaction
              </KText>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </View>
  );
}
