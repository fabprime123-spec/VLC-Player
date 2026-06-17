import { ThemeProvider } from './src/theme/Theme'
import { Router } from './src/routes/Router'

function App() {

  return (
    <ThemeProvider>
      <Router />
    </ThemeProvider>
  )
}

export default App