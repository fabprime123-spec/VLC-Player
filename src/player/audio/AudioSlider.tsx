import Slider from "@react-native-community/slider"
import { View, StyleSheet } from "react-native"
import { useTheme } from "../../theme/Theme"
import { useState } from "react"

interface AudioSliderProps {
  value: number
  max: number
  onChange?: (v: number) => void
}

export function AudioSlider({ value, max }: AudioSliderProps) {
  const { accent, theme } = useTheme()
  const [position, setPosition] = useState(0)

  const percent = max ? position / max : 0
  const indicatorWidth = Math.min(100, Math.max(0, percent * 96 + 2))

  return (
    <View style={styles.container}>
      <View style={[styles.track, { backgroundColor: theme.card }]}>
        <View style={[
          {
            borderTopLeftRadius: position == 0 ? 200 : 100,
            borderBottomLeftRadius: position == 0 ? 200 : 100,
            backgroundColor: position != 0 ? theme.ring + "aa" : "#00000000",
            width: `${indicatorWidth}%`
          },
          styles.indicator]} />
      </View>
      <Slider
        minimumValue={0}
        maximumValue={max || 1}
        value={value}
        thumbSize={18}
        thumbTintColor={accent}
        onValueChange={(val) => setPosition(val)}
        onSlidingComplete={(value) => setPosition(value)}
        minimumTrackTintColor={"#00000000"}
        maximumTrackTintColor={"#00000000"}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
  },
  track: {
    // borderColor: "#fff",
    // borderWidth: 1,
    position: "absolute",
    width: "95%",
    height: "100%",
    borderRadius: 300,
    left: "50%",
    transform: [{ translateX: "-50%" }]
  },
  indicator: {
    height: "100%",
  }
})