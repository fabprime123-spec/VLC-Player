import { Audio } from "./audio.type"

export interface Playlist {
  id: string
  name: string
  audios: Audio[]
  createdAt: number
  favorite?: boolean
}