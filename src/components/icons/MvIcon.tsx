import React, { JSX } from "react"
import { StyleSheet, View } from "react-native"
import Svg, { G, Path, Rect } from "react-native-svg"
import { IconProps } from "../../types/icon.type"

export const MvIcon = React.memo(function MvIcon({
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
          {/* Widescreen rectangle */}
          <Rect
            x={2}
            y={5}
            width={20}
            height={14}
            rx={2.5}
            stroke={color}
            strokeWidth={strokeWidth}
            fill="none"
          />
          {/* Play triangle */}
          <Path
            d="M 10 9 L 15 12 L 10 15 Z"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinejoin="round"
            fill="none"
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
