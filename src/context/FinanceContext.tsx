import { createContext, useContext, useReducer, useEffect, useMemo } from 'react'
import type { ReactNode } from 'react'
import { v4 as uuidv4 } from 'uuid'
import storage from '../services/storage'
import { categoriesList } from '../utils/categories'
import type {
  FinanceContextValue,
  MonthlyTotals,
  Totals,
  Transaction,
  TransactionInput,
} from '../types'

const FinanceContext = createContext<FinanceContextValue | undefined>(undefined)

type Action =
  | { type: 'ADD'; payload: TransactionInput }
  | { type: 'UPDATE'; payload: { id: string; data: TransactionInput } }
  | { type: 'DELETE'; payload: string }
  | { type: 'LOAD'; payload: Transaction[] }

function financeReducer(state: Transaction[], action: Action): Transaction[] {
  switch (action.type) {
    case 'ADD':
      return [{ id: uuidv4(), ...action.payload }, ...state]
    case 'UPDATE':
      return state.map((t) =>
        t.id === action.payload.id ? { ...t, ...action.payload.data } : t
      )
    case 'DELETE':
      return state.filter((t) => t.id !== action.payload)
    case 'LOAD':
      return action.payload
    default:
      return state
  }
}

export function FinanceProvider({ children }: { children: ReactNode }) {
  const [transactions, dispatch] = useReducer(
    financeReducer,
    [],
    () => storage.loadTransactions()
  )

  useEffect(() => {
    storage.saveTransactions(transactions)
  }, [transactions])

  const addTransaction = (data: TransactionInput): void => {
    dispatch({ type: 'ADD', payload: data })
  }

  const updateTransaction = (id: string, data: TransactionInput): void => {
    dispatch({ type: 'UPDATE', payload: { id, data } })
  }

  const deleteTransaction = (id: string): void => {
    dispatch({ type: 'DELETE', payload: id })
  }

  const totals = useMemo<Totals>(() => {
    return transactions.reduce(
      (acc, t) => {
        const amount = Number(t.amount)
        if (t.type === 'income') {
          acc.income += amount
        } else {
          acc.expense += amount
        }
        return acc
      },
      { income: 0, expense: 0 }
    )
  }, [transactions])

  const balance = useMemo(() => totals.income - totals.expense, [totals])

  const monthlyData = useMemo<MonthlyTotals[]>(() => {
    const months: Record<string, MonthlyTotals> = {}
    for (const t of transactions) {
      const key = t.date.slice(0, 7)
      if (!months[key]) {
        months[key] = { month: key, income: 0, expense: 0 }
      }
      const amount = Number(t.amount)
      if (t.type === 'income') {
        months[key].income += amount
      } else {
        months[key].expense += amount
      }
    }
    return Object.values(months).sort((a, b) => a.month.localeCompare(b.month))
  }, [transactions])

  const categoryTotals = useMemo(() => {
    const cats: Record<string, number> = {}
    for (const t of transactions) {
      if (t.type === 'expense') {
        cats[t.category] = (cats[t.category] || 0) + Number(t.amount)
      }
    }
    return cats
  }, [transactions])

  const value = useMemo<FinanceContextValue>(
    () => ({
      transactions,
      addTransaction,
      updateTransaction,
      deleteTransaction,
      categories: categoriesList,
      totals,
      balance,
      monthlyData,
      categoryTotals,
    }),
    [transactions, totals, balance, monthlyData, categoryTotals]
  )

  return (
    <FinanceContext.Provider value={value}>{children}</FinanceContext.Provider>
  )
}

export const useFinance = (): FinanceContextValue => {
  const context = useContext(FinanceContext)
  if (!context) {
    throw new Error('useFinance must be used within FinanceProvider')
  }
  return context
}
