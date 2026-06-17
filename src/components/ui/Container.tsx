import { StatusBar, StyleSheet, View, ViewProps } from "react-native"
import { useTheme } from "../../theme/Theme"
import { SafeAreaView } from "react-native-safe-area-context"

interface ContainerProps extends ViewProps {
  variant?: "default" | "card"
  padding?: number
  center?: boolean
  safe?: boolean
}

export function Container({
  style, children, safe = true, ...props
}: ContainerProps) {
  const { theme, mode } = useTheme()
  const Wrapper = safe ? SafeAreaView : View

  return (
    <>
      <StatusBar
        backgroundColor={theme.background}
        barStyle={mode == "dark" ? "light-content" : "dark-content"}
      />
      <Wrapper style={{ flex: 1, backgroundColor: theme.background }} edges={["top"]}>
        <View
          style={[styles.container, style]}
          {...props}
        >
          {children}
        </View>
      </Wrapper>
    </>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  }
})