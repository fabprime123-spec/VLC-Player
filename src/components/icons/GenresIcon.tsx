import React, { JSX } from "react"
import { StyleSheet, View } from "react-native"
import Svg, { G, Path, Rect } from "react-native-svg"
import { IconProps } from "../../types/icon.type"

export const GenresIcon = React.memo(function GenresIcon({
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
          {/* Headband arch */}
          <Path
            d="M 4 15 A 8 8 0 0 1 20 15"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
          />
          {/* Left ear cup */}
          <Rect
            x={3}
            y={13}
            width={3}
            height={6}
            rx={1.5}
            stroke={color}
            strokeWidth={strokeWidth}
            fill="none"
          />
          {/* Right ear cup */}
          <Rect
            x={18}
            y={13}
            width={3}
            height={6}
            rx={1.5}
            stroke={color}
            strokeWidth={strokeWidth}
            fill="none"
          />
          {/* Inner connection lines */}
          <Path
            d="M 4 15 V 17 M 20 15 V 17"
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
