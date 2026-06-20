import { Image, StyleSheet, TouchableOpacity, View } from "react-native"
import { useTheme } from "../../theme/Theme"
import { Audio } from "../../types/audio/audio.type"
import { Text } from "../ui/Text"
import { useNavigation } from "@react-navigation/native"
import cover from "../../assets/windows-11-abstract-3840x2400-20792.png"

export function AudioCard({ audio }: { audio: Audio }) {
  const { theme, accent } = useTheme()
  const navigation = useNavigation()

  return <TouchableOpacity
    style={[styles.container]}
    onPress={() => navigation.navigate("FullPlayer" as never)}
  >
    <Image
      source={cover}
      fadeDuration={1000}
      style={styles.cover}
    />

    <View style={styles.textField}>
      <Text style={[styles.title, { fontSize: 20, letterSpacing: 0.2 }]} weight="medium">{audio.title}</Text>
      <Text style={{ color: theme.muted }}>{audio.artist}</Text>
    </View>

    <TouchableOpacity>
      <Text style={{ transform: [{ rotate: "90deg" }], fontSize: 30 }}>...</Text>
    </TouchableOpacity>
  </TouchableOpacity>
}

const styles = StyleSheet.create({
  textField: {
    flex: 1
  },
  container: {
    height: "auto",
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  cover: {
    width: 64,
    height: 64,
    borderRadius: 12
  },
  title: {
    fontSize: 16,
    fontWeight: "600"
  }
})