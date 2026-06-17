import { StyleSheet, TouchableOpacity, View } from "react-native"
import { AudioIcon } from "../components/icons/AudioIcon"
import { VideoIcon } from "../components/icons/VideoIcon"
import { useTheme } from "../theme/Theme"
import { type BottomTabBarProps } from "@react-navigation/bottom-tabs"
import { ImageIcon } from "../components/icons/ImageIcon"
import { BrowseIcon } from "../components/icons/BrowseIcon"
import { SettingsIcon } from "../components/icons/SettingIcon"

type IconMap = {
  [key: string]: (props: { size: number, color: string }) => React.ReactNode
}

export function TabBar({ state, navigation }: BottomTabBarProps) {
  const { theme, accent } = useTheme()
  const icons: IconMap = {
    Video: VideoIcon,
    Audio: AudioIcon,
    Image: ImageIcon,
    Browse: BrowseIcon,
    Settings: SettingsIcon
  }

  return <View
    style={[
      styles.container,
      {
        backgroundColor: theme.background,
        borderTopColor: theme.border
      }
    ]}
  >
    {
      state.routes.map((route, index) => {
        const isFocused = state.index === index
        const Icon = icons[route.name]
        const onPress = () => navigation.navigate(route.name)

        return (
          <TouchableOpacity
            key={route.key}
            style={styles.tab}
            onPress={onPress}
          >
            <Icon
              size={route.name == "Video" ? 32 : 26}
              color={isFocused ? accent : theme.muted}
            />
          </TouchableOpacity>
        )
      })
    }
  </View>
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    height: 80,
    borderTopWidth: 1,
    paddingBottom: 12
  },
  tab: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center"
  }
})