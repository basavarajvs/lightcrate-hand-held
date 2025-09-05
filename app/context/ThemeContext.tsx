import React, { createContext, useContext, useState, useMemo, useCallback } from 'react';
import { StyleProp } from 'react-native';
import { useColorScheme } from 'react-native';
import { 
  MD3LightTheme, 
  MD3DarkTheme, 
  Provider as PaperProvider,
  MD3Theme,
  adaptNavigationTheme,
  configureFonts,
  type MD3Theme as PaperTheme,
} from 'react-native-paper';
import { lightTheme, darkTheme } from '../theme/appTheme';

// Extend the theme type
declare global {
  namespace ReactNativePaper {
    interface ThemeColors {
      primary: string;
      background: string;
      card: string;
      text: string;
      border: string;
      notification: string;
      [key: string]: any; // Allow additional color properties
    }
  }
}

// Define ThemedStyle type
export type ThemedStyle<T> = (theme: MD3Theme) => T;

type ThemeType = 'light' | 'dark' | 'system';

interface ThemeContextType {
  theme: MD3Theme;
  themeType: ThemeType;
  isDark: boolean;
  setThemeType: (type: ThemeType) => void;
  toggleTheme: () => void;
  themed: <T>(styleOrStyleFn: ThemedStyle<T> | StyleProp<T>) => T;
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

// Custom hook to use the theme
export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

// Alias for backward compatibility
export const useAppTheme = useTheme;

// Create a combined theme provider that handles both paper and our custom theme
export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const systemColorScheme = useColorScheme();
  const [themeType, setThemeType] = useState<ThemeType>('system');
  
  // Determine the current theme based on theme type and system settings
  const isDark = themeType === 'system' 
    ? systemColorScheme === 'dark' 
    : themeType === 'dark';
  
  // Use the appropriate theme based on the dark/light mode
  const currentTheme = isDark ? darkTheme : lightTheme;

  // Create a combined theme that works with both Paper and our app
  const theme = useMemo<MD3Theme>(() => ({
    ...currentTheme,
    // Ensure all required theme properties are included
    dark: isDark,
    mode: isDark ? 'adaptive' : 'exact',
    // Merge colors, allowing our theme to override Paper's defaults
    colors: {
      ...(isDark ? MD3DarkTheme.colors : MD3LightTheme.colors),
      ...currentTheme.colors,
    },
  }), [currentTheme, isDark]);

  // Create a themed function
  const themed = useCallback(<T,>(styleOrStyleFn: ThemedStyle<T> | StyleProp<T>) => {
    if (typeof styleOrStyleFn === 'function') {
      return (styleOrStyleFn as ThemedStyle<T>)(theme);
    }
    return styleOrStyleFn as T;
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setThemeType(prev => {
      const newTheme = prev === 'dark' ? 'light' : 'dark';
      // You can save to AsyncStorage here
      // AsyncStorage.setItem('theme', newTheme);
      return newTheme;
    });
  }, []);

  const value = useMemo<ThemeContextType>(() => ({
    theme,
    themeType,
    isDark,
    setThemeType,
    toggleTheme,
    themed,
  }), [theme, themeType, isDark, toggleTheme, themed]);

  return (
    <PaperProvider theme={theme}>
      <ThemeContext.Provider value={value}>
        {children}
      </ThemeContext.Provider>
    </PaperProvider>
  );
};

