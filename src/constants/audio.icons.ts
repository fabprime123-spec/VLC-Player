import { JSX } from "react"
import {
  AllIcon,
  FolderIcon,
  PlaylistIcon,
  GenresIcon,
  AlbumIcon,
  ArtistIcon,
  OftenIcon,
  HistoryIcon,
  MvIcon
} from "./icons"
import { ListMusic, Headphones } from "lucide-react-native"
import { IconProps } from "../types/icon.type"

export const audioIcons: AudioIcons = {
  all: AllIcon,
  playlists: ListMusic,
  folders: FolderIcon,
  genres: Headphones,
  albums: AlbumIcon,
  artists: ArtistIcon,
  frequent: OftenIcon,
  history: HistoryIcon,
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