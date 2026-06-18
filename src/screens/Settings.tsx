import { Switch, TouchableOpacity } from 'react-native'
import { Container } from '../components/ui/Container'
import { Text } from '../components/ui/Text'
import { useTheme } from '../theme/Theme'

function Settings() {
  const { toggleTheme, theme, mode } = useTheme()

  return (
    <Container style={{ justifyContent: "center", alignItems: "center" }}>
      <Text>Settings</Text>
      <TouchableOpacity onPress={toggleTheme} style={{ backgroundColor: theme.card, padding: 10, borderRadius: 10, margin: 10 }}>
        <Text>Change Theme</Text>
      </TouchableOpacity>
      <Switch value={mode === "dark"} onValueChange={toggleTheme} />
    </Container>
  )
}

export default Settings