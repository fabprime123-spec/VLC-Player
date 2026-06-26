import React, { useEffect, useRef, useState } from "react"
import {
  Animated,
  LayoutChangeEvent,
  PanResponder,
  StyleSheet,
  View,
} from "react-native"

export interface SliderProps {
  defaultValue?: number
  value?: number
  onValueChange?: (val: number) => void
  onSlidingComplete?: (val: number) => void
  min?: number
  max?: number
  step?: number
  isDisabled?: boolean
  isReversed?: boolean
  trackHeight?: number
  thumbSize?: number
  activeColor?: string
  inactiveColor?: string
  thumbColor?: string
  thumbBorderColor?: string
  scaleOnSliding?: boolean
  pointerEvent?: boolean
}

export function Slider({
  defaultValue = 0,
  value: controlledValue,
  onValueChange,
  onSlidingComplete,
  min = 0,
  max = 100,
  step,
  isDisabled = false,
  isReversed = false,
  trackHeight = 16,
  thumbSize = 16,
  activeColor = "#3b82f6",
  inactiveColor = "#e2e8f0",
  thumbColor = "#ffffff",
  thumbBorderColor = thumbColor,
  scaleOnSliding = true,
  pointerEvent = true
}: SliderProps) {
  const [localValue, setLocalValue] = useState(defaultValue)
  const isControlled = controlledValue !== undefined
  const currentValue = isControlled ? controlledValue : localValue

  // Ref to track if the user is actively sliding
  const isSlidingRef = useRef(false)

  // Animated value representing the current value of the slider
  const position = useRef(new Animated.Value(currentValue)).current

  // Layout width
  const [trackWidth, setTrackWidth] = useState(0)

  // Animated scale for thumb press/drag animation
  const thumbScale = useRef(new Animated.Value(1)).current

  // Store variables in ref for PanResponder callbacks
  const stateRef = useRef({
    currentValue,
    min,
    max,
    step,
    trackWidth,
    isReversed,
    isDisabled,
    onValueChange,
    onSlidingComplete,
    thumbSize,
  })

  useEffect(() => {
    stateRef.current = {
      currentValue,
      min,
      max,
      step,
      trackWidth,
      isReversed,
      isDisabled,
      onValueChange,
      onSlidingComplete,
      thumbSize,
    }
  }, [
    currentValue,
    min,
    max,
    step,
    trackWidth,
    isReversed,
    isDisabled,
    onValueChange,
    onSlidingComplete,
    thumbSize,
  ])

  useEffect(() => {
    // Sync animated position with external/state updates only when not sliding
    if (!isSlidingRef.current) {
      Animated.timing(position, {
        toValue: currentValue,
        duration: 0,
        useNativeDriver: false,
      }).start()
    }
  }, [currentValue])

  const getValueFromLocation = (locationX: number) => {
    const { min, max, trackWidth, isReversed, step, thumbSize } = stateRef.current
    const maxMove = Math.max(1, trackWidth - thumbSize)

    // Center the thumb on the touch location
    const clampedX = Math.max(0, Math.min(locationX - thumbSize / 2, maxMove))
    let percentage = clampedX / maxMove
    if (isReversed) {
      percentage = 1 - percentage
    }

    let newValue = min + percentage * (max - min)
    if (step && step > 0) {
      newValue = Math.round(newValue / step) * step
    }

    return Math.max(min, Math.min(newValue, max))
  }

  const getValueFromDrag = (startingValue: number, dx: number) => {
    const { min, max, trackWidth, isReversed, step, thumbSize } = stateRef.current
    const maxMove = Math.max(1, trackWidth - thumbSize)

    let dragDeltaPct = dx / maxMove
    if (isReversed) {
      dragDeltaPct = -dragDeltaPct
    }

    const dragDeltaVal = dragDeltaPct * (max - min)
    let newValue = startingValue + dragDeltaVal
    if (step && step > 0) {
      newValue = Math.round(newValue / step) * step
    }

    return Math.max(min, Math.min(newValue, max))
  }

  const startValRef = useRef(currentValue)

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => !stateRef.current.isDisabled,
      onMoveShouldSetPanResponder: () => !stateRef.current.isDisabled,
      onPanResponderTerminationRequest: () => false,

      onPanResponderGrant: (evt, gestureState) => {
        if (stateRef.current.isDisabled) return

        isSlidingRef.current = true

        if (scaleOnSliding) {
          Animated.spring(thumbScale, {
            toValue: 1.25,
            useNativeDriver: false,
          }).start()
        }

        const locX = evt.nativeEvent.locationX
        const initialVal = getValueFromLocation(locX)
        startValRef.current = initialVal

        position.stopAnimation()
        Animated.timing(position, {
          toValue: initialVal,
          duration: 150,
          useNativeDriver: false,
        }).start()

        if (!isControlled) {
          setLocalValue(initialVal)
        }
        stateRef.current.onValueChange?.(initialVal)
      },

      onPanResponderMove: (evt, gestureState) => {
        if (stateRef.current.isDisabled) return

        const newVal = getValueFromDrag(startValRef.current, gestureState.dx)

        position.stopAnimation()
        position.setValue(newVal)

        if (!isControlled) {
          setLocalValue(newVal)
        }
        stateRef.current.onValueChange?.(newVal)
      },

      onPanResponderRelease: (evt, gestureState) => {
        if (stateRef.current.isDisabled) return

        isSlidingRef.current = false

        if (scaleOnSliding) {
          Animated.spring(thumbScale, {
            toValue: 1,
            friction: 5,
            tension: 40,
            useNativeDriver: false,
          }).start()
        }

        const finalVal = getValueFromDrag(
          startValRef.current,
          gestureState.dx
        )

        position.stopAnimation()
        position.setValue(finalVal)

        if (!isControlled) {
          setLocalValue(finalVal)
        }
        stateRef.current.onSlidingComplete?.(finalVal)
      },

      onPanResponderTerminate: () => {
        isSlidingRef.current = false
        if (scaleOnSliding) {
          Animated.spring(thumbScale, {
            toValue: 1,
            useNativeDriver: false,
          }).start()
        }
      },
    })
  ).current

  const onLayout = (e: LayoutChangeEvent) => {
    setTrackWidth(e.nativeEvent.layout.width)
  }

  const maxMove = Math.max(0, trackWidth - thumbSize)

  const thumbLeft = position.interpolate({
    inputRange: [min, max],
    outputRange: isReversed ? [maxMove, 0] : [0, maxMove],
    extrapolate: "clamp",
  })

  const filledTrackLeft = position.interpolate({
    inputRange: [min, max],
    outputRange: isReversed
      ? [Math.max(thumbSize / 2, trackWidth - thumbSize / 2), thumbSize / 2]
      : [0, 0],
    extrapolate: "clamp",
  })

  const filledTrackWidth = position.interpolate({
    inputRange: [min, max],
    outputRange: [thumbSize / 2, Math.max(thumbSize / 2, trackWidth - thumbSize / 2)],
    extrapolate: "clamp",
  })

  const pct = max === min ? 0 : (currentValue - min) / (max - min)

  let filledTrackStyle = {}
  if (trackWidth > 0) {
    filledTrackStyle = {
      left: filledTrackLeft,
      width: filledTrackWidth,
    }
  } else {
    // Fallback before layout
    filledTrackStyle = isReversed
      ? { right: 0, width: `${pct * 100}%` }
      : { left: 0, width: `${pct * 100}%` }
  }

  return (
    <View
      style={[
        styles.container,
        { opacity: isDisabled ? 0.5 : 1, pointerEvents: pointerEvent ? "auto" : "none" },
      ]}
      onLayout={onLayout}
      {...panResponder.panHandlers}
    >
      <View
        style={[
          styles.track,
          {
            height: trackHeight,
            backgroundColor: inactiveColor,
          },
        ]}
        pointerEvents="none"
      >
        <Animated.View
          style={[
            styles.filledTrack,
            filledTrackStyle,
            {
              backgroundColor: activeColor,
            },
          ]}
        />
        <Animated.View
          style={[
            styles.thumb,
            {
              width: thumbSize,
              height: thumbSize,
              left: thumbLeft,
              transform: [
                { scale: scaleOnSliding ? thumbScale : 1 },
              ],
              borderColor: thumbBorderColor,
              backgroundColor: thumbColor,
            },
          ]}
        />
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    height: 40,
    justifyContent: "center",
  },
  track: {
    width: "100%",
    borderRadius: 999,
    position: "relative",
    justifyContent: "center",
    overflow: "hidden", // Keep track background rounded corners perfect
  },
  filledTrack: {
    height: "100%",
    position: "absolute",
    borderRadius: 0,
  },
  thumb: {
    position: "absolute",
    borderWidth: 2,
    borderRadius: 999,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.15,
    shadowRadius: 3,
    elevation: 3,
  },
})