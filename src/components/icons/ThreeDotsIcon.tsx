import { StyleSheet, View } from 'react-native'

export function ThreeDotsIcon() {

  return (
    <View style={styles.container}>
      {
        Array.from({ length: 3 }).map((_, index) => (
          <View key={index} style={styles.dot} />
        ))
      }
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    borderColor: "#fff",
    borderWidth: 1,
    padding: 4,
    display: "flex",
    flexDirection: "row",
    gap: 2
  },
  dot: {
    borderColor: "#f0f",
    borderWidth: 1,
  }
})