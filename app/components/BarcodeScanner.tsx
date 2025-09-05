import React, { useState, useEffect } from "react"
import { View, Text, StyleSheet, TouchableOpacity, Alert } from "react-native"
import { useAppTheme } from "@/theme/context"

interface BarcodeScannerProps {
  onBarcodeScanned: (barcode: string) => void
  onClose: () => void
}

export function BarcodeScanner({ onBarcodeScanned, onClose }: BarcodeScannerProps) {
  const {
    theme,
  } = useAppTheme()
  
  const [scannedBarcode, setScannedBarcode] = useState<string | null>(null)

  // Simulate barcode scanning for demo purposes
  const simulateScan = () => {
    // Generate a random barcode for demo
    const demoBarcode = `ITEM-${Math.floor(Math.random() * 10000)}`
    setScannedBarcode(demoBarcode)
    onBarcodeScanned(demoBarcode)
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.colors.text }]}>Scan Barcode</Text>
        <TouchableOpacity style={styles.closeButton} onPress={onClose}>
          <Text style={[styles.closeText, { color: theme.colors.tint }]}>Close</Text>
        </TouchableOpacity>
      </View>
      
      <View style={styles.scannerArea}>
        <View style={styles.scannerFrame}>
          <Text style={[styles.scannerText, { color: theme.colors.text }]}>
            {scannedBarcode ? `Scanned: ${scannedBarcode}` : "Align barcode in frame"}
          </Text>
        </View>
        
        <TouchableOpacity 
          style={[styles.scanButton, { backgroundColor: theme.colors.tint }]}
          onPress={simulateScan}
        >
          <Text style={[styles.scanButtonText, { color: theme.colors.white }]}>Simulate Scan</Text>
        </TouchableOpacity>
      </View>
      
      <View style={styles.instructions}>
        <Text style={[styles.instructionText, { color: theme.colors.textSecondary }]}>
          Point your camera at a barcode to scan
        </Text>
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
  closeButton: {
    padding: 8,
  },
  closeText: {
    fontSize: 16,
    fontWeight: "600",
  },
  scannerArea: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  scannerFrame: {
    width: 300,
    height: 200,
    borderWidth: 2,
    borderColor: "#000",
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 30,
  },
  scannerText: {
    fontSize: 18,
    textAlign: "center",
  },
  scanButton: {
    paddingHorizontal: 24,
    paddingVertical: 16,
    borderRadius: 8,
  },
  scanButtonText: {
    fontSize: 18,
    fontWeight: "600",
  },
  instructions: {
    padding: 16,
  },
  instructionText: {
    fontSize: 16,
    textAlign: "center",
  },
})