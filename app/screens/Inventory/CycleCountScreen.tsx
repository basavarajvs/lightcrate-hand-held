import React from "react"
import { View, Text, StyleSheet, TouchableOpacity } from "react-native"
import { useAppTheme } from "@/theme/context"
import { Icon } from "@/components/Icon"

export function CycleCountScreen() {
  const {
    theme,
  } = useAppTheme()

  return (
            <View style={[styles.container, { backgroundColor: theme.colors?.background || "#FFFFFF" }]}>
          <Text style={[styles.title, { color: theme.colors?.onSurface || "#000000" }]}>Cycle Counting</Text>
          <TouchableOpacity style={[styles.scanButton, { backgroundColor: theme.colors?.primary || "#2196F3" }]}>
            <Icon icon="barcode" color={theme.colors?.onPrimary || "#FFFFFF"} size={24} />
            <Text style={[styles.scanButtonText, { color: theme.colors?.onPrimary || "#FFFFFF" }]}>Scan Item</Text>
          </TouchableOpacity>
          
          <View style={[styles.countItem, { backgroundColor: theme.colors?.surface || "#F5F5F5" }]}>
            <View style={styles.countHeader}>
              <Text style={[styles.itemId, { color: theme.colors?.onSurface || "#000000" }]}>SKU-12345</Text>
              <Text style={[styles.countStatus, { color: theme.colors?.primary || "#2196F3" }]}>In Progress</Text>
            </View>
            <Text style={[styles.itemDescription, { color: theme.colors?.onSurface || "#000000" }]}>
              Widget A - Small Size
            </Text>
            <View style={styles.locationContainer}>
              <Text style={[styles.locationLabel, { color: theme.colors?.onSurfaceVariant || "#666666" }]}>Location:</Text>
              <Text style={[styles.locationValue, { color: theme.colors?.onSurface || "#000000" }]}>A1-B2-C3</Text>
            </View>
            <View style={styles.countDetails}>
              <View style={styles.detailItem}>
                <Text style={[styles.detailLabel, { color: theme.colors?.onSurfaceVariant || "#666666" }]}>Expected:</Text>
                <Text style={[styles.detailValue, { color: theme.colors?.onSurface || "#000000" }]}>120</Text>
              </View>
              <View style={styles.detailItem}>
                <Text style={[styles.detailLabel, { color: theme.colors?.onSurfaceVariant || "#666666" }]}>Counted:</Text>
                <Text style={[styles.detailValue, { color: theme.colors?.onSurface || "#000000" }]}>115</Text>
              </View>
            </View>
            <Text style={[styles.lastCount, { color: theme.colors?.onSurfaceVariant || "#666666" }]}>
              Last Count: 120 items on 2023-09-15
            </Text>
            <TouchableOpacity style={[styles.actionButton, { backgroundColor: theme.colors?.primary || "#2196F3" }]}>
              <Text style={[styles.actionButtonText, { color: theme.colors?.onPrimary || "#FFFFFF" }]}>Continue</Text>
            </TouchableOpacity>
          </View>
          
          <View style={[styles.countItem, { backgroundColor: theme.colors?.surface || "#F5F5F5" }]}>
            <View style={styles.countHeader}>
              <Text style={[styles.itemId, { color: theme.colors?.onSurface || "#000000" }]}>SKU-67890</Text>
              <Text style={[styles.countStatus, { color: theme.colors?.onSurfaceVariant || "#666666" }]}>Pending</Text>
            </View>
            <Text style={[styles.itemDescription, { color: theme.colors?.onSurface || "#000000" }]}>
              Widget B - Large Size
            </Text>
            <View style={styles.locationContainer}>
              <Text style={[styles.locationLabel, { color: theme.colors?.onSurfaceVariant || "#666666" }]}>Location:</Text>
              <Text style={[styles.locationValue, { color: theme.colors?.onSurface || "#000000" }]}>D4-E5-F6</Text>
            </View>
            <View style={styles.countDetails}>
              <View style={styles.detailItem}>
                <Text style={[styles.detailLabel, { color: theme.colors?.onSurfaceVariant || "#666666" }]}>Expected:</Text>
                <Text style={[styles.detailValue, { color: theme.colors?.onSurface || "#000000" }]}>85</Text>
              </View>
              <View style={styles.detailItem}>
                <Text style={[styles.detailLabel, { color: theme.colors?.onSurfaceVariant || "#666666" }]}>Counted:</Text>
                <Text style={[styles.detailValue, { color: theme.colors?.onSurface || "#000000" }]}>0</Text>
              </View>
            </View>
            <Text style={[styles.lastCount, { color: theme.colors?.onSurfaceVariant || "#666666" }]}>
              Last Count: 85 items on 2023-09-10
            </Text>
            <TouchableOpacity style={[styles.actionButton, { backgroundColor: theme.colors?.primary || "#2196F3" }]}>
              <Text style={[styles.actionButtonText, { color: theme.colors?.onPrimary || "#FFFFFF" }]}>Start</Text>
            </TouchableOpacity>
          </View>
        </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
  },
  scanButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
  },
  scanButtonText: {
    fontSize: 16,
    fontWeight: "600",
    marginLeft: 8,
  },
  countList: {
    flex: 1,
  },
  countItem: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  countHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  itemId: {
    fontSize: 18,
    fontWeight: "bold",
  },
  countStatus: {
    fontSize: 14,
    fontWeight: "600",
  },
  itemDescription: {
    fontSize: 16,
    marginBottom: 12,
  },
  locationContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  locationLabel: {
    fontSize: 14,
    marginRight: 8,
  },
  locationValue: {
    fontSize: 16,
    fontWeight: "600",
  },
  countDetails: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  detailItem: {
    flex: 1,
  },
  detailLabel: {
    fontSize: 14,
    marginBottom: 4,
  },
  detailValue: {
    fontSize: 16,
    fontWeight: "600",
  },
  countFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  lastCount: {
    fontSize: 14,
  },
  actionButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
  },
  actionButtonText: {
    fontSize: 16,
    fontWeight: "600",
  },
})