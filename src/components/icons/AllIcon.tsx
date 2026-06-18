import React, { JSX } from "react"
import Svg, { Path } from "react-native-svg"
import { IconProps } from "../../types/icon.type"

export function AllIcon({ size = 20, color = "#fff" }: IconProps): JSX.Element {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M4 4h7v7H4V4zm9 0h7v7h-7V4zM4 13h7v7H4v-7zm9 0h7v7h-7v-7z"
        stroke={color}
        strokeWidth={1.8}
      />
    </Svg>
  )
}