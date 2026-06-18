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
import { IconProps } from "../types/icon.type"

export const audioIcons: AudioIcons = {
  all: AllIcon,
  playlists: PlaylistIcon,
  folders: FolderIcon,
  genres: GenresIcon,
  albums: AlbumIcon,
  artists: ArtistIcon,
  frequent: OftenIcon,
  history: HistoryIcon,
  mv: MvIcon
}

export interface AudioIcons {
  all: (props: IconProps) => JSX.Element
  playlists: (props: IconProps) => JSX.Element
  folders: (props: IconProps) => JSX.Element
  genres: (props: IconProps) => JSX.Element
  albums: (props: IconProps) => JSX.Element
  artists: (props: IconProps) => JSX.Element
  frequent: (props: IconProps) => JSX.Element
  history: (props: IconProps) => JSX.Element
  mv: (props: IconProps) => JSX.Element
}