import { NativeModules } from "react-native"

const { AudioPlayer } = NativeModules

export const AudioEngine = {
  play(path: string) {
    AudioPlayer.play(path)
  },
  pause() {
    AudioPlayer.pause()
  },
  resume() {
    AudioPlayer.resume()
  },
  stop() {
    AudioPlayer.stop()
  }
}