import React, { JSX } from "react"
import Svg, { Path } from "react-native-svg"
import { IconProps } from "../../types/icon.type"

export const MusicIcon = React.memo(function MusicIcon({ size = 20, color = "#fff" }: IconProps): JSX.Element {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M9 18V5l12-2v13"
        stroke={color}
        strokeWidth={1.8}
      />
    </Svg>
  )
})