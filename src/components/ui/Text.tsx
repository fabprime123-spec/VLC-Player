import { TextProps, Text as RNText, StyleSheet } from "react-native"
import { useTheme } from "../../theme/Theme"
import { fonts } from "../../constants/fonts"

type TextVariant = "primary" | "secondary" | "muted"
type TextSize = "xs" | "sm" | "md" | "lg" | "xl"
type FontType = "general" | "clash"
type FontWeight = "light" | "regular" | "medium" | "semibold" | "bold"

interface StringProps extends TextProps {
  variant?: TextVariant
  size?: TextSize
  font?: FontType
  weight?: FontWeight
  accent?: boolean
}

export function Text({
  style,
  children,
  variant = "primary",
  size = "md",
  font = "general",
  weight = "regular",
  accent = false,
  ...props
}: StringProps) {
  const { theme, accent: accentColor } = useTheme()

  const getColor = () => {
    if (accent) return accentColor
    switch (variant) {
      case "primary": return theme.foreground
      case "secondary": return theme.muted
      case "muted": return theme.muted
      default: return theme.foreground
    }
  }

  const getSize = () => {
    switch (size) {
      case "xs": return 12
      case "sm": return 14
      case "md": return 16
      case "lg": return 20
      case "xl": return 28
      default: return 16
    }
  }

  const getFontFamily = () => {
    const f = fonts[font]

    switch (weight) {
      case "light": return f.light
      case "regular": return f.regular
      case "medium": return f.medium
      case "semibold": return f.semibold
      case "bold": return f.bold
      default: return f.regular
    }
  }

  return (
    <RNText
      style={[
        styles.base,
        {
          color: getColor(),
          fontSize: getSize(),
          fontFamily: getFontFamily()
        },
        style
      ]}
      {...props}
    >
      {children}
    </RNText>
  )
}

const styles = StyleSheet.create({
  base: {
    includeFontPadding: false // Android fix 🔥
  }
})