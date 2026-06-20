import React, { JSX } from "react"
import { StyleSheet, View } from "react-native"
import Svg, { G, Path, Rect } from "react-native-svg"
import { IconProps } from "../../types/icon.type"

export function PlayNextIcon({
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
          {/* Solid rounded play triangle */}
          <Path
            d="M 6.5 6.5 C 6.5 5.7, 7.3 5.2, 8.0 5.6 L 14.5 10.8 C 15.2 11.2, 15.2 12.2, 14.5 12.6 L 8.0 17.8 C 7.3 18.2, 6.5 17.7, 6.5 16.9 Z"
            fill={color}
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinejoin="round"
          />
          {/* Solid rounded end bar */}
          <Rect
            x={16.5}
            y={5.5}
            width={3}
            height={13}
            rx={1.5}
            fill={color}
            stroke={color}
            strokeWidth={strokeWidth}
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
