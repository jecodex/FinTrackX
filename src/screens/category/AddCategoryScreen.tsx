import {
  View,
  TextInput,
  FlatList,
  TouchableOpacity,
  Dimensions,
  Alert,
} from 'react-native';
import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useState,
} from 'react';
import { useThemeColors } from '../../constants/theme';
import KText from '../../components/global/KText';
import { FONTS } from '../../constants/fonts';
import { ICONS } from '../../constants/assetsPath';
import KTabs from '../../components/global/KTabs';
import { addCategory, updateCategory } from '../../helper/category';
import { goBack } from '../../utils/navigate';
import { CATEGORY } from '../../data/categoryData';
import { useRoute } from '@react-navigation/native';

type TabType = 'Expense' | 'Income' | 'Transfer';

const screenWidth = Dimensions.get('window').width;
const numColumns = 5;
const itemSize = screenWidth / numColumns - 16;

type CategoryType = {
  id: string;
  name: string;
  type: string;
  icon?: string;
};

export default function AddCategoryScreen({ navigation }: any) {
  const route = useRoute();
  const category =
    (route?.params as { category?: CategoryType })?.category || null;

  //console.log(category);
  const [activeTab, setActiveTab] = useState<TabType>('Expense');
  const [selectedName, setSelectedName] = useState<string | null>(null);
  const [categoryName, setCategoryName] = useState('');

  useEffect(() => {
    if (category) {
      const capitalize = (str: string) =>
        str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();

      const type: TabType = ['Expense', 'Income', 'Transfer'].includes(
        capitalize(category.type),
      )
        ? (capitalize(category.type) as TabType)
        : 'Expense';

      setActiveTab(type);
      setCategoryName(category.name.trim());
      setSelectedName(category.icon?.trim() || null); // icon set
    }
  }, [category]);

  const { backgroundSecondary, border, text, card, iconWrapper, activeButton } =
    useThemeColors();

  const tabs: TabType[] = ['Expense', 'Income', 'Transfer'];

  const handleTabPress = (tab: TabType) => {
    setActiveTab(tab);
    if (!category) {
      setSelectedName(null);
      return;
    }
    if (tab !== activeTab) {
    }
  };

  const handleDone = useCallback(async () => {
    if (!categoryName) {
      Alert.alert('Please enter a category name');
      return;
    }
    if (!selectedName) {
      Alert.alert('Please select an icon');
      return;
    }

    try {
      await addCategory({
        name: categoryName,
        type: activeTab.toLowerCase() as 'income' | 'expense' | 'transfer',
        icon: selectedName,
      });

      goBack();

      console.log('✅ Category Saved:', {
        categoryName,
        selectedIcon: selectedName,
        type: activeTab,
      });

      // Optionally clear inputs
      setCategoryName('');
      setSelectedName(null);
      setActiveTab('Expense');

      // navigation.goBack();
    } catch (error) {
      console.error('❌ Failed to save category:', error);
    }
  }, [categoryName, selectedName, activeTab]);

  const handleUpdate = useCallback(async () => {
    if (!category) return;

    if (!categoryName) {
      Alert.alert('Please enter a category name');
      return;
    }

    if (!selectedName) {
      Alert.alert('Please select an icon');
      return;
    }

    try {
      await updateCategory(category.id, {
        name: categoryName,
        type: activeTab.toLowerCase() as 'expense' | 'income' | 'transfer',
        icon: selectedName,
      });

      goBack();
    } catch (error) {
      console.error('❌ Failed to update category:', error);
    }
  }, [category, categoryName, selectedName, activeTab]);

  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () =>
        category ? (
          <TouchableOpacity onPress={handleUpdate}>
            <ICONS.common.DoneIcon />
          </TouchableOpacity>
        ) : (
          <TouchableOpacity onPress={handleDone}>
            <ICONS.common.DoneIcon />
          </TouchableOpacity>
        ),
      title: category ? 'Update Category' : 'Add New Category',
    });
  }, [navigation, handleDone, category, handleUpdate]);

  return (
    <View
      style={{ backgroundColor: backgroundSecondary }}
      className="flex-1 rounded-t-3xl"
    >
      {/* Tabs */}
      <View className="px-[5%] py-6">
        <KTabs
          activeTab={activeTab}
          tabs={tabs}
          handleTabPress={handleTabPress}
        />
      </View>

      {/* Category Name Input */}
      <View className="gap-4 px-[5%]">
        <KText fontFamily={FONTS.semiBold}>Category Name</KText>
        <TextInput
          className="border rounded-full px-4"
          placeholder="Category Name"
          style={{
            color: text,
            borderColor: border,
            backgroundColor: card,
            fontSize: 16,
          }}
          placeholderTextColor={text}
          value={categoryName}
          onChangeText={setCategoryName}
        />
      </View>

      {/* Category Icon Grid */}
      <View className="gap-4  mt-6 flex-1">
        <View className="px-[5%] flex-row justify-between items-center">
          <KText fontFamily={FONTS.semiBold}>Category Icon</KText>
        </View>

        <FlatList
          data={CATEGORY}
          numColumns={numColumns}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({ item }) => {
            const isSelected =
              selectedName?.trim().toLowerCase() === item?.trim().toLowerCase();

            const IconComponent =
              ICONS.category[item as keyof typeof ICONS.category];
            return (
              <TouchableOpacity
                onPress={() => setSelectedName(item)}
                activeOpacity={0.7}
              >
                <View
                  style={{
                    backgroundColor: isSelected ? activeButton : iconWrapper,
                    width: itemSize,
                    height: itemSize,
                    borderWidth: isSelected ? 2 : 0,
                    borderColor: isSelected ? border : 'transparent',
                  }}
                  className="m-1 rounded-full justify-center items-center"
                >
                  {IconComponent ? <IconComponent /> : null}
                </View>
              </TouchableOpacity>
            );
          }}
          contentContainerClassName="px-[5%] pb-6"
        />
      </View>
    </View>
  );
}
