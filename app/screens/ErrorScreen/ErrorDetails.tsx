import { ErrorInfo } from "react"
import { ScrollView, TextStyle, View, ViewStyle } from "react-native"

import { Button } from "@/components/Button"
import { Icon } from "@/components/Icon"
import { Screen } from "@/components/Screen"
import { Text } from "@/components/Text"
import type { ThemedStyle } from "@/theme/context"
import { useAppTheme } from "@/theme/context"

export interface ErrorDetailsProps {
  error: Error
  errorInfo: ErrorInfo | null
  onReset(): void
}

/**
 * Renders the error details screen.
 * @param {ErrorDetailsProps} props - The props for the `ErrorDetails` component.
 * @returns {JSX.Element} The rendered `ErrorDetails` component.
 */
export function ErrorDetails(props: ErrorDetailsProps) {
  const { themed } = useAppTheme()
  return (
    <Screen
      preset="fixed"
      safeAreaEdges={["top", "bottom"]}
      contentContainerStyle={themed($contentContainer)}
    >
      <View style={$topSection}>
        <Icon icon="ladybug" size={64} />
        <Text style={themed($heading)} preset="subheading" tx="errorScreen:title" />
        <Text tx="errorScreen:friendlySubtitle" />
      </View>

      <ScrollView
        style={themed($errorSection)}
        contentContainerStyle={themed($errorSectionContentContainer)}
      >
        <Text style={themed($errorContent)} weight="bold" text={`${props.error}`.trim()} />
        <Text
          selectable
          style={themed($errorBacktrace)}
          text={`${props.errorInfo?.componentStack ?? ""}`.trim()}
        />
      </ScrollView>

      <Button
        preset="reversed"
        style={themed($resetButton)}
        onPress={props.onReset}
        tx="errorScreen:reset"
      />
    </Screen>
  )
}

const $contentContainer: ThemedStyle<ViewStyle> = (theme) => ({
  alignItems: "center",
  paddingHorizontal: theme.spacing?.lg || 16, // Fallback to a default value
  paddingTop: theme.spacing?.xl || 24, // Fallback to a default value
  flex: 1,
})

const $topSection: ViewStyle = {
  flex: 1,
  alignItems: "center",
}

const $heading: ThemedStyle<TextStyle> = (theme) => ({
  color: theme.colors?.error || "#FF0000", // Fallback to a default value
  marginBottom: theme.spacing?.md || 12, // Fallback to a default value
})

const $errorSection: ThemedStyle<ViewStyle> = (theme) => ({
  flex: 2,
  backgroundColor: theme.colors?.separator || "#E0E0E0", // Fallback to a default value
  marginVertical: theme.spacing?.md || 12, // Fallback to a default value
  borderRadius: 6,
})

const $errorSectionContentContainer: ThemedStyle<ViewStyle> = (theme) => ({
  padding: theme.spacing?.md || 12, // Fallback to a default value
})

const $errorContent: ThemedStyle<TextStyle> = (theme) => ({
  color: theme.colors?.error || "#FF0000", // Fallback to a default value
})

const $errorBacktrace: ThemedStyle<TextStyle> = (theme) => ({
  marginTop: theme.spacing?.md || 12, // Fallback to a default value
  color: theme.colors?.textDim || "#666666", // Fallback to a default value
})

const $resetButton: ThemedStyle<ViewStyle> = (theme) => ({
  backgroundColor: theme.colors?.error || "#FF0000", // Fallback to a default value
  paddingHorizontal: theme.spacing?.xxl || 24, // Fallback to a default value
})
