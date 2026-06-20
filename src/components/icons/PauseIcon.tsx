import React, { JSX } from "react"
import { StyleSheet, View } from "react-native"
import Svg, { G, Rect } from "react-native-svg"
import { IconProps } from "../../types/icon.type"

export function PauseIcon({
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
          <Rect
            x={6.5}
            y={5.5}
            width={3.5}
            height={13}
            rx={1.75}
            fill={color}
            stroke={color}
            strokeWidth={strokeWidth}
          />
          <Rect
            x={14}
            y={5.5}
            width={3.5}
            height={13}
            rx={1.75}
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
