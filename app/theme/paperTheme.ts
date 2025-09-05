import { 
  MD3LightTheme, 
  MD3DarkTheme, 
  configureFonts,
  type MD3Theme
} from 'react-native-paper';
import { colors } from './colors';

type FontWeight = 'normal' | 'bold' | '100' | '200' | '300' | '400' | '500' | '600' | '700' | '800' | '900';

interface FontConfig {
  fontFamily: string;
  fontSize: number;
  fontWeight: FontWeight;
  letterSpacing: number;
  lineHeight: number;
}

// Configure custom fonts
const fontConfig: Record<string, FontConfig> = {
  displayLarge: {
    fontFamily: 'RobotoMono-Regular',
    fontSize: 57,
    fontWeight: '400' as const,
    letterSpacing: 0,
    lineHeight: 64,
  },
  displayMedium: {
    fontFamily: 'RobotoMono-Regular',
    fontSize: 45,
    fontWeight: '400' as const,
    letterSpacing: 0,
    lineHeight: 52,
  },
  displaySmall: {
    fontFamily: 'RobotoMono-Medium',
    fontSize: 36,
    fontWeight: '500' as const,
    letterSpacing: 0,
    lineHeight: 44,
  },
  headlineLarge: {
    fontFamily: 'RobotoMono-Regular',
    fontSize: 32,
    fontWeight: '400' as const,
    letterSpacing: 0,
    lineHeight: 40,
  },
  headlineMedium: {
    fontFamily: 'RobotoMono-Regular',
    fontSize: 28,
    fontWeight: '400' as const,
    letterSpacing: 0,
    lineHeight: 36,
  },
  headlineSmall: {
    fontFamily: 'RobotoMono-Medium',
    fontSize: 24,
    fontWeight: '500' as const,
    letterSpacing: 0,
    lineHeight: 32,
  },
  titleLarge: {
    fontFamily: 'RobotoMono-Regular',
    fontSize: 22,
    fontWeight: '400' as const,
    letterSpacing: 0,
    lineHeight: 28,
  },
  titleMedium: {
    fontFamily: 'RobotoMono-Medium',
    fontSize: 16,
    fontWeight: '500' as const,
    letterSpacing: 0.15,
    lineHeight: 24,
  },
  titleSmall: {
    fontFamily: 'RobotoMono-Medium',
    fontSize: 14,
    fontWeight: '500' as const,
    letterSpacing: 0.1,
    lineHeight: 20,
  },
  labelLarge: {
    fontFamily: 'RobotoMono-Medium',
    fontSize: 14,
    fontWeight: '500' as const,
    letterSpacing: 0.1,
    lineHeight: 20,
  },
  labelMedium: {
    fontFamily: 'RobotoMono-Medium',
    fontSize: 12,
    fontWeight: '500' as const,
    letterSpacing: 0.5,
    lineHeight: 16,
  },
  labelSmall: {
    fontFamily: 'RobotoMono-Medium',
    fontSize: 11,
    fontWeight: '500' as const,
    letterSpacing: 0.5,
    lineHeight: 16,
  },
  bodyLarge: {
    fontFamily: 'RobotoMono-Regular',
    fontSize: 16,
    fontWeight: '400' as const,
    letterSpacing: 0.15,
    lineHeight: 24,
  },
  bodyMedium: {
    fontFamily: 'RobotoMono-Regular',
    fontSize: 14,
    fontWeight: '400' as const,
    letterSpacing: 0.25,
    lineHeight: 20,
  },
  bodySmall: {
    fontFamily: 'RobotoMono-Regular',
    fontSize: 12,
    fontWeight: '400' as const,
    letterSpacing: 0.4,
    lineHeight: 16,
  },
};

// Light Theme
const lightTheme: MD3Theme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: theme.colors.palette.primary500,
    primaryContainer: theme.colors.palette.primary100,
    secondary: theme.colors.palette.secondary500,
    secondaryContainer: theme.colors.palette.secondary200,
    error: theme.colors.palette.angry500,
    errorContainer: theme.colors.palette.angry100,
    background: theme.colors.palette.neutral100,
    surface: theme.colors.palette.neutral100,
    surfaceVariant: theme.colors.palette.neutral200,
    onSurface: theme.colors.palette.neutral800,
    onSurfaceVariant: theme.colors.palette.neutral600,
    outline: theme.colors.palette.neutral400,
    outlineVariant: theme.colors.palette.neutral300,
    onPrimary: theme.colors.palette.neutral100,
    onPrimaryContainer: theme.colors.palette.primary500,
    onSecondary: theme.colors.palette.neutral100,
    onSecondaryContainer: theme.colors.palette.secondary500,
    onError: theme.colors.palette.neutral100,
    onErrorContainer: theme.colors.palette.angry500,
    onBackground: theme.colors.palette.neutral800,
    surfaceDisabled: theme.colors.palette.neutral300,
    onSurfaceDisabled: theme.colors.palette.neutral500,
    elevation: {
      level0: 'transparent',
      level1: 'transparent',
      level2: 'transparent',
      level3: 'transparent',
      level4: 'transparent',
      level5: 'transparent',
    },
  },
  fonts: configureFonts({ config: fontConfig }),
};

// Dark Theme
const darkTheme: MD3Theme = {
  ...MD3DarkTheme,
  colors: {
    ...MD3DarkTheme.colors,
    primary: theme.colors.palette.primary500,
    primaryContainer: theme.colors.palette.primary600,
    secondary: theme.colors.palette.secondary400,
    secondaryContainer: theme.colors.palette.secondary500,
    error: theme.colors.palette.angry500,
    errorContainer: theme.colors.palette.angry100,
    background: theme.colors.palette.neutral800,
    surface: theme.colors.palette.neutral700,
    surfaceVariant: theme.colors.palette.neutral600,
    onSurface: theme.colors.palette.neutral100,
    onSurfaceVariant: theme.colors.palette.neutral300,
    outline: theme.colors.palette.neutral500,
    outlineVariant: theme.colors.palette.neutral700,
    onPrimary: theme.colors.palette.neutral100,
    onPrimaryContainer: theme.colors.palette.primary100,
    onSecondary: theme.colors.palette.neutral100,
    onSecondaryContainer: theme.colors.palette.secondary200,
    onError: theme.colors.palette.neutral100,
    onErrorContainer: theme.colors.palette.angry100,
    onBackground: theme.colors.palette.neutral100,
    surfaceDisabled: theme.colors.palette.neutral600,
    onSurfaceDisabled: theme.colors.palette.neutral400,
    elevation: {
      level0: 'transparent',
      level1: 'transparent',
      level2: 'transparent',
      level3: 'transparent',
      level4: 'transparent',
      level5: 'transparent',
    }
  },
  fonts: configureFonts({ config: fontConfig }),
};

export { lightTheme, darkTheme };
