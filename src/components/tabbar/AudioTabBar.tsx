import { ScrollView, StyleSheet, TouchableOpacity } from "react-native"
import { useTheme } from "../../theme/Theme"
import { AudioRoute } from "../../types/audio/audio.routes"
import { Text } from "../ui/Text"

interface AudioTabBarProps {
  activeTab: AudioRoute
  onChange: (tab: AudioRoute) => void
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

export function AudioTabBar({ activeTab, onChange }: AudioTabBarProps) {
  const { theme, accent } = useTheme()

  return <ScrollView
    horizontal={true}
    showsHorizontalScrollIndicator={false}
    contentContainerStyle={styles.container}
  >
    {
      tabs.map((tab) => {
        const isActive = activeTab === tab

        return <TouchableOpacity
          key={tab}
          onPress={() => onChange(tab)}
          style={[
            styles.tab, {
              backgroundColor: isActive ? accent : theme.card,
              borderColor: theme.border
            }
          ]}
        >
          <Text style={{ color: isActive ? "#ffffff" : theme.muted, fontSize: 12 }}>{tab.toUpperCase()}</Text>
        </TouchableOpacity>
      })
    }
  </ScrollView>
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 12,
    gap: 8,
    alignItems: "center"
  },
  tab: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1,
    marginRight: 8,
    height: 40
  },
  scroll: {
    gap: 8
  }
})