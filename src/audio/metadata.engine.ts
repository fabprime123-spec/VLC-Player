import { Audio } from "../types/audio/audio.type"

export const MetadataEngine = {
  async readAudio(path: string): Promise<Audio> {
    return {
      id: Date.now().toString(),
      title: "Title",
      duration: 0,
      path: path,
      createdAt: Date.now()
    }
  }
}