import { StyleSheet, TouchableOpacity, View } from "react-native"
import { useState } from "react"
import { Play, Pause, SkipForward, SkipBack } from "lucide-react-native"
import { useTheme } from "../../../theme/Theme"

export function Controls() {
  const { theme } = useTheme()
  const [playing, setPlaying] = useState(false)

  return (
    <View style={styles.container}>
      <TouchableOpacity>
        <SkipBack color={theme.foreground} fill={theme.foreground} size={40} />
      </TouchableOpacity>

      <TouchableOpacity onPress={() => setPlaying(!playing)}>
        {!playing ? <Play color={theme.foreground} fill={theme.foreground} size={45} /> : <Pause color={theme.foreground} fill={theme.foreground} size={45} />}
      </TouchableOpacity>

      <TouchableOpacity>
        <SkipForward color={theme.foreground} fill={theme.foreground} size={40} />
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-evenly",
    alignItems: "center",
    width: "100%",
    gap: 20
  }
})