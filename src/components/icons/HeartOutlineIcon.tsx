import React, { JSX } from "react"
import { StyleSheet, View } from "react-native"
import Svg, { G, Path } from "react-native-svg"
import { IconProps } from "../../types/icon.type"

export function HeartOutlineIcon({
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
            d="M 12 6 C 10 3, 5 3, 3 7 C 1 11, 6 16, 12 20 C 18 16, 23 11, 21 7 C 19 3, 14 3, 12 6 Z"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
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
