import { JSX } from 'react'
import { StyleSheet, View } from 'react-native'
import { Container } from '../components/ui/Container'
import { AudioTabBar } from '../components/tabbar/AudioTabBar'
import { useAudioStore } from '../store/audio/audio.store'
import { AudioHeader } from '../components/audio/AudioHeader'
import { AudioContentRenderer } from '../components/audio/AudioContentRenderer'
import { MiniPlayer } from '../player/audio/MiniPlayer'

export function Audio(): JSX.Element {
  const activeTab = useAudioStore(s => s.activeTab)
  const setActiveTab = useAudioStore(s => s.setActiveTab)

  return (
    <Container style={styles.container}>
      <View style={styles.header}>
        <AudioHeader />
        <AudioTabBar activeTab={activeTab} setActiveTab={setActiveTab} />
      </View>

      <View style={styles.content}>
        <AudioContentRenderer />
      </View>

      <MiniPlayer />
    </Container>
  )
}

const styles = StyleSheet.create({
  container: {
    gap: 8,
    paddingHorizontal: 10,
    paddingVertical: 8,
    paddingBottom: 0,
  },
  content: {
    flex: 1,
  },
  header: {
    width: "100%",
    gap: 15,
  }
})