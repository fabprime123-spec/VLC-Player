import { JSX } from 'react'
import { StyleSheet, View } from 'react-native'
import { Container } from '../components/ui/Container'
import { Text } from '../components/ui/Text'
import { useTheme } from '../theme/Theme'
import { AudioTabBar } from '../components/tabbar/AudioTabBar'
import { useAudioStore } from '../store/audio.store'

export function Audio(): JSX.Element {
  const { theme } = useTheme()
  const activeTab = useAudioStore(s => s.activeTab)
  const setActiveTab = useAudioStore(s => s.setActiveTab)

  return (
    <Container style={styles.container}>
      <View>
        <Text size="xl" weight="semibold" font="clash">Audio Library</Text>
        <Text variant="muted">Musics, playlists and recent activity</Text>
      </View>

      <AudioTabBar activeTab={activeTab} setActiveTab={setActiveTab} />

      <View style={styles.statsRow}>
        <View style={[styles.card, { backgroundColor: theme.card }]}>
          <Text weight="semibold">Songs</Text>
          <Text variant="muted">1,248</Text>
        </View>

        <View style={[styles.card, { backgroundColor: theme.card }]}>
          <Text weight="semibold">Playlists</Text>
          <Text variant="muted">24</Text>
        </View>
      </View>

      <View style={[styles.section, { backgroundColor: theme.card }]}>
        <Text weight="semibold">Recently Played</Text>
      </View>

      <View style={[styles.section, { backgroundColor: theme.card }]}>
        <Text weight="semibold">Playlists</Text>
      </View>
    </Container>
  )
}

const styles = StyleSheet.create({
  container: {
    gap: 10,
    paddingHorizontal: 10
  },
  header: {
    padding: 16,
    gap: 6
  },
  statsRow: {
    flexDirection: "row",
    gap: 12
  },
  card: {
    flex: 1,
    padding: 14,
    borderRadius: 12
  },
  section: {
    padding: 16,
    borderRadius: 12
  }
})