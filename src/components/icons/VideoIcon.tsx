import React, { JSX } from "react"
import { StyleSheet, View } from "react-native"
import Svg, { Path, G, Circle } from "react-native-svg"
import { IconProps } from "../../types/icon.type"

export const VideoIcon = React.memo(function VideoIcon({
  size = 24,
  color = "#fff",
  strokeWidth = 1.5,
  scaleX = 1,
  scaleY = 1,
  style,
}: IconProps): JSX.Element {
  // Scale the strokeWidth from standard 24px icon space to 1069px viewBox space, corrected for 0.91 group scale
  const scaledStrokeWidth = strokeWidth * (1069 / 24) / 0.8

  return (
    <View style={[styles.container, { width: size, height: size }, style]}>
      <Svg width="100%" height="100%" viewBox="-100 -100 1269 1269" fill="none" style={styles.svg}>
        <G transform={`scale(${scaleX * 0.98}, ${scaleY * 0.98})`} origin="534.5, 534.5">
          {/* Outer browser/player window outline */}
          <Path
            d="M45.265 243.182v583.333c0 52.49 20.852 102.831 57.968 139.948c37.117 37.117 87.458 57.969 139.949 57.969h583.333c52.49 0 102.832-20.852 139.948-57.969c37.117-37.117 57.969-87.458 57.969-139.948V243.182c0-52.49-20.852-102.831-57.969-139.948c-37.116-37.117-87.457-57.969-139.948-57.969H243.182c-52.491 0-102.832 20.852-139.949 57.969c-37.116 37.117-57.968 87.458-57.968 139.948z"
            stroke={color}
            strokeWidth={scaledStrokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Horizontal header separator line */}
          <Path
            d="M107.765 381.356h853.47"
            stroke={color}
            strokeWidth={scaledStrokeWidth}
            strokeLinecap="round"
          />
          {/* Three header dots */}
          <Circle
            cx="230.619"
            cy="254.049"
            r="33.073"
            stroke={color}
            strokeWidth={scaledStrokeWidth}
          />
          <Circle
            cx="334.785"
            cy="254.049"
            r="33.073"
            stroke={color}
            strokeWidth={scaledStrokeWidth}
          />
          <Circle
            cx="438.952"
            cy="254.049"
            r="33.073"
            stroke={color}
            strokeWidth={scaledStrokeWidth}
          />
          {/* Play button triangle */}
          <Path
            d="M446.283 573.535l207.519 119.571-207.519 119.571z"
            stroke={color}
            strokeWidth={scaledStrokeWidth}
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
    padding: 2, // Padding to prevent clipping of borders
  },
  svg: {
    overflow: "visible",
  },
})
