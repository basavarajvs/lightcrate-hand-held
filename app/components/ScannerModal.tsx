import React, { useState } from "react"
import { View, Text, StyleSheet, TouchableOpacity, Modal } from "react-native"
import { BarcodeScanner } from "@/components/BarcodeScanner"
import { useAppTheme } from "@/theme/context"

interface ScannerModalProps {
  visible: boolean
  onClose: () => void
  onBarcodeScanned: (barcode: string) => void
}

export function ScannerModal({ visible, onClose, onBarcodeScanned }: ScannerModalProps) {
  const { theme } = useAppTheme()

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}
    >
      <BarcodeScanner 
        onBarcodeScanned={onBarcodeScanned} 
        onClose={onClose} 
      />
    </Modal>
  )
}