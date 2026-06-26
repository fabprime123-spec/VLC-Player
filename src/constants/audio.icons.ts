import { MvIcon } from "./icons"

import { ListMusic, Grid2X2, FolderClosed, Disc3, AudioLines, History, Headphones, Users } from "lucide-react-native"
import { IconProps } from "../types/icon.type"

export const audioIcons: AudioIcons = {
  all: Grid2X2,
  playlists: ListMusic,
  folders: FolderClosed,
  genres: Headphones,
  albums: Disc3,
  artists: Users,
  frequent: AudioLines,
  history: History,
  mv: MvIcon
}

export interface AudioIcons {
  all: (props: IconProps) => React.ReactNode
  playlists: (props: IconProps) => React.ReactNode
  folders: (props: IconProps) => React.ReactNode
  genres: (props: IconProps) => React.ReactNode
  albums: (props: IconProps) => React.ReactNode
  artists: (props: IconProps) => React.ReactNode
  frequent: (props: IconProps) => React.ReactNode
  history: (props: IconProps) => React.ReactNode
  mv: (props: IconProps) => React.ReactNode
}