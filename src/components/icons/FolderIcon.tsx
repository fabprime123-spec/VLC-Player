import React, { JSX } from "react"
import Svg, { G, Path } from "react-native-svg"
import { IconProps } from "../../types/icon.type"

export function FolderIcon({ size = 20, color = "#fff", strokeWidth }: IconProps): JSX.Element {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <G origin="12, 12">
        {/* Exact outline mapping out the unique overlapping folder paths */}
        <Path
          fill={"none"}
          d="M2 7a3 3 0 0 1 3-3h5.5c.7 0 1.3.4 1.7.9L15 9h4a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V7z"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <Path
          fill={"none"}
          d="M12.5 4.5l6.5 16.5"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
        />
      </G>
    </Svg>
  )
}