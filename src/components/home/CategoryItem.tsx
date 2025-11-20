import { TouchableOpacity, FlatList } from 'react-native';
import KText from '../global/KText';
import { FONTS } from '../../constants/fonts';
import { COLOR_PALETTE } from '../../constants/colors';
import { useThemeColors } from '../../constants/theme';
import { ICONS } from '../../constants/assetsPath';

interface CategoryItemProps {
  categories: Array<{
    id: string;
    name: string;
    icon?: string;
    type?: string;
  }>;
  activeCategoryId?: string;
  onPressCategory?: (categoryId: string) => void;
}

export default function CategoryItem({
  categories,
  activeCategoryId,
  onPressCategory,
}: CategoryItemProps) {
  const { button, activeButton } = useThemeColors();

  // Add "All" button as first element
  const categoriesWithAll = [{ id: '', name: 'All', icon: '•' }, ...categories];

  const renderCategory = ({ item }: { item: any }) => {
    const IconComponent =
      ICONS.category[item.icon as keyof typeof ICONS.category];

    return (
      <TouchableOpacity
        style={{
          backgroundColor: activeCategoryId === item.id ? activeButton : button,
        }}
        className="flex-row items-center gap-2 px-4 py-2 rounded-full"
        onPress={() => onPressCategory?.(item.id)}
      >
        {item.id === '' ? (
          <ICONS.common.DotsIcon
            color={
              activeCategoryId === item.id
                ? COLOR_PALETTE.LIGHT.icon.white
                : COLOR_PALETTE.DARK.icon.black
            }
          />
        ) : IconComponent ? (
          <IconComponent
            color={
              activeCategoryId === item.id
                ? COLOR_PALETTE.LIGHT.icon.white
                : COLOR_PALETTE.DARK.icon.black
            }
          />
        ) : (
          <ICONS.common.DotsIcon
            color={
              activeCategoryId === item.id
                ? COLOR_PALETTE.LIGHT.icon.white
                : COLOR_PALETTE.DARK.icon.black
            }
          />
        )}
        <KText
          fontFamily={FONTS.semiBold}
          color={
            activeCategoryId === item.id
              ? COLOR_PALETTE.LIGHT.text.white
              : undefined
          }
        >
          {item.name}
        </KText>
      </TouchableOpacity>
    );
  };
  return (
    <FlatList
      data={categoriesWithAll}
      keyExtractor={item => item.id}
      horizontal
      showsHorizontalScrollIndicator={false}
      renderItem={renderCategory}
      contentContainerStyle={{ gap: 12, paddingHorizontal: 8 }}
    />
  );
}
