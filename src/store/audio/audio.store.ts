import { create } from "zustand"
import { AudioRoute } from "../../types/audio/audio.routes"
import { Audio } from "../../types/audio/audio.type"

interface AudioState {
  activeTab: AudioRoute,
  searchQuery: string
  sortMode: "recent" | "a-z" | "duration" | "size"
  audios: Audio[]

  setActiveTab: (tab: AudioRoute) => void
  setSearch: (q: string) => void
  setSortMode: (mode: AudioState["sortMode"]) => void
  setAudios: (audios: Audio[]) => void
}

export const useAudioStore = create<AudioState>((set) => ({
  activeTab: "all",
  searchQuery: "",
  sortMode: "a-z",
  audios: [],

  setActiveTab: (tab) => set({ activeTab: tab }),
  setSearch: (q) => set({ searchQuery: q }),
  setSortMode: (mode) => set({ sortMode: mode }),
  setAudios: (audios) => set({ audios: audios })
}))