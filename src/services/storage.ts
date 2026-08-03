import type { Transaction } from '../types'
import type { ThemeName } from '../types'

const TRANSACTIONS_KEY = 'finances:transactions'
const THEME_KEY = 'finances:theme'

const storage = {
  loadTransactions(): Transaction[] {
    try {
      const raw = localStorage.getItem(TRANSACTIONS_KEY)
      return raw ? (JSON.parse(raw) as Transaction[]) : []
    } catch {
      return []
    }
  },

  saveTransactions(data: Transaction[]): void {
    try {
      localStorage.setItem(TRANSACTIONS_KEY, JSON.stringify(data))
    } catch {
      // Storage full or unavailable
    }
  },

  loadTheme(): ThemeName {
    try {
      return (localStorage.getItem(THEME_KEY) as ThemeName) || 'dark'
    } catch {
      return 'dark'
    }
  },

  saveTheme(theme: ThemeName): void {
    try {
      localStorage.setItem(THEME_KEY, theme)
    } catch {
      // noop
    }
  },
}

export default storage
