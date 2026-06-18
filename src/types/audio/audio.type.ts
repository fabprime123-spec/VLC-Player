export interface Audio {
  id: string
  title: string
  artist?: string
  album?: string
  genre?: string
  path: string
  duration: number
  artwork?: string
  folderPath?: string
  size?: number
  mimeType?: string
  createdAt: number
}