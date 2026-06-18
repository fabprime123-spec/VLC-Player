import React, { JSX } from "react"
import { StyleSheet, View } from "react-native"
import Svg, { G, Circle, Path } from "react-native-svg"
import { IconProps } from "../../types/icon.type"

export const ArtistIcon = React.memo(function ArtistIcon({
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
          {/* User avatar head */}
          <Circle
            cx={9}
            cy={8}
            r={3}
            stroke={color}
            strokeWidth={strokeWidth}
          />
          {/* User avatar shoulders */}
          <Path
            d="M 3 18 C 3 15, 6 14, 9 14 C 12 14, 15 15, 15 18"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
          />
          {/* Music note */}
          <Path
            d="M 19 16 V 9 H 21.5"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <Circle
            cx={17.5}
            cy={16}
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
