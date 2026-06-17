import React from "react"
import Svg, { Rect, Path } from "react-native-svg"

export function ImageIcon({ size = 24, color = "#fff", strokeWidth = 2 }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Rect
        x="3"
        y="3"
        width="18"
        height="18"
        stroke={color}
        strokeWidth={strokeWidth}
      />
      <Path
        d="M3 16l5-5 4 4 3-3 6 6"
        stroke={color}
        strokeWidth={strokeWidth}
      />
    </Svg>
  )
}