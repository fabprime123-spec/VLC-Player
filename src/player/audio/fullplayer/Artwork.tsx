import { Image, StyleSheet, View } from "react-native"
import { useTheme } from "../../../theme/Theme"
import paris from "../../../assets/green-abstract-3840x2160-25025.jpg"
import { useState } from "react"

export function Artwork() {
  const { theme } = useTheme()
  const [size, setSize] = useState<number>(0)

  return (
    <View style={[styles.container, { backgroundColor: theme.ring }]}>
      <Image
        source={paris}
        style={[styles.image]}
        blurRadius={size + 1}
        fadeDuration={1000}
        onMagicTap={() => setSize((prev) => prev + 10)}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 30,
    overflow: "hidden",
    justifyContent: "center",
    alignItems: "center",
    width: "100%",
    aspectRatio: "1",
  },
  image: {
    resizeMode: "cover",
    width: "100%",
    height: "100%",
  }
})