import { StyleSheet, TouchableOpacity, View } from "react-native"
import { useTheme } from "../../theme/Theme"
import { Text } from "../../components/ui/Text"
import { useAudioPlayerStore } from "../../store/audio/player.state"
import { useNavigation } from "@react-navigation/native"

export function MiniPlayer() {
  const navigation = useNavigation()
  const { theme, accent } = useTheme()
  const { currentAudio, audioPlaying, toggleAudio } = useAudioPlayerStore()
  if (!currentAudio) return null

  return <TouchableOpacity style={[
    styles.container,
    {
      backgroundColor: theme.surface,
      borderColor: theme.border
    }
  ]}
    onPress={() => navigation.navigate("FullPlayer" as never)}
  >
    <View style={[styles.cover, { backgroundColor: accent }]}></View>

    <View style={styles.info}>
      <Text>{currentAudio.title}</Text>
      <Text style={{ color: theme.muted }}>{currentAudio.artist}</Text>
    </View>

    <TouchableOpacity onPress={toggleAudio}>
      <Text>
        {audioPlaying ? "Ⅱ" : "▶"}
      </Text>
    </TouchableOpacity>
  </TouchableOpacity>
}

const styles = StyleSheet.create({
  container: {
    height: 70,
    margin: 12,
    borderRadius: 18,
    borderWidth: 1,
    flexDirection: "row",
    alignItems: "center",
    padding: 10,
    gap: 12
  },
  cover: {
    height: 50,
    width: 50,
    borderRadius: 12
  },
  info: {
    flex: 1
  }
})