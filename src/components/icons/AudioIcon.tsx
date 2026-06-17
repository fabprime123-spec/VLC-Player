import Svg, { Path } from "react-native-svg"

interface Props {
  size?: number
  color?: string
  strokeWidth?: number
}

export function AudioIcon({
  size = 24,
  color = "#fff",
  strokeWidth = 2,
}: Props) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M9 18V6l12-2v12"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M6 18a3 3 0 1 0 0.001 0"
        stroke={color}
        strokeWidth={strokeWidth}
      />
      <Path
        d="M18 16a3 3 0 1 0 0.001 0"
        stroke={color}
        strokeWidth={strokeWidth}
      />
    </Svg>
  )
}