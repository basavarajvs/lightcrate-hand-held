import React from "react"
import { View, Text, StyleSheet } from "react-native"
import { useAppTheme } from "@/theme/context"

export interface BaseScreenProps {
  title: string
  description: string
  icon?: string
}

export function BaseScreen({ title, description }: BaseScreenProps) {
  const {
    theme,
  } = useAppTheme()

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Text style={[styles.title, { color: theme.colors.text }]}>{title}</Text>
      <Text style={[styles.description, { color: theme.colors.text }]}>
        {description}
      </Text>
      <View style={styles.placeholderContainer}>
        <Text style={[styles.placeholderText, { color: theme.colors.text }]}>
          Screen content will be implemented here
        </Text>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 10,
    textAlign: "center",
  },
  description: {
    fontSize: 16,
    textAlign: "center",
    marginBottom: 30,
    lineHeight: 22,
  },
  placeholderContainer: {
    borderWidth: 2,
    borderStyle: "dashed",
    borderRadius: 10,
    padding: 20,
    alignItems: "center",
  },
  placeholderText: {
    fontSize: 16,
    fontStyle: "italic",
  },
})