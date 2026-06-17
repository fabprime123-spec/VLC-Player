import Svg, { Path } from "react-native-svg"

interface Props {
  size?: number
  color?: string
  strokeWidth?: number
}

export function VideoIcon({ size = 24, color = "#fff", strokeWidth = 2 }: Props) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M4 6h12v12H4z"
        stroke={color}
        strokeWidth={strokeWidth}
      />
      <Path
        d="M16 10l4-2v8l-4-2"
        stroke={color}
        strokeWidth={strokeWidth}
      />
    </Svg>
  )
}