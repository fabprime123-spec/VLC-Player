import { StyleSheet, TouchableOpacity, View } from "react-native"
import { AudioIcon } from "../components/icons/AudioIcon"
import { VideoIcon } from "../components/icons/VideoIcon"
import { useTheme } from "../theme/Theme"
import { type BottomTabBarProps } from "@react-navigation/bottom-tabs"
import { ImageIcon } from "../components/icons/ImageIcon"
import { BrowseIcon } from "../components/icons/BrowseIcon"
import { SettingsIcon } from "../components/icons/SettingIcon"
import { IconProps } from "../types/icon.type"
import React, { JSX } from "react"

export function TabBar({ state, navigation }: BottomTabBarProps) {
  const { theme, accent } = useTheme()
  const icons: Record<any, (props: IconProps) => React.ReactNode> = {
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
        backgroundColor: theme.card,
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
              size={40}
              strokeWidth={0.95}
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
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    height: 80,
    borderTopWidth: 1,
    paddingBottom: 15
  },
  tab: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 2,
  }
})