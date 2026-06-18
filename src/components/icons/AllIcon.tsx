import React, { JSX } from "react"
import { StyleSheet, View } from "react-native"
import Svg, { G, Path, Rect } from "react-native-svg"
import { IconProps } from "../../types/icon.type"

export const AllIcon = React.memo(function AllIcon({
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
          {/* Outer square box */}
          <Rect
            x={3}
            y={3}
            width={18}
            height={18}
            rx={2.5}
            stroke={color}
            strokeWidth={strokeWidth}
            fill="none"
          />
          {/* Horizontal and vertical divider cross lines */}
          <Path
            d="M 12 3 V 21 M 3 12 H 21"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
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