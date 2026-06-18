import { JSX } from "react"
import { AllIcon, FolderIcon, MusicIcon } from "./icons"
import { IconProps } from "../types/icon.type"

export const audioIcons: AudioIcons = {
  all: AllIcon,
  playlists: MusicIcon,
  folders: FolderIcon,
  genres: MusicIcon,
  albums: MusicIcon,
  artists: MusicIcon,
  frequent: MusicIcon,
  history: MusicIcon,
  mv: MusicIcon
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