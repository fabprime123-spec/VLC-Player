import React, { JSX } from "react"
import { StyleSheet, View } from "react-native"
import Svg, { G, Path, Circle } from "react-native-svg"
import { IconProps } from "../../types/icon.type"

export const FolderIcon = React.memo(function FolderIcon({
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
          {/* Folder boundary with opening at bottom-right for the music note */}
          <Path
            d="M 20 12 V 8 C 20 6.9, 19.1 6, 18 6 H 12 L 10 4 H 4 C 2.9 4, 2 4.9, 2 6 V 18 C 2 19.1, 2.9 20, 4 20 H 11"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          {/* Music note in the bottom right */}
          <Path
            d="M 18 18 V 10 H 21"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          <Circle
            cx={16}
            cy={18}
            r={2}
            stroke={color}
            strokeWidth={strokeWidth}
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