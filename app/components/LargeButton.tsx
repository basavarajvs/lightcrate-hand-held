import React from "react"
import { TouchableOpacity, Text, StyleSheet, TouchableOpacityProps } from "react-native"
import { useAppTheme } from "@/theme/context"

interface LargeButtonProps extends TouchableOpacityProps {
  title: string
  variant?: "primary" | "secondary" | "danger"
}

export function LargeButton({ title, variant = "primary", style, ...props }: LargeButtonProps) {
  const { theme } = useAppTheme()

  const getBackgroundColor = () => {
    switch (variant) {
      case "secondary":
        return theme.colors?.secondary || "#607D8B" // Fallback to a default value
      case "danger":
        return theme.colors?.error || "#F44336" // Fallback to a default value
      default:
        return theme.colors?.primary || "#2196F3" // Fallback to a default value
    }
  }

  const getTextColor = () => {
    return theme.colors?.onPrimary || "#FFFFFF" // Fallback to a default value
  }

  return (
    <TouchableOpacity
      style={[
        styles.button,
        { backgroundColor: getBackgroundColor() },
        style,
      ]}
      {...props}
    >
      <Text style={[styles.buttonText, { color: getTextColor() }]}>
        {title}
      </Text>
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  button: {
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    minWidth: 120,
  },
  buttonText: {
    fontSize: 18,
    fontWeight: "600",
  },
})