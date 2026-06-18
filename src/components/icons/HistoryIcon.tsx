import React, { JSX } from "react"
import { StyleSheet, View } from "react-native"
import Svg, { G, Path } from "react-native-svg"
import { IconProps } from "../../types/icon.type"

export const HistoryIcon = React.memo(function HistoryIcon({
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
          {/* Circular clock path with arrow */}
          <Path
            d="M 12 3 A 9 9 0 1 1 4.5 7.5"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
          />
          {/* Arrowhead */}
          <Path
            d="M 8.5 7.5 H 4.5 V 3.5"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Clock hands */}
          <Path
            d="M 12 7 V 12 H 16"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </G>
      </Svg>
    </View>
  )
})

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
