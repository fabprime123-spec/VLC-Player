import { StyleSheet, View } from 'react-native'
import { useTheme } from '../../../theme/Theme'

export function ThreeDotsIcon({ rotate = "0deg", size = 6 }: { rotate?: string, size?: number }) {
  const { theme } = useTheme()

  return (
    <View style={[styles.container, { transform: [{ rotate: rotate }] }]}>
      {
        Array.from({ length: 3 }).map((_, index) => (
          <View key={index} style={[styles.dot, { width: size, height: size, backgroundColor: index == 1 ? theme.foreground : theme.ring }]} />
        ))
      }
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    padding: 4,
    display: "flex",
    flexDirection: "row",
    gap: 5
  },
  dot: {
    height: 7,
    width: 7,
    borderRadius: 20,
  }
})