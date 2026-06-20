import { StyleSheet, TouchableOpacity, View } from "react-native"
import { RepeatOne } from "../../../components/icons/RepeatOne"
import { Shuffle } from "../../../components/icons/Shuffle"
import { Heart, Palette, Sparkles } from "lucide-react-native"
import { useState } from "react"
import { useTheme } from "../../../theme/Theme"

export function Features() {
  const { theme, accent } = useTheme()
  const [modes, setModes] = useState(true)
  const [like, setLike] = useState(true)

  return (
    <View style={[styles.container, { width: "100%" }]}>
      <TouchableOpacity style={[styles.button, { backgroundColor: theme.surface, borderColor: theme.card }]}>
        <Sparkles color={theme.foreground} size={24} style={{ margin: 4 }} strokeWidth={1} fill={accent} />
      </TouchableOpacity>
      <View style={[styles.container, { gap: 10 }]}>
        <TouchableOpacity onPress={() => setLike(p => !p)}>
          {like ? <Heart color={theme.foreground} size={34} strokeWidth={1} /> : <Heart fill={"#fe1070"} size={34} strokeWidth={1} stroke={"#fe1070"} />}
        </TouchableOpacity>
        <TouchableOpacity style={styles.container} onPress={() => setModes((p) => !p)}>
          {modes ? <RepeatOne color={theme.foreground} /> : <Shuffle color={theme.foreground} />}
        </TouchableOpacity>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    height: "auto",
  },
  button: {
    borderWidth: 1,
    borderRadius: 100
  }
})