import { createContext, useContext, useState, useCallback } from 'react'
import { ThemeProvider } from 'styled-components'
import light from '../styles/themes/light'
import dark from '../styles/themes/dark'
import storage from '../services/storage'

const ThemeContext = createContext()

export function ThemeProviderWrapper({ children }) {
  const [themeName, setThemeName] = useState(() => storage.loadTheme())

  const toggleTheme = useCallback(() => {
    setThemeName((prev) => {
      const next = prev === 'light' ? 'dark' : 'light'
      storage.saveTheme(next)
      return next
    })
  }, [])

  const theme = themeName === 'light' ? light : dark

  return (
    <ThemeContext.Provider value={{ themeName, toggleTheme }}>
      <ThemeProvider theme={theme}>{children}</ThemeProvider>
    </ThemeContext.Provider>
  )
}

export const useTheme = () => {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useTheme must be used within ThemeProviderWrapper')
  }
  return context
}
