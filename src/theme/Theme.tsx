import { accents } from "./accents"
import { colors } from "./colors"
import React, { createContext, ReactNode, useContext, useMemo, useState } from "react"

type ThemeMode = "dark" | "light"
type AccentMode = "rose" | "teal" | "aqua" | "violet" | "orange" | "red" | "yellow" | "underwater"
interface ThemeContextType {
  mode: ThemeMode
  accentMode: AccentMode
  theme: typeof colors.dark
  accent: string
  changeAccent: (accentColor: AccentMode) => void
  toggleTheme: () => void
}

const ThemeContext = createContext<ThemeContextType | null>(null)

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<ThemeMode>("dark")
  const [accentMode, setAccentMode] = useState<AccentMode>("violet")

  const toggleTheme = () => setMode(prev => (prev == "dark" ? "light" : "dark"))
  const changeAccent = (accent: AccentMode) => setAccentMode(accent)

  const value = useMemo<ThemeContextType>(() => {
    return {
      mode,
      accentMode,
      theme: colors[mode],
      accent: accents[accentMode],
      changeAccent,
      toggleTheme
    }
  }, [mode, accentMode])

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) throw new Error("useTheme must be inside ThemeProvider")

  return context
}