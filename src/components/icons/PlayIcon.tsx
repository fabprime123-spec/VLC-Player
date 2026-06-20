import React, { JSX } from "react"
import { StyleSheet, View } from "react-native"
import Svg, { G, Path } from "react-native-svg"
import { IconProps } from "../../types/icon.type"

export function PlayIcon({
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
          <Path
            d="M 8.5 6.5 C 8.5 5.7, 9.3 5.2, 10.0 5.6 L 18.5 10.8 C 19.2 11.2, 19.2 12.2, 18.5 12.6 L 10.0 17.8 C 9.3 18.2, 8.5 17.7, 8.5 16.9 Z"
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
