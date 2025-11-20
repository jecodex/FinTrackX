import { FlatList, View } from 'react-native';
import React, { useState } from 'react';
import { COLORS } from '../../constants/colors';
import { DateType } from 'react-native-ui-datepicker';
import KText from '../../components/global/KText';
import KDateTimePicker from '../../components/global/KDateTimePicker';
import { ICONS } from '../../constants/assetsPath';
import { FONTS } from '../../constants/fonts';

const DATA = [
  {
    id: 'bd7acbea-c1b1-46c2-aed5-3ad53abb28ba',
    title: 'Nike Air Max',
    date: '2024-03-15',
    amount: '-$150',
    isIncome: false,
  },
  {
    id: '3ac68afc-c605-48d3-a4f8-fbd91aa97f63',
    title: 'Coffee Shop',
    date: '2024-03-15',
    amount: '-$150',
    isIncome: false,
  },
  {
    id: '58694a0f-3da1-471f-bd96-145571e29d72',
    title: 'Salary',
    date: '2024-03-15',
    amount: '+$3500',
    isIncome: true,
  },
  {
    id: '586f394a0f-3da1-471f-bd96-145571e29d72',
    title: 'Gym Membership',
    date: '2024-03-10',
    amount: '-$50',
    isIncome: false,
  },
  {
    id: '586f394a0f-3daa1-471f-bd96-145571e29d72',
    title: 'Gym Membership',
    date: '2024-03-10',
    amount: '-$50',
    isIncome: false,
  },
];

export default function AnalysisByDateScreen() {
  const [selected, setSelected] = useState<DateType>();

  const Item = ({ item }: any) => (
    <View
      style={{ borderColor: COLORS.border.primary }}
      className="border px-4 py-4 rounded-xl flex-row justify-between items-center"
    >
      <View className="flex-row items-center gap-4">
        <View
          style={{ backgroundColor: COLORS.accent.gray }}
          className="p-2 rounded-full"
        >
          <ICONS.category.ShoppingIcon />
        </View>
        <View>
          <KText>{item.title}</KText>
          <KText>{item.date}</KText>
        </View>
      </View>
      <KText
        color={item.isIncome ? COLORS.accent.income : COLORS.accent.expense}
      >
        {item.amount}
      </KText>
    </View>
  );
  return (
    <View
      style={{ backgroundColor: COLORS.background.secondary }}
      className="flex-1 rounded-t-3xl "
    >
      <View className="px-[5%] pt-6">
        <KDateTimePicker selected={selected} setSelected={setSelected} />
      </View>

      <View className="flex-1 gap-4">
        <View className="px-[5%] ">
          <KText variant="h2" fontFamily={FONTS.semiBold}>
            Transactions
          </KText>
        </View>
        <FlatList
          data={DATA}
          renderItem={({ item }) => <Item item={item} />}
          keyExtractor={item => item.id}
          contentContainerClassName="gap-3 px-[5%]"
        />
      </View>
    </View>
  );
}
