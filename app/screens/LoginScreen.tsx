import { ComponentType, FC, useEffect, useMemo, useRef, useState } from "react"
// eslint-disable-next-line no-restricted-imports
import { TextInput, TextStyle, ViewStyle } from "react-native"

import { Button } from "@/components/Button"
import { Icon, PressableIcon } from "@/components/Icon"
import { Screen } from "@/components/Screen"
import { Text } from "@/components/Text"
import { TextField, type TextFieldAccessoryProps } from "@/components/TextField"
import { useAuth } from "@/context/AuthContext"
import type { AppStackScreenProps } from "@/navigators/AppNavigator"
import type { ThemedStyle } from "@/theme/context"
import { useAppTheme } from "@/theme/context"

interface LoginScreenProps extends AppStackScreenProps<"Login"> {}

export const LoginScreen: FC<LoginScreenProps> = () => {
  const authPasswordInput = useRef<TextInput>(null)

  const [authUsername, setAuthUsername] = useState("")
  const [authPassword, setAuthPassword] = useState("")
  const [isAuthPasswordHidden, setIsAuthPasswordHidden] = useState(true)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [attemptsCount, setAttemptsCount] = useState(0)
  const { login } = useAuth()

  const {
    themed,
    theme,
  } = useAppTheme()

  useEffect(() => {
    // Here is where you could fetch credentials from keychain or storage
    // and pre-fill the form fields.
    setAuthUsername("picker")
    setAuthPassword("password")
  }, [])

  function handleLogin() {
    setIsSubmitted(true)
    setAttemptsCount(attemptsCount + 1)

    // In a real app, you would validate the credentials here
    // For demo purposes, we'll just call our login function
    login(authUsername, authPassword)
  }

  const PasswordRightAccessory: ComponentType<TextFieldAccessoryProps> = useMemo(
    () =>
      function PasswordRightAccessory(props: TextFieldAccessoryProps) {
        return (
          <PressableIcon
            icon={isAuthPasswordHidden ? "view" : "hidden"}
            color={theme.colors.onSurface} // Use onSurface color instead of palette.neutral800
            containerStyle={props.style}
            size={20}
            onPress={() => setIsAuthPasswordHidden(!isAuthPasswordHidden)}
          />
        )
      },
    [isAuthPasswordHidden, theme.colors.onSurface],
  )

  return (
    <Screen
      preset="auto"
      contentContainerStyle={themed($screenContentContainer)}
      safeAreaEdges={["top", "bottom"]}
    >
      <Text testID="login-heading" tx="loginScreen:logIn" preset="heading" style={themed($logIn)} />
      <Text tx="loginScreen:enterDetails" preset="subheading" style={themed($enterDetails)} />
      {attemptsCount > 2 && (
        <Text tx="loginScreen:hint" size="sm" weight="light" style={themed($hint)} />
      )}

      <TextField
        value={authUsername}
        onChangeText={setAuthUsername}
        containerStyle={themed($textField)}
        autoCapitalize="none"
        autoCorrect={false}
        label="Username"
        placeholder="Enter your username"
        onSubmitEditing={() => authPasswordInput.current?.focus()}
      />

      <TextField
        ref={authPasswordInput}
        value={authPassword}
        onChangeText={setAuthPassword}
        containerStyle={themed($textField)}
        autoCapitalize="none"
        autoCorrect={false}
        secureTextEntry={isAuthPasswordHidden}
        label="Password"
        placeholder="Enter your password"
        onSubmitEditing={handleLogin}
        RightAccessory={PasswordRightAccessory}
      />

      <Button
        testID="login-button"
        text="Log In"
        style={themed($tapButton)}
        preset="reversed"
        onPress={handleLogin}
      />
      
      <Text preset="formHelper" style={themed($roleHelper)}>
        Demo roles: picker, forklift, receiving, shipping, inventory
      </Text>
    </Screen>
  )
}

const $screenContentContainer: ThemedStyle<ViewStyle> = (theme) => ({
  paddingVertical: theme.spacing?.xxl || 24, // Fallback to a default value
  paddingHorizontal: theme.spacing?.lg || 16, // Fallback to a default value
})

const $logIn: ThemedStyle<TextStyle> = (theme) => ({
  marginBottom: theme.spacing?.sm || 8, // Fallback to a default value
})

const $enterDetails: ThemedStyle<TextStyle> = (theme) => ({
  marginBottom: theme.spacing?.lg || 16, // Fallback to a default value
})

const $hint: ThemedStyle<TextStyle> = (theme) => ({
  color: theme.colors?.primary || "#C76542", // Fallback to a default value
  marginBottom: theme.spacing?.md || 12, // Fallback to a default value
})

const $textField: ThemedStyle<ViewStyle> = (theme) => ({
  marginBottom: theme.spacing?.lg || 16, // Fallback to a default value
})

const $tapButton: ThemedStyle<ViewStyle> = (theme) => ({
  marginTop: theme.spacing?.xs || 4, // Fallback to a default value
})

const $roleHelper: ThemedStyle<TextStyle> = (theme) => ({
  marginTop: theme.spacing?.lg || 16, // Fallback to a default value
  textAlign: "center",
})

// @demo remove-file
