export type MediaType = "audio" | "video"

export interface Audio {
  // identity
  id: string

  // file info
  path: string
  fileName?: string
  folderPath?: string

  // metadata
  title: string
  artist?: string
  album?: string
  genre?: string
  year?: number

  // playback
  duration: number
  size?: number
  bitrate?: number

  // media info (future ffmpeg)
  codec?: string
  sampleRate?: number
  channels?: number

  // artwork
  artwork?: string

  // app data
  createdAt: number
  lastPlayedAt?: number
  playCount?: number
  favorite?: boolean
}