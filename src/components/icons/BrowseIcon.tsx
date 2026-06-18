import React, { JSX } from "react"
import { StyleSheet, View } from "react-native"
import Svg, { G, Path } from "react-native-svg"
import { IconProps } from "../../types/icon.type"
import { useTheme } from "../../theme/Theme"

export const BrowseIcon = React.memo(function BrowseIcon({
  size = 24,
  color = "#fff",
  strokeWidth = 1.5,
  scaleX = 1,
  scaleY = 1,
  style,
}: IconProps): JSX.Element {
  const { theme } = useTheme()
  // Correct strokeWidth to account for viewBox scale (24/30 = 0.8) and scale transform (0.96)
  // 0.8 * 0.96 = 0.768
  const correctedStrokeWidth = strokeWidth / 0.768

  return (
    <View style={[styles.container, { width: size, height: size }, style]}>
      <Svg width="100%" height="100%" viewBox="-4 1 36 36" fill="none" style={styles.svg}>
        <G transform={`scale(${scaleX * 1.1}, ${scaleY * 1.1})`} origin="15, 15">
          {/* Back compartment outline */}
          <Path
            d="M24 26H6c-2.2 0-4-1.8-4-4v-9c0-2.2 1.8-4 4-4h18c2.2 0 4 1.8 4 4v9c0 2.2-1.8 4-4 4z"
            stroke={color}
            strokeWidth={correctedStrokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Front flap outline with solid background fill to hide the overlapping compartment behind it */}
          <Path
            d="M13.1 4H6C3.8 4 2 5.8 2 8v14c0 2.2 1.8 4 4 4h18c.5 0 .9-.1 1.3-.2L13.1 4z"
            fill={theme.background || "#000000"}
            stroke={color}
            strokeWidth={correctedStrokeWidth}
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