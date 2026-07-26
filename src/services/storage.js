const TRANSACTIONS_KEY = 'finances:transactions'
const THEME_KEY = 'finances:theme'

const storage = {
  loadTransactions() {
    try {
      const raw = localStorage.getItem(TRANSACTIONS_KEY)
      return raw ? JSON.parse(raw) : []
    } catch {
      return []
    }
  },

  saveTransactions(data) {
    try {
      localStorage.setItem(TRANSACTIONS_KEY, JSON.stringify(data))
    } catch {
      // Storage full or unavailable
    }
  },

  loadTheme() {
    try {
      return localStorage.getItem(THEME_KEY) || 'dark'
    } catch {
      return 'dark'
    }
  },

  saveTheme(theme) {
    try {
      localStorage.setItem(THEME_KEY, theme)
    } catch {
      // noop
    }
  },
}

export default storage
