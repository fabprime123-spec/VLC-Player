import React, { JSX } from "react"
import { StyleSheet, View } from "react-native"
import Svg, { G, Path } from "react-native-svg"
import { IconProps } from "../../types/icon.type"

export function ShuffleIcon({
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
          {/* Crossing path 1 */}
          <Path
            d="M 3 18 H 7 C 9.5 18, 14.5 6, 17 6 H 21"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Crossing path 2 */}
          <Path
            d="M 3 6 H 7 C 9.5 6, 14.5 18, 17 18 H 21"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Top arrowhead */}
          <Path
            d="M 18 3 L 21 6 L 18 9"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Bottom arrowhead */}
          <Path
            d="M 18 15 L 21 18 L 18 21"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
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
