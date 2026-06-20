import { Audio } from "../types/audio/audio.type"
import cover from "../test/a thousand years.jpg"
import audio from "../test/A Thousand Years.flac"

const textAudio: Audio = {
  id: "test-audio",
  title: "A Thousand Years",
  artist: "Christina Perri",
  album: "Twilight Saga",
  path: audio,
  duration: 286,
  artwork: cover,
  createdAt: Date.now()
}