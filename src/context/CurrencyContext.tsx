import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from 'react';
import { currencies } from '../constants/currencies';
import { MMKV } from 'react-native-mmkv';

const storage = new MMKV();

type CurrencyCode = keyof typeof currencies;

interface CurrencyContextType {
  selectedCurrency: CurrencyCode;
  setSelectedCurrency: (code: CurrencyCode) => void;
  currencyInfo: (typeof currencies)[CurrencyCode];
}

interface ProviderProps {
  children: ReactNode;
}

const CurrencyContext = createContext<CurrencyContextType | undefined>(
  undefined,
);

export const CurrencyProvider: React.FC<ProviderProps> = ({ children }) => {
  const [selectedCurrency, setSelectedCurrencyState] =
    useState<CurrencyCode>('USD');

  // Load saved currency from MMKV
  useEffect(() => {
    const savedCurrency = storage.getString('currency');
    if (savedCurrency && savedCurrency in currencies) {
      setSelectedCurrencyState(savedCurrency as CurrencyCode);
    }
  }, []);

  // Update and persist currency
  const setSelectedCurrency = (code: CurrencyCode) => {
    setSelectedCurrencyState(code);
    storage.set('currency', code);
  };

  const value: CurrencyContextType = {
    selectedCurrency,
    setSelectedCurrency,
    currencyInfo: currencies[selectedCurrency],
  };

  return (
    <CurrencyContext.Provider value={value}>
      {children}
    </CurrencyContext.Provider>
  );
};

export const useCurrency = (): CurrencyContextType => {
  const context = useContext(CurrencyContext);
  if (!context)
    throw new Error('useCurrency must be used within a CurrencyProvider');
  return context;
};
