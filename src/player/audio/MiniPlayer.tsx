import { Image, StyleSheet, TouchableOpacity, View } from "react-native"
import { useTheme } from "../../theme/Theme"
import { Text } from "../../components/ui/Text"
import { useNavigation } from "@react-navigation/native"
import cover from "../../assets/neon-light-streaks-5120x2880-21903.jpg"
import { Play, Pause } from "lucide-react-native"
import { useState } from "react"

export function MiniPlayer() {
  const navigation = useNavigation()
  const { theme } = useTheme()
  const [play, setPlay] = useState(false)

  return <TouchableOpacity style={[
    styles.container,
    {
      backgroundColor: theme.card,
      borderColor: theme.border
    }
  ]}
    activeOpacity={1}
    onPress={() => navigation.navigate("FullPlayer" as never)}
  >
    <Image source={cover} style={styles.cover} />

    <View style={styles.info}>
      <Text>A Thousand Years</Text>
      <Text style={{ color: theme.muted }}>Christina Perri</Text>
    </View>

    <TouchableOpacity onPress={() => setPlay(!play)}>
      {play ? <Pause color={theme.foreground} fill={theme.foreground} size={38} /> : <Play size={38} color={theme.muted} strokeWidth={0} fill={theme.foreground} />}
    </TouchableOpacity>
  </TouchableOpacity>
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    bottom: -1,
    left: 0,
    right: 0,
    height: 70,
    padding: 10,
    gap: 10,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  info: {
    justifyContent: "center",
    gap: 4,
    flex: 1
  },
  cover: {
    width: 50,
    height: 50,
    borderRadius: 8
  },
  title: {
    fontSize: 15
  },
  artist: {
    fontSize: 12
  },
})