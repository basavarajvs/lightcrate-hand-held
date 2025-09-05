import React from "react"
import { View, Text, StyleSheet, TouchableOpacity } from "react-native"
import { useAppTheme } from "@/theme/context"
import { Icon } from "@/components/Icon"

export function MoveTasksScreen() {
  const {
    theme,
  } = useAppTheme()

  return (
            <View style={[styles.container, { backgroundColor: theme.colors?.background || "#FFFFFF" }]}>
          <Text style={[styles.title, { color: theme.colors?.onSurface || "#000000" }]}>Move Tasks</Text>
          <TouchableOpacity style={[styles.scanButton, { backgroundColor: theme.colors?.primary || "#2196F3" }]}>
            <Icon icon="barcode" color={theme.colors?.onPrimary || "#FFFFFF"} size={24} />
            <Text style={[styles.scanButtonText, { color: theme.colors?.onPrimary || "#FFFFFF" }]}>Scan Location</Text>
          </TouchableOpacity>
          
          <View style={[styles.taskItem, { backgroundColor: theme.colors?.surface || "#F5F5F5" }]}>
            <View style={styles.taskHeader}>
              <Text style={[styles.taskId, { color: theme.colors?.onSurface || "#000000" }]}>#MV-2023-001</Text>
              <Text style={[styles.taskStatus, { color: theme.colors?.primary || "#2196F3" }]}>In Progress</Text>
            </View>
            <Text style={[styles.taskDescription, { color: theme.colors?.onSurface || "#000000" }]}>
              Move 15 bins from Zone A to Zone B
            </Text>
            <View style={styles.locationContainer}>
              <View style={styles.locationItem}>
                <Text style={[styles.locationLabel, { color: theme.colors?.onSurfaceVariant || "#666666" }]}>From:</Text>
                <Text style={[styles.locationValue, { color: theme.colors?.onSurface || "#000000" }]}>A1-B2-C3</Text>
              </View>
              <Icon icon="arrowRight" color={theme.colors?.onSurface || "#000000"} size={24} />
              <View style={styles.locationItem}>
                <Text style={[styles.locationLabel, { color: theme.colors?.onSurfaceVariant || "#666666" }]}>To:</Text>
                <Text style={[styles.locationValue, { color: theme.colors?.onSurface || "#000000" }]}>D4-E5-F6</Text>
              </View>
            </View>
            <View style={styles.taskFooter}>
              <Text style={[styles.taskItems, { color: theme.colors?.onSurfaceVariant || "#666666" }]}>
                Items: 12/15
              </Text>
              <TouchableOpacity style={[styles.actionButton, { backgroundColor: theme.colors?.primary || "#2196F3" }]}>
                <Text style={[styles.actionButtonText, { color: theme.colors?.onPrimary || "#FFFFFF" }]}>Continue</Text>
              </TouchableOpacity>
            </View>
          </View>
          
          <View style={[styles.taskItem, { backgroundColor: theme.colors?.surface || "#F5F5F5" }]}>
            <View style={styles.taskHeader}>
              <Text style={[styles.taskId, { color: theme.colors?.onSurface || "#000000" }]}>#MV-2023-002</Text>
              <Text style={[styles.taskStatus, { color: theme.colors?.onSurfaceVariant || "#666666" }]}>Pending</Text>
            </View>
            <Text style={[styles.taskDescription, { color: theme.colors?.onSurface || "#000000" }]}>
              Move 12 bins from Zone C to Zone D
            </Text>
            <View style={styles.locationContainer}>
              <View style={styles.locationItem}>
                <Text style={[styles.locationLabel, { color: theme.colors?.onSurfaceVariant || "#666666" }]}>From:</Text>
                <Text style={[styles.locationValue, { color: theme.colors?.onSurface || "#000000" }]}>C1-D2-E3</Text>
              </View>
              <Icon icon="arrowRight" color={theme.colors?.onSurface || "#000000"} size={24} />
              <View style={styles.locationItem}>
                <Text style={[styles.locationLabel, { color: theme.colors?.onSurfaceVariant || "#666666" }]}>To:</Text>
                <Text style={[styles.locationValue, { color: theme.colors?.onSurface || "#000000" }]}>F4-G5-H6</Text>
              </View>
            </View>
            <View style={styles.taskFooter}>
              <Text style={[styles.taskItems, { color: theme.colors?.onSurfaceVariant || "#666666" }]}>
                Items: 0/12
              </Text>
              <TouchableOpacity style={[styles.actionButton, { backgroundColor: theme.colors?.primary || "#2196F3" }]}>
                <Text style={[styles.actionButtonText, { color: theme.colors?.onPrimary || "#FFFFFF" }]}>Start</Text>
              </TouchableOpacity>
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
  taskList: {
    flex: 1,
  },
  taskItem: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  taskHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  taskId: {
    fontSize: 18,
    fontWeight: "bold",
  },
  taskStatus: {
    fontSize: 14,
    fontWeight: "600",
  },
  taskDescription: {
    fontSize: 16,
    marginBottom: 12,
  },
  locationContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  locationItem: {
    flex: 1,
    alignItems: "center",
  },
  locationLabel: {
    fontSize: 14,
    marginBottom: 4,
  },
  locationValue: {
    fontSize: 16,
    fontWeight: "600",
  },
  taskFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  taskItems: {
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