import { ThemeProvider } from './src/theme/Theme'
import { Router } from './src/routes/Router'
import { GestureHandlerRootView } from 'react-native-gesture-handler'

function App() {

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ThemeProvider>
        <Router />
      </ThemeProvider>
    </GestureHandlerRootView>
  )
}

export default App