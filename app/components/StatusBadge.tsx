import React from "react"
import { View, Text, StyleSheet } from "react-native"
import { useAppTheme } from "@/theme/context"

interface StatusBadgeProps {
  status: string
  variant?: "primary" | "secondary" | "success" | "warning" | "danger"
}

export function StatusBadge({ status, variant = "primary" }: StatusBadgeProps) {
  const { theme } = useAppTheme()

  const getBackgroundColor = () => {
    switch (variant) {
      case "success":
        return theme.colors?.primary || "#4CAF50" // Fallback to a default value
      case "warning":
        return theme.colors?.secondary || "#FFEB3B" // Fallback to a default value
      case "danger":
        return theme.colors?.error || "#F44336" // Fallback to a default value
      case "secondary":
        return theme.colors?.surfaceVariant || "#9E9E9E" // Fallback to a default value
      default:
        return theme.colors?.primary || "#2196F3" // Fallback to a default value
    }
  }

  const getTextColor = () => {
    return theme.colors?.onPrimary || "#FFFFFF" // Fallback to a default value
  }

  return (
    <View style={[styles.badge, { backgroundColor: getBackgroundColor() }]}>
      <Text style={[styles.badgeText, { color: getTextColor() }]}>{status}</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    alignSelf: "flex-start",
  },
  badgeText: {
    fontSize: 14,
    fontWeight: "600",
  },
})