import React, { JSX } from "react"
import { StyleSheet, View } from "react-native"
import Svg, { G, Circle, Path } from "react-native-svg"
import { IconProps } from "../../types/icon.type"

export const AlbumIcon = React.memo(function AlbumIcon({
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
          {/* Vinyl outer ring */}
          <Circle
            cx={12}
            cy={12}
            r={9}
            stroke={color}
            strokeWidth={strokeWidth}
          />
          {/* Vinyl center circle */}
          <Circle
            cx={12}
            cy={12}
            r={3}
            stroke={color}
            strokeWidth={strokeWidth}
          />
          {/* Vinyl shine reflection lines */}
          <Path
            d="M 17 7 L 18.5 5.5 M 5.5 18.5 L 7 17"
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