import { TouchableOpacity } from 'react-native'
import Svg, { Path } from 'react-native-svg'

interface ShuffleProps {
  size?: number         // Height/Width bounding box size
  color?: string        // Line color
  strokeWidth?: number  // Line thickness
  onPress?: any
}

export function Shuffle({
  size = 40,
  color = 'white',
  strokeWidth = 2,
  onPress
}: ShuffleProps) {
  return (
    <TouchableOpacity onPress={onPress}>
      <Svg
        width={size}
        height={size}
        viewBox="0 0 36 32"
        fill="none"
      >
        {/* Top-Left to Bottom-Right Tangent Curve Track */}
        {/* UNCHANGED */}
        <Path
          d="M 4,8 L 9,8 C 17,8 14,24 22,24 L 27,24"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Bottom-Left to Top-Right Tangent Curve Track */}
        {/* UNCHANGED */}
        <Path
          d="M 4,24 L 9,24 C 17,24 14,8 22,8 L 27,8"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Top Right Arrowhead - Shifted left by 5 units to anchor perfectly at (27, 8) */}
        <Path
          d="M 22,3 L 27,8 L 22,3"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Bottom Right Arrowhead - Shifted left by 5 units to anchor perfectly at (27, 24) */}
        <Path
          d="M 22,29 L 27,24 L 22,29"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </Svg>
    </TouchableOpacity>
  )
}