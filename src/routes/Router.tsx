import { createBottomTabNavigator } from "@react-navigation/bottom-tabs"
import { NavigationContainer } from "@react-navigation/native"

import { Pages } from "../screens/pages"
import { useTheme } from "../theme/Theme"
import { TabBar } from "./TabBar"

const Tab = createBottomTabNavigator()

export function Router() {
  const { theme, accent } = useTheme()
  const { Video, Audio, Image, Browse, Settings } = Pages

  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{ headerShown: false }}
        tabBar={(props) => <TabBar {...props} />}
        initialRouteName={"Audio"}
      >
        <Tab.Screen name="Video" component={Video} />
        <Tab.Screen name="Audio" component={Audio} />
        <Tab.Screen name="Image" component={Image} />
        <Tab.Screen name="Browse" component={Browse} />
        <Tab.Screen name="Settings" component={Settings} />

      </Tab.Navigator>
    </NavigationContainer>
  )
}