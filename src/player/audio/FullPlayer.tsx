import { View, StyleSheet, TouchableOpacity, Dimensions, Animated } from "react-native"
import { Text } from "../../components/ui/Text"
import { useTheme } from "../../theme/Theme"
import { useNavigation } from "@react-navigation/native"
import { useRef } from "react"
import { PanGestureHandler, State } from "react-native-gesture-handler"
import { SafeAreaView } from "react-native-safe-area-context"
import { AudioSlider } from "./AudioSlider"
import { Artwork } from "./Artwork"
import { ThreeDotsIcon } from "../../components/icons/ThreeDotsIcon"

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
      style={[
        styles.container,
        {
          backgroundColor: theme.background,
          transform: [{ translateY }]
        }
      ]}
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
        <AudioSlider value={0} max={100} />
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
    paddingTop: 20,
  },
  handle: {
    width: 50,
    height: 5,
    borderRadius: 20,
    marginBottom: 40,
  },
  artwork: {
    width: 280,
    height: 280,
    borderRadius: 25
  },
  title: {
    fontSize: 26,
    marginTop: 30
  },
  safe: {
    flex: 1,
    width: "100%",
    alignItems: "center",
    gap: 10
  },
  dragArea: {
    width: "100%",
    height: "auto",
    alignItems: "center"
  }
})