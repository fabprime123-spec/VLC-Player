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
    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
      {
        tabs.map((tab: AudioRoute) => {
          const isActive: boolean = activeTab === tab
          const Icon: (props: IconProps) => JSX.Element = audioIcons[tab]

          return <TouchableOpacity
            key={tab}
            onPress={() => setActiveTab(tab)}
            style={[
              styles.tab, {
                backgroundColor: isActive ? accent : "#00000000",
                borderColor: theme.border
              }
            ]}
          >
            {Icon && (
              <Icon
                size={16}
                style={{ borderColor: "#fff", borderWidth: 2, paddingHorizontal: 4 }}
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
    height: 52,
    justifyContent: "center",
    borderBottomWidth: 1
  },
  tab: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    height: 40,
    paddingHorizontal: 10,
    marginHorizontal: 6,
    borderRadius: 999,
    borderWidth: 1
  },
  label: {
    fontSize: 12,
    color: "#fff",
    fontWeight: "600"
  }
})