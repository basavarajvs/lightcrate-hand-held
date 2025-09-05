import { useAppTheme as useNewAppTheme, ThemeProvider as NewThemeProvider, type ThemedStyle } from "../context/ThemeContext"

// Re-export the new theme provider as the old one for backward compatibility
export const ThemeProvider = NewThemeProvider

// Re-export the new useAppTheme hook as the old one for backward compatibility
export const useAppTheme = useNewAppTheme

// Re-export the ThemedStyle type
export type { ThemedStyle }
