import { View, StyleSheet, Dimensions, Animated, Button } from "react-native"
import { useTheme } from "../../theme/Theme"
import { useNavigation } from "@react-navigation/native"
import { useRef, useState } from "react"
import { PanGestureHandler, State } from "react-native-gesture-handler"
import { SafeAreaView } from "react-native-safe-area-context"
import { Artwork } from "./fullplayer/Artwork"
import { ThreeDotsIcon } from "./fullplayer/ThreeDotsIcon"
import { AudioInfo } from "./fullplayer/AudioInfo"
import { AudioSlider } from "./fullplayer/AudioSlider"
import { Controls } from "./fullplayer/Controls"
import { Features } from "./fullplayer/Features"
import { AudioEngine } from "../../audio/audio.engine"

const HEIGHT = Dimensions.get("window").height

export function FullPlayer() {
  const { theme } = useTheme()
  const navigation = useNavigation()
  const translateY = useRef(new Animated.Value(0)).current

  const onGestureEvenet = (event: any) => translateY.setValue(event.nativeEvent.translationY)
  const onStateChange = (event: any) => {
    if (event.nativeEvent.state === State.END) {
      const distance = event.nativeEvent.translationY
      if (distance > 150) {
        Animated.timing(translateY, {
          toValue: HEIGHT,
          duration: 200,
          useNativeDriver: true
        }).start(() => {
          navigation.goBack()
        })
      }
      else {
        Animated.spring(translateY, {
          toValue: 0,
          useNativeDriver: true
        }).start()
      }
    }
  }

  return (
    <Animated.View
      style={[styles.container, {
        backgroundColor: theme.background,
        transform: [{ translateY }]
      }]}
    >
      <SafeAreaView
        style={styles.safe}
        edges={[
          "top",
          "bottom"
        ]}
      >
        <PanGestureHandler
          onGestureEvent={onGestureEvenet}
          onHandlerStateChange={onStateChange}
          activeOffsetY={[-20, 20]}
        >
          <View style={styles.dragArea}>
            <ThreeDotsIcon />
            <Artwork />
          </View>
        </PanGestureHandler>

        <Features />
        <Button onPress={() => AudioEngine.play("android.resource://com.client/raw/test")} title="Audio"></Button>
        <AudioInfo title="A Thousand Years" album="Twilight Saga" artist="Christina Perri" />
        <AudioSlider value={0} max={100} />
        <Controls />
      </SafeAreaView>
    </Animated.View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    alignItems: "center",
  },
  linearGradient: {
    position: "absolute",
    height: "100%",
    width: "100%",
    borderRadius: 5
  },
  handle: {
    width: 50,
    height: 5,
    borderRadius: 20,
  },
  safe: {
    flex: 1,
    width: "100%",
    alignItems: "center",
    justifyContent: "space-evenly",
    paddingVertical: 20,
    paddingBottom: 40,
    gap: 10,
    paddingHorizontal: 20
  },
  dragArea: {
    width: "100%",
    height: "auto",
    alignItems: "center",
    gap: 10
  },
  timeline: {
    width: "100%",
    height: "auto",
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center"
  },
  thumb: {
    height: 5,
    width: 5,
    backgroundColor: "#fff"
  }
})