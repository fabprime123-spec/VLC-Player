import { create } from "zustand"
import { Audio } from "../../types/audio/audio.type"
import { AudioEngine } from "../../audio/audio.engine"

interface AudioPlayerState {
  currentAudio: Audio | null
  audioPlaying: boolean
  currentAudioTime: number
  audioDuration: number
  audioQueue: Audio[]

  playAudio: (audio: Audio) => void
  pauseAudio: () => void
  resumeAudio: () => void
  stopAudio: () => void
  nextAudio: () => void
  previousAudio: () => void
  seekAudio: (time: number) => void
}

export const useAudioPlayerStore = create<AudioPlayerState>((set, get) => ({
  currentAudio: null,
  audioPlaying: false,
  currentAudioTime: 0,
  audioDuration: 0,
  audioQueue: [],

  playAudio: (audio: Audio) => {
    AudioEngine.play(audio.path)
    set({ currentAudio: audio, audioPlaying: true })
  },
  pauseAudio: () => {
    AudioEngine.pause()
    set({ audioPlaying: false })
  },
  resumeAudio: () => {
    AudioEngine.resume()
    set({ audioPlaying: true })
  },
  stopAudio: () => {
    AudioEngine.stop()
    set({ audioPlaying: false, currentAudio: null })
  },

  nextAudio: () => {
    const { currentAudio, audioQueue } = get()
    if (!currentAudio) return
    const index = audioQueue.findIndex(item => item.id === currentAudio.id)
    const next = audioQueue[index + 1]
    if (next) set({ currentAudio: next, audioPlaying: true, audioDuration: next.duration })
  },

  previousAudio: () => {
    const { currentAudio, audioQueue } = get()
    if (!currentAudio) return
    const index = audioQueue.findIndex(item => item.id === currentAudio.id)
    const previous = audioQueue[index - 1]
    if (previous) set({ currentAudio: previous, audioPlaying: true, audioDuration: previous.duration })
  },

  seekAudio: (time) => set({})
}))