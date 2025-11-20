// import { FlatList, TouchableOpacity, View } from 'react-native';
// import React, { useCallback } from 'react';
// import KModal from '../global/KModal';
// import { ICONS } from '../../constants/assetsPath';
// import KText from '../global/KText';
// import { FONTS } from '../../constants/fonts';
// import { screenHeight } from '../../utils/dimensions';
// import { useFocusEffect } from '@react-navigation/native';
// import { CategoryType, getCategories } from '../../helper/category';
// import { useThemeColors } from '../../constants/theme';
// import { navigate } from '../../utils/navigate';
// import { ROUTES } from '../../constants/routes';

// export default function SelectCategory({
//   showModal,
//   setShowModal,
//   activeTab,
//   selectedCategory,
//   setSelectedCategory
// }: any) {
//   const [categories, setCategories] = React.useState<any[]>([]);

//   const fetchCategories = async () => {
//     const data = await getCategories();

//     const formatted = data.map((item: any) => ({
//       id: item._raw.id,
//       name: item._raw.name,
//       type: item._raw.type as CategoryType,
//       icon: item._raw.icon,
//     }));

//     setCategories(formatted);
//   };

//   useFocusEffect(
//     useCallback(() => {
//       fetchCategories();
//     }, []),
//   );

//   const filtered = categories.filter(c => c.type === activeTab.toLowerCase());
//   const { iconWrapper } = useThemeColors();

//   return (
//     <KModal visible={showModal} onClose={() => setShowModal(false)}>
//       <View style={{ height: screenHeight * 0.8 }}>
//         <View className="flex-row justify-between items-center">
//           <View className="flex-row items-center gap-2 ">
//             <ICONS.tab.CategoryOutlineIcon />
//             <KText variant="h2" fontFamily={FONTS.semiBold}>
//               {activeTab} Category
//             </KText>
//           </View>
//           <TouchableOpacity onPress={() => navigate(ROUTES.ADD_CATEGORY)}>
//             <ICONS.common.AddCategoryIcon />
//           </TouchableOpacity>
//         </View>

//         <FlatList
//           data={filtered}
//           keyExtractor={item => item.id}
//           renderItem={({ item }) => {
//             const IconComponent =
//               ICONS.category[item.icon as keyof typeof ICONS.category];
//             return (
//               <TouchableOpacity
//                 className="rounded-xl"
//                 style={{ backgroundColor: iconWrapper }}
//               >
//                 <View className="p-3 justify-center items-center">
//                   {IconComponent ? <IconComponent /> : <KText>No Icon</KText>}
//                   <KText>{item.name}</KText>
//                 </View>
//               </TouchableOpacity>
//             );
//           }}
//           contentContainerClassName="flex-row flex-wrap gap-4 py-6"
//         />
//       </View>
//     </KModal>
//   );
// }

import { FlatList, TouchableOpacity, View } from 'react-native';
import React, { useCallback } from 'react';
import KModal from '../global/KModal';
import { ICONS } from '../../constants/assetsPath';
import KText from '../global/KText';
import { FONTS } from '../../constants/fonts';
import { screenHeight } from '../../utils/dimensions';
import { useFocusEffect } from '@react-navigation/native';
import { CategoryType, getCategories } from '../../helper/category';
import { useThemeColors } from '../../constants/theme';
import { navigate } from '../../utils/navigate';
import { ROUTES } from '../../constants/routes';

export default function SelectCategory({
  showModal,
  setShowModal,
  activeTab,
  selectedCategory,
  setSelectedCategory,
}: any) {
  const [categories, setCategories] = React.useState<any[]>([]);

  const fetchCategories = async () => {
    const data = await getCategories();

    const formatted = data.map((item: any) => ({
      id: item._raw.id,
      name: item._raw.name,
      type: item._raw.type as CategoryType,
      icon: item._raw.icon,
    }));

    setCategories(formatted);
  };

  useFocusEffect(
    useCallback(() => {
      fetchCategories();
    }, []),
  );

  const filtered = categories.filter(c => c.type === activeTab.toLowerCase());
  const { iconWrapper } = useThemeColors();

  return (
    <KModal visible={showModal} onClose={() => setShowModal(false)}>
      <View style={{ height: screenHeight * 0.8 }}>
        <View className="flex-row justify-between items-center">
          <View className="flex-row items-center gap-2 ">
            <ICONS.tab.CategoryOutlineIcon />
            <KText variant="h2" fontFamily={FONTS.semiBold}>
              {activeTab} Category
            </KText>
          </View>
          <TouchableOpacity onPress={() => navigate(ROUTES.ADD_CATEGORY)}>
            <ICONS.common.AddCategoryIcon />
          </TouchableOpacity>
        </View>

        <FlatList
          data={filtered}
          keyExtractor={item => item.id}
          numColumns={3}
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
                  {IconComponent ? <IconComponent /> : <KText>No Icon</KText>}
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
          contentContainerClassName="py-6"
        />
      </View>
    </KModal>
  );
}
