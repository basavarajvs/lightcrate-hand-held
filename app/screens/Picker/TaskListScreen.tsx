import React, { useState } from "react"
import { View, Text, StyleSheet, ScrollView } from "react-native"
import { useAppTheme } from "@/theme/context"
import { Icon } from "@/components/Icon"
import { ScannerModal } from "@/components/ScannerModal"
import { LargeButton } from "@/components/LargeButton"
import { Card } from "@/components/Card"
import { StatusBadge } from "@/components/StatusBadge"

export function TaskListScreen() {
  const { theme } = useAppTheme()
  
  const [scannerVisible, setScannerVisible] = useState(false)
  const [scannedItem, setScannedItem] = useState<string | null>(null)

  const handleBarcodeScanned = (barcode: string) => {
    setScannedItem(barcode)
    setScannerVisible(false)
    // In a real app, you would validate the scanned item here
    // and update the task status accordingly
  }

  return (
    <>
      <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
        <View style={styles.header}>
                                                            <Text style={{ color: theme.colors.text, fontSize: 24, fontWeight: 'bold' }}>Pick Tickets</Text>
          <LargeButton 
            title="Scan Item" 
            onPress={() => setScannerVisible(true)}
            style={styles.scanButton}
          />
        </View>
        
        {scannedItem && (
          <Card style={styles.scannedItemContainer}>
            <View style={styles.scannedItemHeader}>
              <Icon icon="check" color={theme.colors.palette.green} size={24} />
              <Text style={[styles.scannedItemTitle, { color: theme.colors.text }]}>
                Item Scanned Successfully
              </Text>
            </View>
            <Text style={[styles.scannedItemText, { color: theme.colors.text }]}>
              {scannedItem}
            </Text>
          </Card>
        )}
        
        <ScrollView style={styles.taskList}>
          <Card>
            <View style={styles.taskHeader}>
              <Text style={[styles.taskId, { color: theme.colors.text }]}>#WH-2023-001</Text>
              <StatusBadge status="In Progress" variant="warning" />
            </View>
            <Text style={[styles.taskDescription, { color: theme.colors.text }]}>
              Pick 15 items from A1-B2-C3
            </Text>
            <View style={styles.taskDetails}>
              <View style={styles.detailItem}>
                <Text style={[styles.detailLabel, { color: theme.colors.textSecondary }]}>Items:</Text>
                <Text style={[styles.detailValue, { color: theme.colors.text }]}>12/15</Text>
              </View>
              <View style={styles.detailItem}>
                <Text style={[styles.detailLabel, { color: theme.colors.textSecondary }]}>Location:</Text>
                <Text style={[styles.detailValue, { color: theme.colors.text }]}>A1-B2-C3</Text>
              </View>
            </View>
            <LargeButton title="Continue Picking" style={styles.actionButton} />
          </Card>
          
          <Card>
            <View style={styles.taskHeader}>
              <Text style={[styles.taskId, { color: theme.colors.text }]}>#WH-2023-002</Text>
              <StatusBadge status="Pending" variant="secondary" />
            </View>
            <Text style={[styles.taskDescription, { color: theme.colors.text }]}>
              Pick 8 items from D4-E5-F6
            </Text>
            <View style={styles.taskDetails}>
              <View style={styles.detailItem}>
                <Text style={[styles.detailLabel, { color: theme.colors.textSecondary }]}>Items:</Text>
                <Text style={[styles.detailValue, { color: theme.colors.text }]}>0/8</Text>
              </View>
              <View style={styles.detailItem}>
                <Text style={[styles.detailLabel, { color: theme.colors.textSecondary }]}>Location:</Text>
                <Text style={[styles.detailValue, { color: theme.colors.text }]}>D4-E5-F6</Text>
              </View>
            </View>
            <LargeButton title="Start Picking" style={styles.actionButton} />
          </Card>
          
          <Card>
            <View style={styles.taskHeader}>
              <Text style={[styles.taskId, { color: theme.colors.text }]}>#WH-2023-003</Text>
              <StatusBadge status="Pending" variant="secondary" />
            </View>
            <Text style={[styles.taskDescription, { color: theme.colors.text }]}>
              Pick 22 items from G7-H8-I9
            </Text>
            <View style={styles.taskDetails}>
              <View style={styles.detailItem}>
                <Text style={[styles.detailLabel, { color: theme.colors.textSecondary }]}>Items:</Text>
                <Text style={[styles.detailValue, { color: theme.colors.text }]}>0/22</Text>
              </View>
              <View style={styles.detailItem}>
                <Text style={[styles.detailLabel, { color: theme.colors.textSecondary }]}>Location:</Text>
                <Text style={[styles.detailValue, { color: theme.colors.text }]}>G7-H8-I9</Text>
              </View>
            </View>
            <LargeButton title="Start Picking" style={styles.actionButton} />
          </Card>
        </ScrollView>
      </View>
      
      <ScannerModal 
        visible={scannerVisible}
        onClose={() => setScannerVisible(false)}
        onBarcodeScanned={handleBarcodeScanned}
      />
    </>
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
  },
  
  scanButton: {
    flexDirection: "row",
    alignItems: "center",
  },
  scannedItemContainer: {
    marginBottom: 16,
  },
  scannedItemHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  scannedItemTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginLeft: 8,
  },
  scannedItemText: {
    fontSize: 16,
    textAlign: "center",
    fontWeight: "600",
  },
  taskList: {
    flex: 1,
  },
  taskHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  taskId: {
    fontSize: 18,
    fontWeight: "bold",
  },
  taskDescription: {
    fontSize: 16,
    marginBottom: 16,
  },
  taskDetails: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 16,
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
  actionButton: {
    marginTop: 8,
  },
})