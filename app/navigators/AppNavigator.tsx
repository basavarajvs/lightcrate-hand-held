/**
 * The app navigator (formerly "AppNavigator" and "MainNavigator") is used for the primary
 * navigation flows of your app.
 * Generally speaking, it will contain an auth flow (registration, login, forgot password)
 * and a "main" flow which the user will use once logged in.
 */
import React, { ComponentProps, useRef } from "react"
import {
  NavigationContainer,
  NavigationContainerRef,
  NavigatorScreenParams,
  DefaultTheme as NavigationDefaultTheme,
  DarkTheme as NavigationDarkTheme,
  type Theme as NavigationTheme,
} from "@react-navigation/native"
import { createNativeStackNavigator, NativeStackScreenProps } from "@react-navigation/native-stack"

import Config from "@/config"
import { useTheme } from "../context/ThemeContext"
import { ErrorBoundary } from "@/screens/ErrorScreen/ErrorBoundary"
import { WelcomeScreen } from "@/screens/WelcomeScreen"
import { LoginScreen } from "@/screens/LoginScreen"
import { useAuth } from "@/context/AuthContext"

import { WMSNavigator, WMSTabParamList } from "./WMSNavigator"
import { useBackButtonHandler } from "./navigationUtilities"

// Define Demo tab param list if needed
type DemoTabParamList = {
  DemoShowroom: { path: string }
  DemoDebug: undefined
  DemoPodcastList: undefined
  DemoCommunity: undefined
}

/**
 * This type allows TypeScript to know what routes are defined in this navigator
 * as well as what properties (if any) they might take when navigating to them.
 *
 * For more information, see this documentation:
 *   https://reactnavigation.org/docs/params/
 *   https://reactnavigation.org/docs/typescript#type-checking-the-navigator
 *   https://reactnavigation.org/docs/typescript/#organizing-types
 */
export type AppStackParamList = {
  Welcome: undefined
  Login: undefined // @demo remove-current-line
  Demo: NavigatorScreenParams<DemoTabParamList> // @demo remove-current-line
  WMS: NavigatorScreenParams<WMSTabParamList> // Main WMS navigator for authenticated users
  // 🔥 Your screens go here
  // IGNITE_GENERATOR_ANCHOR_APP_STACK_PARAM_LIST
}

/**
 * This is a list of all the route names that will exit the app if the back button
 * is pressed while in that screen. Only affects Android.
 */
const exitRoutes = Config.exitRoutes

export type AppStackScreenProps<T extends keyof AppStackParamList> = NativeStackScreenProps<
  AppStackParamList,
  T
>

// Documentation: https://reactnavigation.org/docs/stack-navigator/
const Stack = createNativeStackNavigator<AppStackParamList>()

const AppStack = () => {
  const { isAuthenticated } = useAuth?.() || { isAuthenticated: false }
  const { theme } = useTheme()

  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        navigationBarColor: theme.colors.background,
        contentStyle: {
          backgroundColor: theme.colors.background,
        },
      }}
      initialRouteName={isAuthenticated ? "WMS" : "Login"} 
    >
      {isAuthenticated ? (
        <>
          <Stack.Screen name="Welcome" component={WelcomeScreen} />
          <Stack.Screen name="WMS" component={WMSNavigator} />
        </>
      ) : (
        <Stack.Screen name="Login" component={LoginScreen} />
      )}
      {/** 🔥 Your screens go here */}
      {/* IGNITE_GENERATOR_ANCHOR_APP_STACK_SCREENS */}
    </Stack.Navigator>
  )
}

export interface NavigationProps
  extends Partial<ComponentProps<typeof NavigationContainer>> {
  linking?: {
    prefixes: string[]
    config: {
      screens: {
        Login: {
          path: string
        }
        Welcome: string
        WMS: string
      }
    }
  }
  initialState?: any
  onStateChange?: (state: any) => void
}

// Create a mapping from our theme to react-navigation theme
const getNavigationTheme = (isDark: boolean): NavigationTheme => {
  const baseTheme = isDark ? NavigationDarkTheme : NavigationDefaultTheme;
  return {
    ...baseTheme,
    colors: {
      ...baseTheme.colors,
      primary: isDark ? '#E8C1B4' : '#C76542',
      background: isDark ? '#121212' : '#F4F2F1',
      card: isDark ? '#1E1E1E' : '#FFFFFF',
      text: isDark ? '#FFFFFF' : '#191015',
      border: isDark ? '#3C3836' : '#D7CEC9',
      notification: isDark ? '#FF8A65' : '#C03403',
    },
  };
};

// Create a typed navigation ref
const navigationRef = useRef<any>(null);

export const AppNavigator = (props: NavigationProps) => {
  const { isDark } = useTheme();
  const navigationTheme = getNavigationTheme(isDark);
  
  useBackButtonHandler((routeName) => exitRoutes.includes(routeName));

  return (
    <NavigationContainer
      ref={navigationRef as any}
      theme={navigationTheme}
      {...props}
    >
      <ErrorBoundary catchErrors={Config.catchErrors}>
        <AppStack />
      </ErrorBoundary>
    </NavigationContainer>
  )
}
