import { MaterialCommunityIcons, Octicons } from "@expo/vector-icons"
import { LinearGradient } from "expo-linear-gradient"
import { useTheme } from "../../theme/ThemeProvider"
import { TouchableOpacity } from "react-native"

function Style() {
  const { colors } = useTheme()

  return (
    <TouchableOpacity activeOpacity={0.3}>
      <LinearGradient colors={["#b000ff", "#0066ff", "#00ffaa"]} className="rounded-full" style={{ height: 32, width: 32, borderRadius: 100 }}>
        <Octicons name={"pencil"} size={20} color={colors.foreground} className="absolute right-1 bottom-1" />
        <MaterialCommunityIcons name={"star-four-points"} size={10} color={colors.foreground} className="absolute top-1.75 left-1.75" />
      </LinearGradient>
    </TouchableOpacity>
  )
}

export default Style