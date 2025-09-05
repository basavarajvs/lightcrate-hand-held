import { View, Text, StyleSheet, Platform } from "react-native"
import { useFonts } from "expo-font"
import { customFontsToLoad, typography } from "@/theme/typography"

export const FontDebug = () => {
  const [fontsLoaded] = useFonts(customFontsToLoad)
  
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Font Loading Debug</Text>
      <Text>Platform: {Platform.OS}</Text>
      <Text>Fonts loaded: {fontsLoaded ? '✅' : '❌'}</Text>
      
      <Text style={styles.sectionTitle}>RobotoMono Fonts:</Text>
      <Text style={[styles.fontTest, { fontFamily: typography.primary.light }]}>
        RobotoMono Light (300) - 1234567890
      </Text>
      <Text style={[styles.fontTest, { fontFamily: typography.primary.normal }]}>
        RobotoMono Regular (400) - 1234567890
      </Text>
      <Text style={[styles.fontTest, { fontFamily: typography.primary.medium }]}>
        RobotoMono Medium (500) - 1234567890
      </Text>
      <Text style={[styles.fontTest, { fontFamily: typography.primary.bold }]}>
        RobotoMono Bold (700) - 1234567890
      </Text>
      
      <Text style={styles.sectionTitle}>System Fonts:</Text>
      <Text style={styles.fontTest}>
        System Default - 1234567890
      </Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#f5f5f5',
    borderRadius: 10,
    margin: 20,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    fontFamily: typography.primary.bold,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginTop: 15,
    marginBottom: 5,
    fontFamily: typography.primary.medium,
  },
  fontTest: {
    fontSize: 14,
    marginVertical: 3,
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
})
