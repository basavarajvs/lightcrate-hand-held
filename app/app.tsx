/* eslint-disable import/first */
/**
 * Welcome to the main entry point of the app. In this file, we'll
 * be kicking off our app.
 *
 * Most of this file is boilerplate and you shouldn't need to modify
 * it very often. But take some time to look through and understand
 * what is going on here.
 *
 * The app navigation resides in ./app/navigators, so head over there
 * if you're interested in adding screens and navigators.
 */
if (__DEV__) {
  // Load Reactotron in development only.
  // Note that you must be using metro's `inlineRequires` for this to work.
  // If you turn it off in metro.config.js, you'll have to manually import it.
  require("./devtools/ReactotronConfig.ts")
}
import "./utils/gestureHandler"

import { useEffect, useState, useMemo } from "react"
import { ActivityIndicator, View, Platform } from "react-native"
import { useFonts } from "expo-font"
import * as Linking from "expo-linking"
import { KeyboardProvider } from "react-native-keyboard-controller"
import { initialWindowMetrics, SafeAreaProvider } from "react-native-safe-area-context"
import { PaperProvider } from "react-native-paper"

import { AuthProvider } from "./context/AuthContext"
import { ThemeProvider, useTheme } from "./context/ThemeContext"
import { initI18n } from "./i18n"
import { AppNavigator } from "./navigators/AppNavigator"
import { useNavigationPersistence } from "./navigators/navigationUtilities"
import { customFontsToLoad } from "./theme/typography"
import { loadDateFnsLocale } from "./utils/formatDate"
import * as storage from "./utils/storage"

export const NAVIGATION_PERSISTENCE_KEY = "NAVIGATION_STATE"

// Web linking configuration
const prefix = Linking.createURL("/")
const config = {
  screens: {
    Login: {
      path: "",
    },
    Welcome: "welcome",
    Demo: {
      screens: {
        DemoShowroom: {
          path: "showroom/:queryIndex?/:itemIndex?",
        },
        DemoDebug: "debug",
        DemoPodcastList: "podcast",
        DemoCommunity: "community",
      },
    },
  },
}

/**
 * This is the root component of our app.
 * @param {AppProps} props - The props for the `App` component.
 * @returns {JSX.Element} The rendered `App` component.
 */
// Wrapper component to apply theme
const AppContent = () => {
  return <AppNavigator />;
};

export function App() {
  const {
    initialNavigationState,
    onNavigationStateChange,
    isRestored,
  } = useNavigationPersistence(storage, NAVIGATION_PERSISTENCE_KEY)

  const [areFontsLoaded] = useFonts(customFontsToLoad)
  const [isDateLocaleLoaded, setDateLocaleLoaded] = useState(false)
  const [isI18nInitialized, setIsI18nInitialized] = useState(false)

  useEffect(() => {
    const loadLocale = async () => {
      await loadDateFnsLocale()
      setDateLocaleLoaded(true)
    }
    loadLocale()
  }, [])

  useEffect(() => {
    const initI18nAsync = async () => {
      await initI18n()
      setIsI18nInitialized(true)
    }
    initI18nAsync()
  }, [])

  const isLoading = !areFontsLoaded || !isDateLocaleLoaded || !isRestored || !isI18nInitialized

  if (isLoading) {
    return (
      <SafeAreaProvider initialMetrics={initialWindowMetrics}>
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
          <ActivityIndicator size="large" />
        </View>
      </SafeAreaProvider>
    )
  }

  return (
    <SafeAreaProvider initialMetrics={initialWindowMetrics}>
      <KeyboardProvider statusBarTranslucent>
        <ThemeProvider>
          <PaperProvider>
            <AuthProvider>
              <AppContent />
            </AuthProvider>
          </PaperProvider>
        </ThemeProvider>
      </KeyboardProvider>
    </SafeAreaProvider>
  )
}
