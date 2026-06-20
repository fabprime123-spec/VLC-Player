import RNSlider from "@react-native-community/slider"
import { useEffect, useRef, useState } from "react"
import { View, StyleSheet, StyleProp, ViewStyle } from "react-native"

interface SliderProps {
  value: number
  min?: number
  max?: number
  onChange?: (value: number) => void
  trackColor?: string
  progressColor?: string
  thumbColor?: string
  thumbSize?: number
  trackHeight?: number
  style?: StyleProp<ViewStyle>
}

export function Slider({
  value,
  min = 0,
  max = 100,
  onChange,
  trackColor = "#333",
  progressColor = "#888",
  thumbSize = 15,
  thumbColor = "#fff",
  trackHeight = 15,
  style
}: SliderProps) {
  const [position, setPosition] = useState(value)
  const isSliding = useRef(false)

  useEffect(() => {
    if (!isSliding.current) {
      setPosition(value)
    }
  }, [value])

  const percent = Math.min(1, Math.max(0, (position - min) / (max - min)))

  return (
    <View style={[styles.container, style]}>
      <View style={[styles.track, { backgroundColor: trackColor, height: trackHeight }]}>
        <View style={[styles.indicator, {
          borderTopLeftRadius: 200,
          borderBottomLeftRadius: 200,
          backgroundColor: value !== 0 ? progressColor : "#ffffff00",
          width: `${2 + percent * 96}%`,
        }]}
        />
      </View>
      <RNSlider
        minimumValue={min || 0}
        maximumValue={max || 1}
        value={position}
        thumbSize={thumbSize}
        thumbTintColor={thumbColor}
        onValueChange={(v) => {
          setPosition(v)
          onChange?.(v)
        }}
        onSlidingStart={() => {
          isSliding.current = true
        }}
        onSlidingComplete={(v) => {
          isSliding.current = false
          setPosition(v)
        }}
        minimumTrackTintColor={"#00000000"}
        maximumTrackTintColor={"#00000000"}
        style={{ height: trackHeight }}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    height: "auto"
  },
  track: {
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



// import { StyleSheet, View, StyleProp, ViewStyle } from "react-native"
// import RNSlider from "@react-native-community/slider"

// interface SliderProps {
//   value: number
//   min?: number
//   max?: number
//   onChange?: (value: number) => void
//   trackColor?: string
//   progressColor?: string
//   thumbColor?: string
//   height?: number
//   width?: number | `${number}%`
//   style?: StyleProp<ViewStyle>
// }

// export function Slider({
//   value,
//   min = 0,
//   max = 1,
//   onChange,
//   trackColor = "#444",
//   progressColor = "#fff",
//   thumbColor = "#fff",
//   height = 5,
//   width = "100%",
//   style
// }: SliderProps) {
//   const percent = Math.min(1, Math.max(0, (value - min) / (max - min)))

//   return (
//     <View style={[styles.container, { width: width, height: height }, style]}>
//       <View style={[styles.track, { height: height, backgroundColor: trackColor }]} />
//       <View style={[styles.progress, { height, width: `${percent}%`, backgroundColor: progressColor }]} />
//       <RNSlider
//         style={[styles.slider, { height: 30 }]}
//         minimumValue={min}
//         maximumValue={max}
//         value={value}
//         thumbTintColor={thumbColor}
//         minimumTrackTintColor={"#00000000"}
//         maximumTrackTintColor={"#00000000"}
//         onValueChange={(v) => onChange?.(v)}
//       />
//     </View>
//   )
// }

// const styles = StyleSheet.create({
//   container: {
//     justifyContent: "center"
//   },
//   track: {
//     position: "absolute",
//     width: "100%",
//     borderRadius: 300,
//   },
//   progress: {
//     position: "absolute",
//     left: 0,
//     borderRadius: 100
//   },
//   slider: {
//     width: "100%"
//   }
// })

/*return (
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
      <RNSlider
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
  )*/