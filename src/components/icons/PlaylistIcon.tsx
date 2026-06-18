import React, { JSX } from "react"
import { StyleSheet, View } from "react-native"
import Svg, { G, Path, Circle } from "react-native-svg"
import { IconProps } from "../../types/icon.type"

export const PlaylistIcon = React.memo(function PlaylistIcon({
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
            d="M 4 6 H 20 M 4 12 H 14 M 4 18 H 14"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <Path
            d="M 18 15 V 8 H 21"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <Circle
            cx={16.5}
            cy={15}
            r={1.5}
            stroke={color}
            strokeWidth={strokeWidth}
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
