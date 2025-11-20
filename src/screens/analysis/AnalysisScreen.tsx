import { ScrollView, TouchableOpacity, View } from 'react-native';
import React, { useEffect, useMemo, useState } from 'react';
import AnalysisBanner from '../../components/analysis/AnalysisBanner';
import KText from '../../components/global/KText';
import { useThemeColors } from '../../constants/theme';
import KTabs from '../../components/global/KTabs';
import { BarChart } from 'react-native-gifted-charts';
import { COLOR_PALETTE } from '../../constants/colors';
import { FONTS } from '../../constants/fonts';
import SelectTransactionType from '../../components/common/SelectTransactionType';
import { processTransactionsForChart } from '../../helper/transactionAnalysis';
import { database } from '../../database/database';
import { Q } from '@nozbe/watermelondb';

type TabType = 'Daily' | 'Weekly' | 'Monthly' | 'Yearly';
type TransactionType = 'Income' | 'Expense' | 'Transfer';

export default function AnalysisScreen() {
  const [activeTab, setActiveTab] = useState<TabType>('Daily');
  const [showTypeModal, setShowTypeModal] = useState(false);
  const [selectedType, setSelectedType] = useState<TransactionType>('Income');
  const [transactions, setTransactions] = useState<any[]>([]);

  const { backgroundSecondary, card, border } = useThemeColors();

  const color =
    selectedType === 'Income'
      ? COLOR_PALETTE.ACCENT.income
      : selectedType === 'Expense'
      ? COLOR_PALETTE.ACCENT.expense
      : COLOR_PALETTE.ACCENT.transfer;

  useEffect(() => {
    const collection = database.get('transactions');

    const observable = collection
      .query(Q.where('type', selectedType))
      .observe();

    const subscription = observable.subscribe({
      next: data => {
        setTransactions(data);
      },
      error: err => {
        console.error('Error observing transactions:', err);
        setTransactions([]);
      },
    });

    return () => subscription.unsubscribe();
  }, [selectedType]);
  const barData = useMemo(
    () => processTransactionsForChart(transactions, activeTab),
    [transactions, activeTab],
  );

  const tabs: TabType[] = ['Daily', 'Weekly', 'Monthly', 'Yearly'];

  return (
    <View className="flex-1">
      <AnalysisBanner />
      <View
        style={{ backgroundColor: backgroundSecondary }}
        className="flex-1 rounded-t-3xl gap-6"
      >
        <View className="px-[5%] pt-6">
          <KTabs
            activeTab={activeTab}
            tabs={tabs}
            handleTabPress={setActiveTab}
          />
        </View>

        <ScrollView showsVerticalScrollIndicator={false}>
          <View className="px-[5%]">
            <View
              style={{ backgroundColor: card, borderColor: border }}
              className="p-7 rounded-3xl gap-4 border"
            >
              <View className="items-end">
                <TouchableOpacity
                  onPress={() => setShowTypeModal(true)}
                  style={{ borderColor: border }}
                  className="border px-4 py-2 rounded-lg"
                >
                  <KText color={color} fontFamily={FONTS.semiBold}>
                    {selectedType}
                  </KText>
                </TouchableOpacity>
              </View>

              <BarChart
                barWidth={22}
                noOfSections={3}
                barBorderRadius={4}
                frontColor={color}
                data={barData}
                yAxisThickness={0}
                xAxisThickness={0}
                yAxisTextStyle={{ fontFamily: FONTS.medium }}
                xAxisLabelTextStyle={{ fontFamily: FONTS.medium }}
              />
            </View>
          </View>
        </ScrollView>
      </View>

      <SelectTransactionType
        showModal={showTypeModal}
        setShowModal={setShowTypeModal}
        selectedType={selectedType}
        setSelectedType={setSelectedType}
      />
    </View>
  );
}
