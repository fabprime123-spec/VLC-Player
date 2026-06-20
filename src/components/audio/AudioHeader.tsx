import { StyleSheet, TouchableOpacity, View } from "react-native"
import { Text } from "../ui/Text"
import { useTheme } from "../../theme/Theme"
import { ArrowDownUp, Bolt, Search } from "lucide-react-native"

export function AudioHeader() {
  const { theme, accent } = useTheme()

  return <View style={styles.container}>
    <View>
      <Text style={styles.title} weight="semibold">Audio</Text>
      <Text style={{ color: theme.muted, letterSpacing: 0.5 }}>You Music Library</Text>
    </View>

    <View style={styles.actions}>
      <TouchableOpacity style={[styles.button, { borderColor: theme.border }]}>
        <Search color={theme.foreground} />
      </TouchableOpacity>

      <TouchableOpacity style={[styles.button, { borderColor: theme.border }]}>
        <ArrowDownUp color={theme.foreground} />
      </TouchableOpacity>

      <TouchableOpacity style={[styles.button, { backgroundColor: accent }]}>
        <Bolt color={theme.foreground} />
      </TouchableOpacity>
    </View>
  </View>
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 0
  },
  title: {
    fontSize: 28,
    textTransform: "uppercase",
    letterSpacing: 12
  },
  actions: {
    flexDirection: "row",
    gap: 8
  },
  button: {
    width: 38,
    height: 38,
    borderRadius: 19,
    borderWidth: 1,
    justifyContent: "center",
    alignItems: "center"
  }
})