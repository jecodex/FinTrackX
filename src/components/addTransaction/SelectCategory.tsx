import { FlatList, TouchableOpacity, View } from 'react-native';
import React from 'react';
import KModal from '../global/KModal';
import { ICONS } from '../../constants/assetsPath';
import KText from '../global/KText';
import { FONTS } from '../../constants/fonts';
import { screenHeight } from '../../utils/dimensions';
import { useThemeColors } from '../../constants/theme';

// 🔥 PREDEFINED STATIC CATEGORIES (Expense + Income)
const PREDEFINED_CATEGORIES = [
  // -------------------------- EXPENSE --------------------------
  { id: '1', name: 'Food', type: 'expense', icon: 'Food' },
  { id: '2', name: 'Transport', type: 'expense', icon: 'Transport' },
  { id: '3', name: 'Shopping', type: 'expense', icon: 'Shopping' },
  { id: '4', name: 'Rent', type: 'expense', icon: 'Rent' },
  { id: '5', name: 'Electricity', type: 'expense', icon: 'Electricity' },
  { id: '6', name: 'Gas Bill', type: 'expense', icon: 'Gas' },
  { id: '7', name: 'Internet Bill', type: 'expense', icon: 'Internet' },
  { id: '8', name: 'Phone Bill', type: 'expense', icon: 'Phone' },
  { id: '9', name: 'Fuel', type: 'expense', icon: 'Fuel' },
  { id: '10', name: 'Car', type: 'expense', icon: 'Car' },
  { id: '11', name: 'Taxi', type: 'expense', icon: 'Taxi' },
  { id: '12', name: 'Health', type: 'expense', icon: 'Health' },
  { id: '13', name: 'Medicines', type: 'expense', icon: 'Medicines' },
  { id: '14', name: 'Hospital', type: 'expense', icon: 'Hospital' },
  { id: '15', name: 'Gym', type: 'expense', icon: 'Gym' },
  { id: '16', name: 'Sports', type: 'expense', icon: 'Sports' },
  { id: '17', name: 'Entertainment', type: 'expense', icon: 'Entertainment' },
  { id: '18', name: 'Music', type: 'expense', icon: 'Music' },
  { id: '19', name: 'Book', type: 'expense', icon: 'Book' },
  { id: '20', name: 'Clothing', type: 'expense', icon: 'Clothing' },
  { id: '21', name: 'Shoes', type: 'expense', icon: 'Shoes' },
  { id: '22', name: 'Gifts', type: 'expense', icon: 'Gifts' },
  { id: '23', name: 'Wedding', type: 'expense', icon: 'Wedding' },
  { id: '24', name: 'Birthday', type: 'expense', icon: 'Birthday' },

  // --------------------------- INCOME --------------------------
  { id: '25', name: 'Salary', type: 'income', icon: 'Work' },
  { id: '26', name: 'Freelance', type: 'income', icon: 'Freelance' },
  { id: '27', name: 'Business Income', type: 'income', icon: 'Dollar' },
  { id: '28', name: 'Online Income', type: 'income', icon: 'Online' },
  { id: '29', name: 'Bonus', type: 'income', icon: 'Credit' },
  { id: '30', name: 'Gift Received', type: 'income', icon: 'Gifts' },
  { id: '31', name: 'Delivery Income', type: 'income', icon: 'Delivery' },
  { id: '32', name: 'Crypto Profit', type: 'income', icon: 'Crypto' },
];

export default function SelectCategory({
  showModal,
  setShowModal,
  activeTab,
  selectedCategory,
  setSelectedCategory,
}: any) {
  const { iconWrapper } = useThemeColors();

  // Filter category by selected tab (expense/income)
  const filtered = PREDEFINED_CATEGORIES.filter(
    item => item.type === activeTab.toLowerCase(),
  );

  return (
    <KModal visible={showModal} onClose={() => setShowModal(false)}>
      <View style={{ height: screenHeight * 0.8 }}>
        
        {/* Header */}
        <View className="flex-row justify-between items-center mb-4">
          <View className="flex-row items-center gap-2">
            <ICONS.tab.CategoryOutlineIcon />
            <KText variant="h2" fontFamily={FONTS.semiBold}>
              {activeTab} Category
            </KText>
          </View>
        </View>

        {/* Categories */}
        <FlatList
          data={filtered}
          numColumns={3}
          keyExtractor={item => item.id}
          contentContainerStyle={{ paddingTop: 20, paddingBottom: 50 }}
          renderItem={({ item }) => {
            const IconComponent =
              ICONS.category[item.icon as keyof typeof ICONS.category];

            const isSelected = selectedCategory?.id === item.id;

            return (
              <TouchableOpacity
                className="rounded-xl m-2 flex-1"
                style={{
                  backgroundColor: isSelected ? '#2BB5C1' : iconWrapper,
                  borderWidth: isSelected ? 2 : 0,
                  borderColor: isSelected ? '#0D9DA6' : 'transparent',
                }}
                onPress={() => {
                  setSelectedCategory(item);
                  setShowModal(false);
                }}
              >
                <View className="p-3 justify-center items-center">
                  {IconComponent ? (
                    <IconComponent width={30} height={30} />
                  ) : (
                    <KText>No Icon</KText>
                  )}

                  <KText
                    fontFamily={FONTS.medium}
                    style={{
                      color: isSelected ? 'white' : 'black',
                      marginTop: 5,
                    }}
                  >
                    {item.name}
                  </KText>
                </View>
              </TouchableOpacity>
            );
          }}
        />
      </View>
    </KModal>
  );
}
