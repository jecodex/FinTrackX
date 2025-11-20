import './global.css';
import { AuthProvider } from './src/context/AuthContext';
import { CurrencyProvider } from './src/context/CurrencyContext';
import { ThemeProvider } from './src/context/ThemeContext';
import RootNavigator from './src/navination/RootNavigator';

export default function App() {
  return (
    <AuthProvider>
      <CurrencyProvider>
        <ThemeProvider>
          <RootNavigator />
        </ThemeProvider>
      </CurrencyProvider>
    </AuthProvider>
  );
}
