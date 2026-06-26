import { Audio } from "../../types/audio/audio.type"
import { MetadataEngine } from "../metadata.engine"
import { AUDIO_EXTENSIONS,  } from "../../constants/extensions"

export const AudioScanner = {
  async scan(files: string[]): Promise<Audio[]>{
    const audios: Audio[] = []

    for(const file of files){
      const extension = file.split(".").pop()?.toLowerCase()
      if(extension && AUDIO_EXTENSIONS.includes(extension)){
        const audio = await MetadataEngine.readAudio(file)
        audios.push(audio)
      }
    }

    return audios
  }
}