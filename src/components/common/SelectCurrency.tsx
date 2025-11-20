import { ScrollView, TouchableOpacity, View } from 'react-native';
import KModal from '../global/KModal';
import { screenHeight } from '../../utils/dimensions';
import KText from '../global/KText';
import { FONTS } from '../../constants/fonts';
import { useCurrency } from '../../context/CurrencyContext';
import { currencies } from '../../constants/currencies';
import { useThemeColors } from '../../constants/theme';
import { COLOR_PALETTE } from '../../constants/colors';

export default function SelectCurrency({ showModal, setShowModal }: any) {
  const { selectedCurrency, setSelectedCurrency } = useCurrency();
  const { card, border, activeButton } = useThemeColors();
  return (
    <KModal visible={showModal} onClose={() => setShowModal(false)}>
      <View style={{ height: screenHeight * 0.7 }}>
        <View className="flex-row items-center gap-2 py-4">
          <KText>{selectedCurrency}</KText>
          <KText variant="h2" fontFamily={FONTS.semiBold}>
            Select Currency
          </KText>
        </View>

        <ScrollView>
          {Object.entries(currencies).map(([code, { symbol, name }]) => (
            <TouchableOpacity
              key={code}
              onPress={() => {
                setSelectedCurrency(code as keyof typeof currencies);
                setShowModal(false);
              }}
              style={{
                borderColor: border,
                backgroundColor:
                  selectedCurrency === code ? activeButton : card,
              }}
              className="border px-4 py-3 my-2 rounded-full"
            >
              <KText
                variant="h3"
                style={{
                  color:
                    selectedCurrency === code
                      ? COLOR_PALETTE.LIGHT.text.white
                      : COLOR_PALETTE.DARK.text.black,
                }}
              >
                {symbol} {name}
              </KText>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>
    </KModal>
  );
}
