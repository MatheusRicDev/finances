import { createContext, useContext, useState, useCallback } from 'react'
import type { ReactNode } from 'react'
import { ThemeProvider } from 'styled-components'
import light from '../styles/themes/light'
import dark from '../styles/themes/dark'
import storage from '../services/storage'
import type { ThemeContextValue, ThemeName } from '../types'

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined)

export function ThemeProviderWrapper({ children }: { children: ReactNode }) {
  const [themeName, setThemeName] = useState<ThemeName>(() =>
    storage.loadTheme()
  )

  const toggleTheme = useCallback(() => {
    setThemeName((prev) => {
      const next: ThemeName = prev === 'light' ? 'dark' : 'light'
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

export const useTheme = (): ThemeContextValue => {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useTheme must be used within ThemeProviderWrapper')
  }
  return context
}
