import Slider from "@react-native-community/slider"
import { View, StyleSheet } from "react-native"
import { useTheme } from "../../../theme/Theme"
import { useState } from "react"
import { Text } from "../../../components/ui/Text"
import { Slider as S } from "../../../components/ui/Slider"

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
      <View style={[styles.container, { transform: [{ scaleX: 1.05 }] }]}>
        <View style={[styles.track, { backgroundColor: theme.card }]}>
          <View style={[
            {
              borderTopLeftRadius: position == 0 ? 200 : 100,
              borderBottomLeftRadius: position == 0 ? 200 : 100,
              backgroundColor: position != 0 ? theme.foreground + "66" : "#00000000",
              width: `${indicatorWidth}%`
            },
            styles.indicator]} />
        </View>
        <Slider
          minimumValue={0}
          maximumValue={max || 1}
          value={value}
          thumbSize={12}
          thumbTintColor={theme.foreground}
          onValueChange={(val) => setPosition(val)}
          onSlidingComplete={(value) => setPosition(value)}
          minimumTrackTintColor={"#00000000"}
          maximumTrackTintColor={"#00000000"}
          style={{ height: 12 }}
        />

      </View>
      <View style={styles.time}>
        <Text>0:00</Text>
        <Text>4:45</Text>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    gap: 10
  },
  track: {
    position: "absolute",
    width: "94%",
    height: "100%",
    borderRadius: 300,
    left: "50%",
    transform: [{ translateX: "-50%" }]
  },
  indicator: {
    height: "100%",
  },
  time: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 4
  }
})

{/* <S
          min={0}
          max={max || 1}
          value={position}
          onValueChange={(val) => setPosition(val)}
          onSlidingComplete={(val) => setPosition(val)}
          activeColor={theme.foreground + "66"}
          inactiveColor={theme.card}
          thumbColor={accent}
          thumbBorderColor="transparent"
          trackHeight={16}
          thumbSize={16}
          pointerEvent={false}
        /> */}