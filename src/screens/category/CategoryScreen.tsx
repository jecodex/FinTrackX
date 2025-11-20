import { FlatList, TouchableOpacity, View } from 'react-native';
import React, { useCallback, useState } from 'react';
import { useThemeColors } from '../../constants/theme';
import { ICONS } from '../../constants/assetsPath';
import KText from '../../components/global/KText';
import KTabs from '../../components/global/KTabs';
import {
  CategoryType,
  deleteCategory,
  getCategories,
} from '../../helper/category';
import { useFocusEffect } from '@react-navigation/native';
import CategoryModal from '../../components/category/CategoryModal';
import DeletedPermission from '../../components/common/DeletedPermission';

type TabType = 'Expense' | 'Income' | 'Transfer';

interface CategoryItem {
  id: string;
  name: string;
  type: CategoryType;
  icon?: string; // icon path or name
}

export default function CategoryScreen() {
  const [activeTab, setActiveTab] = useState<TabType>('Expense');
  const { backgroundSecondary, iconWrapper } = useThemeColors();
  const [categories, setCategories] = useState<CategoryItem[]>([]);
  const [showCategoyModal, setShowCategoryModal] = useState(false);
  const [showDeletedPermissionModal, setShowDeletedPermissionModal] =
    useState(false);
  const [category, setCategory] = useState<CategoryItem | null>(null);

  const tabs: TabType[] = ['Expense', 'Income', 'Transfer'];
  const handleTabPress = (tab: TabType) => {
    setActiveTab(tab);
  };

  const fetchCategories = async () => {
    const data = await getCategories();

    console.log(data);
    const formatted = data.map(item => ({
      id: item.id,
      name: item.name,
      type: item.type as CategoryType,
      icon: item.icon,
    }));
    setCategories(formatted);
  };

  const onConfirmDelete = async () => {
    console.log(category);

    try {
      await deleteCategory(category?.id!);
      setShowDeletedPermissionModal(false);
      fetchCategories();
      console.log('Category deleted successfully');
    } catch (error) {
      console.error('Error deleting category:', error);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchCategories();
    }, []),
  );
  return (
    <View
      style={{ backgroundColor: backgroundSecondary }}
      className="flex-1 rounded-t-3xl"
    >
      <View className="px-[5%] py-6">
        <KTabs
          activeTab={activeTab}
          tabs={tabs}
          handleTabPress={handleTabPress}
        />
      </View>
      <FlatList
        data={categories.filter(cat => {
          if (activeTab === 'Expense') return cat.type === 'expense';
          if (activeTab === 'Income') return cat.type === 'income';
          return cat.type === 'transfer';
        })}
        keyExtractor={item => item.id}
        renderItem={({ item }) => {
          const IconComponent =
            ICONS.category[item.icon as keyof typeof ICONS.category];
          // console.log(IconComponent);
          return (
            <TouchableOpacity
              onPress={() => {
                setCategory(item);
                setShowCategoryModal(true);
              }}
              className="rounded-xl"
              style={{ backgroundColor: iconWrapper }}
            >
              <View className="p-3 justify-center items-center">
                {/* {item.name} */}
                {IconComponent ? <IconComponent /> : <KText>No Icon</KText>}
                <KText>{item.name}</KText>
              </View>
            </TouchableOpacity>
          );
        }}
        contentContainerClassName="flex-row flex-wrap gap-4 px-[5%]"
        ListEmptyComponent={() => (
          <View className="flex-1 items-center justify-center mt-10">
            <KText>No category found 😶</KText>
          </View>
        )}
      />

      <CategoryModal
        showModal={showCategoyModal}
        setShowModal={setShowCategoryModal}
        setShowDeletedPermissionModal={setShowDeletedPermissionModal}
        category={category}
      />
      <DeletedPermission
        showModal={showDeletedPermissionModal}
        setShowModal={setShowDeletedPermissionModal}
        title="Delete Category"
        description="Are you sure you want to delete this category? All transactions linked to this category will also be deleted. This action cannot be undone."
        onConfirmDelete={onConfirmDelete}
        category={category}
      />
    </View>
  );
}
