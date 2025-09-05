import React from "react"
import { View, Text, StyleSheet, TouchableOpacity } from "react-native"
import { useAppTheme } from "@/theme/context"
import { Icon } from "@/components/Icon"

export function ScanToLoadScreen() {
  const {
    theme,
  } = useAppTheme()

  return (
    <View style={[styles.container, { backgroundColor: theme.colors?.background || "#FFFFFF" }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.colors?.onSurface || "#000000" }]}>Scan to Load</Text>
        <TouchableOpacity style={[styles.scanButton, { backgroundColor: theme.colors?.primary || "#2196F3" }]}>
          <Icon icon="barcode" color={theme.colors?.onPrimary || "#FFFFFF"} size={24} />
          <Text style={[styles.scanButtonText, { color: theme.colors?.onPrimary || "#FFFFFF" }]}>Scan Pallet</Text>
        </TouchableOpacity>
      </View>
      
      <View style={styles.loadList}>
        <View style={[styles.loadItem, { backgroundColor: theme.colors?.surface || "#F5F5F5" }]}>
          <View style={styles.loadHeader}>
            <Text style={[styles.loadId, { color: theme.colors?.onSurface || "#000000" }]}>TRK-2023-001</Text>
            <Text style={[styles.loadStatus, { color: theme.colors?.primary || "#2196F3" }]}>Loading</Text>
          </View>
          <Text style={[styles.destination, { color: theme.colors?.onSurface || "#000000" }]}>
            Destination: New York Distribution Center
          </Text>
          <View style={styles.loadDetails}>
            <View style={styles.detailItem}>
              <Text style={[styles.detailLabel, { color: theme.colors?.onSurfaceVariant || "#666666" }]}>Total Orders:</Text>
              <Text style={[styles.detailValue, { color: theme.colors?.onSurface || "#000000" }]}>42</Text>
            </View>
            <View style={styles.detailItem}>
              <Text style={[styles.detailLabel, { color: theme.colors?.onSurfaceVariant || "#666666" }]}>Loaded:</Text>
              <Text style={[styles.detailValue, { color: theme.colors?.onSurface || "#000000" }]}>35</Text>
            </View>
          </View>
          <View style={styles.loadFooter}>
            <Text style={[styles.truckInfo, { color: theme.colors?.onSurfaceVariant || "#666666" }]}>
              Truck: T-12345 | Driver: John D.
            </Text>
            <TouchableOpacity style={[styles.actionButton, { backgroundColor: theme.colors?.primary || "#2196F3" }]}>
              <Text style={[styles.actionButtonText, { color: theme.colors?.onPrimary || "#FFFFFF" }]}>Continue</Text>
            </TouchableOpacity>
          </View>
        </View>
        
        <View style={[styles.loadItem, { backgroundColor: theme.colors?.surface || "#F5F5F5" }]}>
          <View style={styles.loadHeader}>
            <Text style={[styles.loadId, { color: theme.colors?.onSurface || "#000000" }]}>TRK-2023-002</Text>
            <Text style={[styles.loadStatus, { color: theme.colors?.onSurfaceVariant || "#666666" }]}>Pending</Text>
          </View>
          <Text style={[styles.destination, { color: theme.colors?.onSurface || "#000000" }]}>
            Destination: Los Angeles Warehouse
          </Text>
          <View style={styles.loadDetails}>
            <View style={styles.detailItem}>
              <Text style={[styles.detailLabel, { color: theme.colors?.onSurfaceVariant || "#666666" }]}>Total Orders:</Text>
              <Text style={[styles.detailValue, { color: theme.colors?.onSurface || "#000000" }]}>28</Text>
            </View>
            <View style={styles.detailItem}>
              <Text style={[styles.detailLabel, { color: theme.colors?.onSurfaceVariant || "#666666" }]}>Loaded:</Text>
              <Text style={[styles.detailValue, { color: theme.colors?.onSurface || "#000000" }]}>0</Text>
            </View>
          </View>
          <View style={styles.loadFooter}>
            <Text style={[styles.truckInfo, { color: theme.colors?.onSurfaceVariant || "#666666" }]}>
              Truck: T-67890 | Driver: Sarah M.
            </Text>
            <TouchableOpacity style={[styles.actionButton, { backgroundColor: theme.colors?.primary || "#2196F3" }]}>
              <Text style={[styles.actionButtonText, { color: theme.colors?.onPrimary || "#FFFFFF" }]}>Start</Text>
            </TouchableOpacity>
          </View>
        </View>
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
  loadList: {
    flex: 1,
  },
  loadItem: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  loadHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  loadId: {
    fontSize: 18,
    fontWeight: "bold",
  },
  loadStatus: {
    fontSize: 14,
    fontWeight: "600",
  },
  destination: {
    fontSize: 16,
    marginBottom: 12,
  },
  loadDetails: {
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
  loadFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  truckInfo: {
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