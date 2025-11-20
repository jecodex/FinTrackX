// import React, {
//   createContext,
//   useState,
//   useEffect,
//   useContext,
//   ReactNode,
// } from 'react';
// import { MMKV } from 'react-native-mmkv';

// // Create MMKV storage instance
// const storage = new MMKV();

// // Context Type
// interface AuthContextType {
//   token: string | null;
//   isAuthenticated: boolean;
//   isLoading: boolean;
//   login: (newToken: string) => void;
//   logout: () => void;
// }

// // Create Context
// const AuthContext = createContext<AuthContextType | undefined>(undefined);

// // Hook to use Auth Context
// export const useAuth = (): AuthContextType => {
//   const context = useContext(AuthContext);
//   if (!context) throw new Error('useAuth must be used within an AuthProvider');
//   return context;
// };

// // AuthProvider Props
// interface AuthProviderProps {
//   children: ReactNode;
// }

// // AuthProvider Component
// export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
//   const [token, setToken] = useState<string | null>(null);
//   const [isLoading, setIsLoading] = useState<boolean>(true);

//   // On App Start → Read token from MMKV
//   useEffect(() => {
//     try {
//       const storedToken = storage.getString('auth_token');
//       if (storedToken) setToken(storedToken);
//     } catch (error) {
//       console.error('Error reading token from storage:', error);
//     } finally {
//       setIsLoading(false);
//     }
//   }, []);

//   // Login → Save token in MMKV
//   const login = (newToken: string) => {
//     try {
//       storage.set('auth_token', newToken);
//       setToken(newToken);
//     } catch (error) {
//       console.error('Error saving token:', error);
//     }
//   };

//   // Logout → Remove token from MMKV
//   const logout = () => {
//     try {
//       storage.delete('auth_token');
//       setToken(null);
//     } catch (error) {
//       console.error('Error removing token:', error);
//     }
//   };

//   const contextValue: AuthContextType = {
//     token,
//     isAuthenticated: !!token,
//     isLoading,
//     login,
//     logout,
//   };

//   return (
//     <AuthContext.Provider value={contextValue}>{children}</AuthContext.Provider>
//   );
// };

import React, {
  createContext,
  useState,
  useEffect,
  useContext,
  ReactNode,
} from 'react';
import { MMKV } from 'react-native-mmkv';

// MMKV instance
const storage = new MMKV();

// Context type
interface UserInfo {
  name: string | null;
  email: string | null;
  picture: string | null;
}

interface AuthContextType {
  token: string | null;
  user: UserInfo | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (token: string, userData: UserInfo) => void;
  logout: () => void;
}

// Create context
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Custom hook
export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};

// Provider props
interface AuthProviderProps {
  children: ReactNode;
}

// Main Provider
export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<UserInfo | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Load token + user info from storage
  useEffect(() => {
    try {
      const storedToken = storage.getString('auth_token');
      const storedUser = storage.getString('user_info');
      if (storedToken) setToken(storedToken);
      if (storedUser) setUser(JSON.parse(storedUser));
    } catch (error) {
      console.error('Error loading auth data:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Login → save token + user info
  const login = (newToken: string, userData: UserInfo) => {
    try {
      storage.set('auth_token', newToken);
      storage.set('user_info', JSON.stringify(userData));
      setToken(newToken);
      setUser(userData);
    } catch (error) {
      console.error('Error saving auth data:', error);
    }
  };

  // Logout → clear both
  const logout = () => {
    try {
      storage.delete('auth_token');
      storage.delete('user_info');
      setToken(null);
      setUser(null);
    } catch (error) {
      console.error('Error removing auth data:', error);
    }
  };

  const contextValue: AuthContextType = {
    token,
    user,
    isAuthenticated: !!token,
    isLoading,
    login,
    logout,
  };

  return (
    <AuthContext.Provider value={contextValue}>{children}</AuthContext.Provider>
  );
};
