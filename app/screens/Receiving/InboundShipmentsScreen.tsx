import React from "react"
import { View, Text, StyleSheet, TouchableOpacity } from "react-native"
import { useAppTheme } from "@/theme/context"
import { Icon } from "@/components/Icon"

export function InboundShipmentsScreen() {
  const { theme } = useAppTheme()

  return (
    <View style={[styles.container, { backgroundColor: theme.colors?.background || "#FFFFFF" }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.colors?.onSurface || "#000000" }]}>Inbound Shipments</Text>
        <TouchableOpacity style={[styles.scanButton, { backgroundColor: theme.colors?.primary || "#2196F3" }]}>
          <Icon icon="barcode" color={theme.colors?.onPrimary || "#FFFFFF"} size={24} />
          <Text style={[styles.scanButtonText, { color: theme.colors?.onPrimary || "#FFFFFF" }]}>Scan ASN</Text>
        </TouchableOpacity>
      </View>
      
      <View style={styles.shipmentList}>
        <View style={[styles.shipmentItem, { backgroundColor: theme.colors?.surface || "#F5F5F5" }]}>
          <View style={styles.shipmentHeader}>
            <Text style={[styles.shipmentId, { color: theme.colors?.onSurface || "#000000" }]}>ASN-2023-001</Text>
            <Text style={[styles.shipmentStatus, { color: theme.colors?.primary || "#2196F3" }]}>In Progress</Text>
          </View>
          <Text style={[styles.supplierName, { color: theme.colors?.onSurface || "#000000" }]}>
            Supplier: ABC Manufacturing
          </Text>
          <View style={styles.shipmentDetails}>
            <View style={styles.detailItem}>
              <Text style={[styles.detailLabel, { color: theme.colors?.onSurfaceVariant || "#666666" }]}>Expected:</Text>
              <Text style={[styles.detailValue, { color: theme.colors?.onSurface || "#000000" }]}>150 items</Text>
            </View>
            <View style={styles.detailItem}>
              <Text style={[styles.detailLabel, { color: theme.colors?.onSurfaceVariant || "#666666" }]}>Received:</Text>
              <Text style={[styles.detailValue, { color: theme.colors?.onSurface || "#000000" }]}>120 items</Text>
            </View>
          </View>
          <View style={styles.shipmentFooter}>
            <Text style={[styles.arrivalDate, { color: theme.colors?.onSurfaceVariant || "#666666" }]}>
              Arrival: Tomorrow, 9:00 AM
            </Text>
            <TouchableOpacity style={[styles.actionButton, { backgroundColor: theme.colors?.primary || "#2196F3" }]}>
              <Text style={[styles.actionButtonText, { color: theme.colors?.onPrimary || "#FFFFFF" }]}>Continue</Text>
            </TouchableOpacity>
          </View>
        </View>
        
        <View style={[styles.shipmentItem, { backgroundColor: theme.colors?.surface || "#F5F5F5" }]}>
          <View style={styles.shipmentHeader}>
            <Text style={[styles.shipmentId, { color: theme.colors.text }]}>ASN-2023-002</Text>
            <Text style={[styles.shipmentStatus, { color: theme.colors?.onSurfaceVariant || "#666666" }]}>Pending</Text>
          </View>
          <Text style={[styles.supplierName, { color: theme.colors?.onSurface || "#000000" }]}>
            Supplier: XYZ Distributors
          </Text>
          <View style={styles.shipmentDetails}>
            <View style={styles.detailItem}>
              <Text style={[styles.detailLabel, { color: theme.colors.textSecondary }]}>Expected:</Text>
              <Text style={[styles.detailValue, { color: theme.colors.text }]}>85 items</Text>
            </View>
            <View style={styles.detailItem}>
              <Text style={[styles.detailLabel, { color: theme.colors.textSecondary }]}>Received:</Text>
              <Text style={[styles.detailValue, { color: theme.colors.text }]}>0 items</Text>
            </View>
          </View>
          <View style={styles.shipmentFooter}>
            <Text style={[styles.arrivalDate, { color: theme.colors?.onSurfaceVariant || "#666666" }]}>
              Arrival: Wed, Oct 25, 2023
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
  shipmentList: {
    flex: 1,
  },
  shipmentItem: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  shipmentHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  shipmentId: {
    fontSize: 18,
    fontWeight: "bold",
  },
  shipmentStatus: {
    fontSize: 14,
    fontWeight: "600",
  },
  supplierName: {
    fontSize: 16,
    marginBottom: 12,
  },
  shipmentDetails: {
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
  shipmentFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  arrivalDate: {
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