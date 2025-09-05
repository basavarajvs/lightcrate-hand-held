import { FC, useEffect } from "react"
import { Image, ImageStyle, TextStyle, View, ViewStyle } from "react-native"

import { Button } from "@/components/Button"
import { Screen } from "@/components/Screen"
import { Text } from "@/components/Text"
import { FontDebug } from "@/components/FontDebug"
import { useAuth } from "@/context/AuthContext"
import { isRTL } from "@/i18n"
import type { AppStackScreenProps } from "@/navigators/AppNavigator"
import type { ThemedStyle } from "@/theme/context"
import { useAppTheme } from "@/theme/context"
import { $styles } from "@/theme/styles"
import { useHeader } from "@/utils/useHeader"
import { useSafeAreaInsetsStyle } from "@/utils/useSafeAreaInsetsStyle"

const welcomeLogo = require("@assets/images/logo.png")
const welcomeFace = require("@assets/images/welcome-face.png")

export interface WelcomeScreenProps extends AppStackScreenProps<"Welcome"> {}

const $welcomeLogoImage: ImageStyle = {
  width: '100%',
  height: '100%',
  resizeMode: 'contain'
}

const $welcomeHeadingText: ThemedStyle<TextStyle> = (theme) => ({
  fontSize: 24,
  fontWeight: 'bold',
  fontFamily: theme.fonts?.headlineSmall?.fontFamily || "Roboto", // Fallback to a default value
  marginBottom: 8,
})

export const WelcomeScreen: FC<WelcomeScreenProps> = function WelcomeScreen(
  props,
) {
  const { themed, theme } = useAppTheme()
  const { navigation } = props
  const { logout, user } = useAuth()

  // Redirect to WMS navigator when component mounts
  useEffect(() => {
    navigation.navigate("WMS", { screen: "TaskList" })
  }, [navigation])

  function goNext() {
    navigation.navigate("WMS", { screen: "TaskList" })
  }

  useHeader(
    {
      rightTx: "common:logOut",
      onRightPress: logout,
    },
    [logout],
  )

  const $bottomContainerInsets = useSafeAreaInsetsStyle(["bottom"])

  const renderContent = () => (
    <>
      <View style={themed($welcomeLogo)}>
        <Image style={$welcomeLogoImage} source={welcomeLogo} resizeMode="contain" />
      </View>
      <View style={themed($welcomeHeading)}>
        <Text 
          testID="welcome-heading" 
          style={themed($welcomeHeadingText)} 
          tx="welcomeScreen:readyForLaunch" 
        />
        <Text tx="welcomeScreen:exciting" />
      </View>
      <Image 
        style={$welcomeFace} 
        source={welcomeFace} 
        resizeMode="contain" 
        tintColor={theme.colors?.onSurface || "#000000"} // Fallback to a default value 
      />

      <View style={themed([$bottomContainer, $bottomContainerInsets])}>
        <Text tx="welcomeScreen:postscript" size="md" />
        <Button
          testID="next-screen-button"
          preset="reversed"
          tx="welcomeScreen:letsGo"
          onPress={goNext}
        />
        <Text preset="formHelper" style={themed($roleText)}>
          Welcome, {user?.name}! Role: {user?.role}
        </Text>
        
        {/* Font Debug Section - Only shown in development */}
        {__DEV__ && (
          <View style={{ marginTop: 30, marginBottom: 10 }}>
            <FontDebug />
          </View>
        )}
      </View>
    </>
  )

  if (__DEV__) {
    return (
      <Screen
        style={themed($styles.flex1)}
        contentContainerStyle={themed([$styles.flex1, $topContainer])}
        safeAreaEdges={["top"]}
      >
        {renderContent()}
      </Screen>
    )
  }

  return (
    <Screen preset="fixed" contentContainerStyle={$styles.flex1}>
      <View style={themed($topContainer)}>
        {renderContent()}
      </View>
    </Screen>
  )
}

const $topContainer: ThemedStyle<ViewStyle> = (theme) => ({
  flexShrink: 1,
  flexGrow: 1,
  flexBasis: "57%",
  justifyContent: "center",
  paddingHorizontal: theme.spacing.lg,
})

const $bottomContainer: ThemedStyle<ViewStyle> = (theme) => ({
  flexShrink: 1,
  flexGrow: 0,
  flexBasis: "43%",
  backgroundColor: theme.colors?.background || "#FFFFFF", // Fallback to a default value
  borderTopLeftRadius: 16,
  borderTopRightRadius: 16,
  paddingHorizontal: theme.spacing?.lg || 16, // Fallback to a default value
  justifyContent: "space-around",
})

const $welcomeLogo: ThemedStyle<ImageStyle> = (theme) => ({
  height: 88,
  width: "100%",
  marginBottom: theme.spacing?.xxl || 24, // Fallback to a default value
})

const $welcomeFace: ImageStyle = {
  height: 169,
  width: 269,
  position: "absolute",
  bottom: -47,
  right: -80,
  transform: [{ scaleX: isRTL ? -1 : 1 }],
}

const $welcomeHeading: ThemedStyle<TextStyle> = (theme) => ({
  marginBottom: theme.spacing?.md || 12, // Fallback to a default value
})

const $roleText: ThemedStyle<TextStyle> = (theme) => ({
  marginTop: theme.spacing?.md || 12, // Fallback to a default value
  textAlign: "center",
})
