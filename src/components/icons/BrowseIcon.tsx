import React from "react"
import Svg, { Path } from "react-native-svg"

export function BrowseIcon({ size = 24, color = "#fff", strokeWidth = 2 }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M4 4h16v4H4zM4 10h16v4H4zM4 16h16v4H4z"
        stroke={color}
        strokeWidth={strokeWidth}
      />
    </Svg>
  )
}