import React, { JSX } from "react"
import { StyleSheet, View } from "react-native"
import Svg, { Path, G, Rect } from "react-native-svg"
import { IconProps } from "../../types/icon.type"
import { useTheme } from "../../theme/Theme"

export const ImageIcon = React.memo(function ImageIcon({
  size = 24,
  color = "#fff",
  strokeWidth = 1.5,
  scaleX = 1,
  scaleY = 1,
  style,
}: IconProps): JSX.Element {
  const { theme } = useTheme()

  // Outer container is at scale 0.92 (viewBoxScale is 24/32 = 0.75, combined scale is 0.75 * 0.92 = 0.69)
  const containerStrokeWidth = strokeWidth / 0.69

  // Mountains and sun are at scale 0.92 (viewBoxScale * groupScale = 0.75 * 0.92 = 0.69)
  const contentStrokeWidth = strokeWidth / 0.69

  return (
    <View style={[styles.container, { width: size, height: size }, style]}>
      <Svg width="100%" height="100%" viewBox="-3 -3 38 38" fill="none" style={styles.svg}>
        {/* Outer border container scaled to 0.92 (standard size) */}
        <G transform={`scale(${scaleX * 0.95}, ${scaleY * 0.95})`} origin="16, 16">
          <Rect
            x={1.5}
            y={1.5}
            width={29}
            height={29}
            rx={5.5}
            ry={5.5}
            stroke={color}
            strokeWidth={containerStrokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </G>

        {/* Mountains and Sun elements scaled to 0.92 (standard size, perfectly centered) */}
        <G transform={`scale(${scaleX * 0.92}, ${scaleY * 0.92})`} origin="16, 16">
          {/* Left mountain peak */}
          <Path
            d="M5.9577 24.8845C5.42578 25.9483 6.19937 27.2 7.38878 27.2H18.2111C19.4005 27.2 20.1741 25.9483 19.6422 24.8845L14.231 14.0622C13.6414 12.8829 11.9585 12.8829 11.3688 14.0622L5.9577 24.8845Z"
            stroke={color}
            strokeWidth={contentStrokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Right mountain peak with solid background fill to hide the overlapping left mountain lines */}
          <Path
            d="M15.5577 24.8845C15.0258 25.9483 15.7994 27.2 16.9888 27.2H24.6111C25.8005 27.2 26.5741 25.9483 26.0422 24.8845L22.231 17.2622C21.6414 16.0829 19.9585 16.0829 19.3688 17.2622L15.5577 24.8845Z"
            fill={theme.background || "#000000"}
            stroke={color}
            strokeWidth={contentStrokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Sun element */}
          <Path
            d="M24.0002 11.2C25.7675 11.2 27.2002 9.76726 27.2002 7.99995C27.2002 6.23264 25.7675 4.79995 24.0002 4.79995C22.2329 4.79995 20.8002 6.23264 20.8002 7.99995C20.8002 9.76726 22.2329 11.2 24.0002 11.2Z"
            stroke={color}
            strokeWidth={contentStrokeWidth}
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