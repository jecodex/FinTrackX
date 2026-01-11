import { ScrollView, TouchableOpacity, View } from 'react-native';
import KModal from '../global/KModal';
import { screenHeight } from '../../utils/dimensions';
import KText from '../global/KText';
import { FONTS } from '../../constants/fonts';
import { useCurrency } from '../../context/CurrencyContext';
import { currencies } from '../../constants/currencies';
import { useThemeColors } from '../../constants/theme';

export default function SelectCurrency({ showModal, setShowModal }: any) {
  const { selectedCurrency, setSelectedCurrency } = useCurrency();
  const { activeButton } = useThemeColors();

  const handleCurrencySelect = (code: keyof typeof currencies) => {
    setSelectedCurrency(code);
    setShowModal(false);
  };

  return (
    <KModal visible={showModal} onClose={() => setShowModal(false)}>
      <View 
        style={{ 
          height: screenHeight * 0.7,
          backgroundColor: '#FFFFFF',
          borderRadius: 12,
          padding: 16,
        }}
      >
        {/* Header */}
        <View className="flex-row items-center gap-2 pb-4 border-b border-gray-200">
          <KText 
            variant="h2" 
            fontFamily={FONTS.semiBold}
            style={{ color: '#000000' }}
          >
            Select Currency
          </KText>
        </View>

        {/* Currency List */}
        <ScrollView 
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingTop: 12 }}
        >
          {Object.entries(currencies).map(([code, { symbol, name }]) => {
            const isSelected = selectedCurrency === code;
            return (
              <TouchableOpacity
                key={code}
                onPress={() => handleCurrencySelect(code as keyof typeof currencies)}
                style={{
                  borderColor: isSelected ? activeButton : '#E5E5E5',
                  backgroundColor: isSelected ? activeButton : '#FFFFFF',
                  borderWidth: isSelected ? 2 : 1,
                }}
                className="px-4 py-3 my-1.5 rounded-lg"
              >
                <View className="flex-row justify-between items-center">
                  <KText
                    variant="h3"
                    fontFamily={isSelected ? FONTS.semiBold : FONTS.regular}
                    style={{
                      color: isSelected 
                        ? '#FFFFFF' 
                        : '#333333',
                    }}
                  >
                    {name}
                  </KText>
                  <KText
                    variant="h3"
                    fontFamily={isSelected ? FONTS.semiBold : FONTS.regular}
                    style={{
                      color: isSelected 
                        ? '#FFFFFF' 
                        : '#666666',
                    }}
                  >
                    {symbol}
                  </KText>
                </View>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>
    </KModal>
  );
}