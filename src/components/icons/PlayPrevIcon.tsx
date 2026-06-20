import React, { JSX } from "react"
import { StyleSheet, View } from "react-native"
import Svg, { G, Path, Rect } from "react-native-svg"
import { IconProps } from "../../types/icon.type"

export function PlayPrevIcon({
  size = 24,
  color = "#fff",
  strokeWidth = 1.5,
  scaleX = 1,
  scaleY = 1,
  style,
}: IconProps): JSX.Element {
  return (
    <View style={[styles.container, { width: size, height: size }, style]}>
      <Svg width="100%" height="100%" viewBox="-3 -3 30 30" fill="none" style={styles.svg}>
        <G transform={`scale(${scaleX * 1.0}, ${scaleY * 1.0})`} origin="12, 12">
          {/* Solid rounded start bar */}
          <Rect
            x={4.5}
            y={5.5}
            width={3}
            height={13}
            rx={1.5}
            fill={color}
            stroke={color}
            strokeWidth={strokeWidth}
          />
          {/* Solid rounded left play triangle */}
          <Path
            d="M 17.5 6.5 C 17.5 5.7, 16.7 5.2, 16.0 5.6 L 9.5 10.8 C 8.8 11.2, 8.8 12.2, 9.5 12.6 L 16.0 17.8 C 16.7 18.2, 17.5 17.7, 17.5 16.9 Z"
            fill={color}
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinejoin="round"
          />
        </G>
      </Svg>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    justifyContent: "center",
    alignItems: "center",
    padding: 2,
  },
  svg: {
    overflow: "visible",
  },
})
