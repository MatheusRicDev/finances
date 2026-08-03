export type TransactionType = 'income' | 'expense'

export interface Transaction {
  id: string
  type: TransactionType
  description: string
  amount: number
  date: string
  category: string
}

export type TransactionInput = Omit<Transaction, 'id'>

export type ThemeName = 'light' | 'dark'

export interface ThemeColors {
  body: string
  card: string
  text: string
  muted: string
  primary: string
  accent: string
  success: string
  danger: string
  warning: string
  gradient: string
  glass: string
  border: string
  hover: string
  sidebar: string
  headerBg: string
  inputBg: string
}

export interface MonthlyTotals {
  month: string
  income: number
  expense: number
}

export interface Totals {
  income: number
  expense: number
}

export interface CategoryTotals {
  [category: string]: number
}

export interface FinanceContextValue {
  transactions: Transaction[]
  addTransaction: (data: TransactionInput) => void
  updateTransaction: (id: string, data: TransactionInput) => void
  deleteTransaction: (id: string) => void
  categories: string[]
  totals: Totals
  balance: number
  monthlyData: MonthlyTotals[]
  categoryTotals: CategoryTotals
}

export interface ThemeContextValue {
  themeName: ThemeName
  toggleTheme: () => void
}
