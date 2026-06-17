import { TouchableOpacity } from 'react-native'
import { Container } from '../components/ui/Container'
import { Text } from '../components/ui/Text'
import { useTheme } from '../theme/Theme'

function Settings() {
  const { toggleTheme, theme } = useTheme()

  return (
    <Container style={{ justifyContent: "center", alignItems: "center" }}>
      <Text>Settings</Text>
      <TouchableOpacity onPress={toggleTheme} style={{ backgroundColor: theme.ring, padding: 10, borderRadius: 10, margin: 10 }}>
        <Text>Change Theme</Text>
      </TouchableOpacity>
    </Container>
  )
}

export default Settings