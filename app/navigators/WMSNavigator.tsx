import { TextStyle, ViewStyle } from "react-native"
import { BottomTabScreenProps, createBottomTabNavigator } from "@react-navigation/bottom-tabs"
import { CompositeScreenProps } from "@react-navigation/native"
import { useSafeAreaInsets } from "react-native-safe-area-context"

import { Icon } from "@/components/Icon"
import { translate } from "@/i18n/translate"
import type { ThemedStyle } from "@/theme/context"
import { useAppTheme } from "@/theme/context"

import { AppStackParamList, AppStackScreenProps } from "./AppNavigator"

// Import role-based screens
import { TaskListScreen } from "@/screens/Picker/TaskListScreen"
import { MoveTasksScreen } from "@/screens/Forklift/MoveTasksScreen"
import { InboundShipmentsScreen } from "@/screens/Receiving/InboundShipmentsScreen"
import { ScanToLoadScreen } from "@/screens/Shipping/ScanToLoadScreen"
import { CycleCountScreen } from "@/screens/Inventory/CycleCountScreen"

export type WMSTabParamList = {
  // Picker screens
  TaskList: undefined
  
  // Forklift screens
  MoveTasks: undefined
  
  // Receiving screens
  InboundShipments: undefined
  
  // Shipping screens
  ScanToLoad: undefined
  
  // Inventory screens
  CycleCount: undefined
}

/**
 * Helper for automatically generating navigation prop types for each route.
 */
export type WMSTabScreenProps<T extends keyof WMSTabParamList> = CompositeScreenProps<
  BottomTabScreenProps<WMSTabParamList, T>,
  AppStackScreenProps<keyof AppStackParamList>
>

const Tab = createBottomTabNavigator<WMSTabParamList>()

/**
 * This is the main navigator for the WMS screens with a bottom tab bar.
 * Each tab represents a different role in the warehouse.
 */
export function WMSNavigator() {
  const { bottom } = useSafeAreaInsets()
  const { themed, theme } = useAppTheme()

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarHideOnKeyboard: true,
        tabBarStyle: themed([$tabBar, { height: bottom + 70 }]),
        tabBarActiveTintColor: theme.colors?.onSurface || "#000000", // Fallback to a default value
        tabBarInactiveTintColor: theme.colors?.onSurface || "#000000", // Fallback to a default value
        tabBarLabelStyle: themed($tabBarLabel),
        tabBarItemStyle: themed($tabBarItem),
      }}
    >
      <Tab.Screen
        name="TaskList"
        component={TaskListScreen}
        options={{
          tabBarLabel: "Picker",
          tabBarIcon: ({ focused }) => (
            <Icon
              icon="checklist"
              color={focused ? theme.colors?.primary : theme.colors?.onSurfaceVariant}
              size={30}
            />
          ),
        }}
      />

      <Tab.Screen
        name="MoveTasks"
        component={MoveTasksScreen}
        options={{
          tabBarLabel: "Forklift",
          tabBarIcon: ({ focused }) => (
            <Icon
              icon="move"
              color={focused ? theme.colors?.primary : theme.colors?.onSurfaceVariant}
              size={30}
            />
          ),
        }}
      />

      <Tab.Screen
        name="InboundShipments"
        component={InboundShipmentsScreen}
        options={{
          tabBarLabel: "Receiving",
          tabBarIcon: ({ focused }) => (
            <Icon
              icon="receive"
              color={focused ? theme.colors?.primary : theme.colors?.onSurfaceVariant}
              size={30}
            />
          ),
        }}
      />

      <Tab.Screen
        name="ScanToLoad"
        component={ScanToLoadScreen}
        options={{
          tabBarLabel: "Shipping",
          tabBarIcon: ({ focused }) => (
            <Icon
              icon="shipping"
              color={focused ? theme.colors?.primary : theme.colors?.onSurfaceVariant}
              size={30}
            />
          ),
        }}
      />

      <Tab.Screen
        name="CycleCount"
        component={CycleCountScreen}
        options={{
          tabBarLabel: "Inventory",
          tabBarIcon: ({ focused }) => (
            <Icon
              icon="inventory"
              color={focused ? theme.colors?.primary : theme.colors?.onSurfaceVariant}
              size={30}
            />
          ),
        }}
      />
    </Tab.Navigator>
  )
}

const $tabBar: ThemedStyle<ViewStyle> = (theme) => ({
  backgroundColor: theme.colors?.background || "#FFFFFF", // Fallback to a default value
  borderTopColor: theme.colors?.transparent || "rgba(0, 0, 0, 0)", // Fallback to a default value
})

const $tabBarItem: ThemedStyle<ViewStyle> = (theme) => ({
  paddingTop: theme.spacing?.md || 12, // Fallback to a default value
})

const $tabBarLabel: ThemedStyle<TextStyle> = (theme) => ({
  fontSize: 12,
  fontFamily: theme.fonts?.labelMedium?.fontFamily || "Roboto", // Fallback to a default value
  lineHeight: 16,
  color: theme.colors?.onSurface || "#000000", // Fallback to a default value
})