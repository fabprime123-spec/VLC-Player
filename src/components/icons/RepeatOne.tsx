import { StyleSheet, TouchableOpacity } from 'react-native'
import Svg, { Path } from 'react-native-svg'
import { Text } from 'react-native'

interface PureRepeatIconProps {
  size?: number         // Height base of the icon
  color?: string        // Line color
  strokeWidth?: number  // Line thickness
  onPress?: any
}

export function RepeatOne({
  size = 40,
  color = '#ffffff',
  strokeWidth = 2,
  onPress
}: PureRepeatIconProps) {
  // 42/36 ratio scales the width to precisely 1.16x the height
  const autoWidth = size * (42 / 36)

  return (
    <TouchableOpacity onPress={onPress} style={styles.container}>
      <Text style={[styles._1, { color: color }]}>1</Text>
      <Svg
        width={autoWidth}
        height={size}
        viewBox="0 0 42 36"
        fill="none"
      >
        {/* Top half-arrow: Shifted right wall to X=34, keeping the clean gap and tight arrow head */}
        <Path
          d="M 8,21 L 8,12 C 8,9.8 9.8,8 12,8 L 34,8 M 30,4 L 34,8"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Bottom half-arrow: Perfectly balanced right-to-left layout tracking */}
        <Path
          d="M 34,15 L 34,24 C 34,26.2 32.2,28 30,28 L 8,28 M 12,32 L 8,28"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </Svg>
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  container: {
    justifyContent: "center",
    alignItems: "center",
    height: "auto",
    width: "auto"
  },
  _1: {
    position: "absolute",
    fontSize: 10,
    fontWeight: "bold",
  }
})