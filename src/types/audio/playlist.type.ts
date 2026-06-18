import { Audio } from "./audio.type"

export interface Playlist {
  id: string
  name: string
  audioIds: string[]
  createdAt: number
  favorite?: boolean
}