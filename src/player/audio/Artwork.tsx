import { Image, StyleSheet, View } from "react-native"
import { useTheme } from "../../theme/Theme"
import paris from "../../assets/eiffel.jpg"

export function Artwork() {
  const { theme } = useTheme()

  return (
    <View style={[styles.container, { backgroundColor: theme.ring }]}>
      <Image
        source={paris}
        style={[
          styles.image
        ]}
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
    aspectRatio: "1"
  },
  image: {
    resizeMode: "cover",
    width: "100%",
    height: "100%",
  },
  placeholder: {
    width: "40%",
    height: "40%",
    borderRadius: 100,
  }
})