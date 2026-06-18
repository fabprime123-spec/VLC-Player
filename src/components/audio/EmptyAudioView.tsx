import { StyleSheet, View } from "react-native"
import { useTheme } from "../../theme/Theme"
import { Text } from "../ui/Text"

export function EmptyAudioView({ title }: { title: string }) {
  const { theme } = useTheme()

  return <View style={styles.container}>
    <Text style={{ color: theme.muted, fontSize: 18 }}>{title}</Text>
  </View>
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center"
  }
})