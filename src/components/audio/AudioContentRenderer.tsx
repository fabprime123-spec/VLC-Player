import { Views } from "./views/audio.view"
import { useAudioStore } from "../../store/audio/audio.store"
import React from "react"

export const AudioContentRenderer = React.memo(function AudioContentRenderer() {
  const activeTab = useAudioStore(s => s.activeTab)
  const { AllView, PlaylistView, FolderView, GenreView, AlbumView, ArtistView, FrequentView, HistoryView, MVView } = Views

  switch (activeTab) {
    case "all":
      return <AllView />
    case "playlists":
      return <PlaylistView />
    case "folders":
      return <FolderView />
    case "genres":
      return <GenreView />
    case "albums":
      return <AlbumView />
    case "artists":
      return <ArtistView />
    case "frequent":
      return <FrequentView />
    case "history":
      return <HistoryView />
    case "mv":
      return <MVView />
    default: return <AllView />
  }
})