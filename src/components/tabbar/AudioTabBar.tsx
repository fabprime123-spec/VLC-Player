import { JSX } from "react"
import { ScrollView, StyleSheet, TouchableOpacity, View } from "react-native"
import { useTheme } from "../../theme/Theme"
import { AudioRoute } from "../../types/audio/audio.routes"
import { Text } from "../ui/Text"
import { audioIcons } from "../../constants/audio.icons"
import { IconProps } from "../../types/icon.type"

interface AudioTabBarProps {
  activeTab: AudioRoute
  setActiveTab: (tab: AudioRoute) => void
}

const tabs: AudioRoute[] = [
  "all",
  "playlists",
  "folders",
  "genres",
  "albums",
  "artists",
  "frequent",
  "history",
  "mv"
]

export function AudioTabBar({ activeTab, setActiveTab }: AudioTabBarProps): JSX.Element {
  const { theme, accent } = useTheme()

  return <View style={[styles.wrapper, { borderBottomColor: theme.border }]}>
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 10 }}>
      {
        tabs.map((tab: AudioRoute) => {
          const isActive: boolean = activeTab === tab
          const Icon: (props: IconProps) => JSX.Element = audioIcons[tab]

          return <TouchableOpacity
            key={tab}
            onPress={() => setActiveTab(tab)}
            style={[
              styles.tab, {
                backgroundColor: isActive ? accent : theme.surface,
                borderColor: theme.border,
                aspectRatio: !isActive ? 1.1 : undefined
              }
            ]}
          >
            {Icon && (
              <Icon
                size={26}
                color={isActive ? "#fff" : theme.muted}
              />
            )}
            {isActive && (
              <Text style={styles.label}>{tab.toUpperCase()}</Text>
            )}
          </TouchableOpacity>
        })
      }
    </ScrollView>
  </View>
}

const styles = StyleSheet.create({
  wrapper: {
    height: 45,
    justifyContent: "center"
  },
  tab: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 0,
    height: 36,
    paddingHorizontal: 10,
    borderRadius: 999,
    borderWidth: 0.5
  },
  label: {
    fontSize: 12,
    color: "#fff",
    fontWeight: "600",
    paddingRight: 4
  }
})