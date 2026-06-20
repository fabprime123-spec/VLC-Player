import { StyleSheet, View } from "react-native"
import { useTheme } from "../../../theme/Theme"
import { Text } from "../../../components/ui/Text"
import { ThreeDotsIcon } from "./ThreeDotsIcon"
import { EllipsisVertical } from "lucide-react-native"

interface AudioInfoProps {
  title: string
  artist: string
  album: string
}

export function AudioInfo({
  title = "Unknown Song",
  artist = "Unknown Artist",
  album = "Unknown Album"
}: AudioInfoProps) {
  const { theme } = useTheme()

  return (
    <View style={styles.container}>
      <View>
        <Text weight={"semibold"} style={[styles.title, { color: theme.foreground }]} numberOfLines={1}>
          {title}
        </Text>
        <Text font="clash" style={[styles.artist, { color: theme.muted }]} numberOfLines={1}>
          {artist}
        </Text>
      </View>
      <EllipsisVertical color={theme.foreground} size={30} />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between"
  },
  title: {
    fontSize: 24,
    fontWeight: "600",
  },
  artist: {
    fontSize: 16,
  },
  album: {
    fontSize: 14,
  }
})