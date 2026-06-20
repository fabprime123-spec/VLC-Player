import React, { JSX } from "react"
import { StyleSheet, View } from "react-native"
import Svg, { G, Path } from "react-native-svg"
import { IconProps } from "../../types/icon.type"

export function RepeatOnIcon({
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
          {/* Top line loop going right */}
          <Path
            d="M 6 8 H 17 C 19 8, 20 9, 20 12"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Bottom line loop going left */}
          <Path
            d="M 18 16 H 7 C 5 16, 4 15, 4 12"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Top-right arrowhead pointing down */}
          <Path
            d="M 17.5 11 L 20 14 L 22.5 11"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Bottom-left arrowhead pointing up */}
          <Path
            d="M 1.5 13 L 4 10 L 6.5 13"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* The digit '1' in the center */}
          <Path
            d="M 11 10 H 12 V 14"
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
