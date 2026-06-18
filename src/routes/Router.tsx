import { createBottomTabNavigator } from "@react-navigation/bottom-tabs"
import { createNativeStackNavigator } from "@react-navigation/native-stack"
import { NavigationContainer } from "@react-navigation/native"

import { Pages } from "../screens/pages"
import { FullPlayer } from "../player/audio/FullPlayer"
import { TabBar } from "./TabBar"

const Tab = createBottomTabNavigator()
const Stack = createNativeStackNavigator()

export function MainTabs() {
  const { Video, Audio, Image, Browse, Settings } = Pages

  return (
    <Tab.Navigator
      screenOptions={{ headerShown: false, lazy: false, freezeOnBlur: true }}
      tabBar={(props) => <TabBar {...props} />}
      initialRouteName={"Audio"}
    >
      <Tab.Screen name="Video" component={Video} />
      <Tab.Screen name="Audio" component={Audio} />
      <Tab.Screen name="Image" component={Image} />
      <Tab.Screen name="Browse" component={Browse} />
      <Tab.Screen name="Settings" component={Settings} />

    </Tab.Navigator>
  )
}

export function Router() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen
          name="MainTabs"
          component={MainTabs}
        />
        <Stack.Screen
          name="FullPlayer"
          component={FullPlayer}
          options={{
            presentation: "transparentModal",
            animation: "slide_from_bottom",
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  )
}