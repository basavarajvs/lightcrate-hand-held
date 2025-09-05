import { MD3LightTheme, MD3DarkTheme, configureFonts, MD3Theme } from 'react-native-paper';
import { colors as lightColors } from './colors';
import { colors as darkColors } from './colorsDark';

declare global {
  namespace ReactNativePaper {
    interface Theme extends MD3Theme {}
  }
}

// Define font weights as const to satisfy TypeScript
type FontWeight = 'normal' | 'bold' | '100' | '200' | '300' | '400' | '500' | '600' | '700' | '800' | '900';

// Configure custom fonts
const fontConfig = {
  displayLarge: {
    fontFamily: 'RobotoMono-Regular',
    fontSize: 57,
    fontWeight: '400' as FontWeight,
    letterSpacing: 0,
    lineHeight: 64,
  },
  displayMedium: {
    fontFamily: 'RobotoMono-Regular',
    fontSize: 45,
    fontWeight: '400' as FontWeight,
    letterSpacing: 0,
    lineHeight: 52,
  },
  // Add other text variants as needed
  labelLarge: {
    fontFamily: 'RobotoMono-Medium',
    fontSize: 14,
    fontWeight: '500' as FontWeight,
    letterSpacing: 0.1,
    lineHeight: 20,
  },
  bodyLarge: {
    fontFamily: 'RobotoMono-Regular',
    fontSize: 16,
    fontWeight: '400' as FontWeight,
    letterSpacing: 0.15,
    lineHeight: 24,
  },
  // Add default variants to satisfy TypeScript
  headlineSmall: {
    fontFamily: 'RobotoMono-Medium',
    fontSize: 24,
    fontWeight: '400' as FontWeight,
    letterSpacing: 0,
    lineHeight: 32,
  },
  bodyMedium: {
    fontFamily: 'RobotoMono-Regular',
    fontSize: 14,
    fontWeight: '400' as FontWeight,
    letterSpacing: 0.25,
    lineHeight: 20,
  },
  labelMedium: {
    fontFamily: 'RobotoMono-Medium',
    fontSize: 12,
    fontWeight: '500' as FontWeight,
    letterSpacing: 0.5,
    lineHeight: 16,
  },
};

// Light Theme
const lightTheme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: lightColors.palette.primary500,
    primaryContainer: lightColors.palette.primary100,
    onPrimary: lightColors.palette.neutral100,
    secondary: lightColors.palette.secondary500,
    secondaryContainer: lightColors.palette.secondary100,
    onSecondary: lightColors.palette.neutral100,
    error: lightColors.palette.angry500,
    errorContainer: lightColors.palette.angry100,
    onError: lightColors.palette.neutral100,
    background: lightColors.palette.neutral100,
    onBackground: lightColors.palette.neutral800,
    surface: lightColors.palette.neutral200,
    onSurface: lightColors.palette.neutral800,
    surfaceVariant: lightColors.palette.neutral200,
    onSurfaceVariant: lightColors.palette.neutral600,
    outline: lightColors.palette.neutral400,
    text: lightColors.palette.neutral800,
  },
  fonts: configureFonts({ config: fontConfig }),
  roundness: 4,
  animation: {
    scale: 1.0,
  },
};

// Dark Theme
const darkTheme = {
  ...MD3DarkTheme,
  colors: {
    ...MD3DarkTheme.colors,
    primary: darkColors.palette.primary500,
    primaryContainer: darkColors.palette.primary100,
    onPrimary: darkColors.palette.neutral100,
    secondary: darkColors.palette.secondary500,
    secondaryContainer: darkColors.palette.secondary100,
    onSecondary: darkColors.palette.neutral100,
    error: darkColors.palette.angry500,
    errorContainer: darkColors.palette.angry100,
    onError: darkColors.palette.neutral100,
    background: darkColors.palette.neutral800,
    onBackground: darkColors.palette.neutral100,
    surface: darkColors.palette.neutral700,
    onSurface: darkColors.palette.neutral100,
    surfaceVariant: darkColors.palette.neutral600,
    onSurfaceVariant: darkColors.palette.neutral300,
    outline: darkColors.palette.neutral500,
    text: darkColors.palette.neutral100,
  },
  fonts: configureFonts({ config: fontConfig }),
  roundness: 4,
  animation: {
    scale: 1.0,
  },
};

export { lightTheme, darkTheme };
