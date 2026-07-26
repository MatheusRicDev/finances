import { createContext, useContext, useReducer, useEffect, useMemo } from 'react'
import { v4 as uuidv4 } from 'uuid'
import storage from '../services/storage'
import { categoriesList } from '../utils/categories'

const FinanceContext = createContext()

const ACTIONS = {
  ADD: 'ADD',
  UPDATE: 'UPDATE',
  DELETE: 'DELETE',
  LOAD: 'LOAD',
}

function financeReducer(state, action) {
  switch (action.type) {
    case ACTIONS.ADD:
      return [{ id: uuidv4(), ...action.payload }, ...state]
    case ACTIONS.UPDATE:
      return state.map((t) =>
        t.id === action.payload.id ? { ...t, ...action.payload.data } : t
      )
    case ACTIONS.DELETE:
      return state.filter((t) => t.id !== action.payload)
    case ACTIONS.LOAD:
      return action.payload
    default:
      return state
  }
}

export function FinanceProvider({ children }) {
  const [transactions, dispatch] = useReducer(
    financeReducer,
    [],
    () => storage.loadTransactions()
  )

  useEffect(() => {
    storage.saveTransactions(transactions)
  }, [transactions])

  const addTransaction = (data) => {
    dispatch({ type: ACTIONS.ADD, payload: data })
  }

  const updateTransaction = (id, data) => {
    dispatch({ type: ACTIONS.UPDATE, payload: { id, data } })
  }

  const deleteTransaction = (id) => {
    dispatch({ type: ACTIONS.DELETE, payload: id })
  }

  const totals = useMemo(() => {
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

  const monthlyData = useMemo(() => {
    const months = {}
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
    const cats = {}
    for (const t of transactions) {
      if (t.type === 'expense') {
        cats[t.category] = (cats[t.category] || 0) + Number(t.amount)
      }
    }
    return cats
  }, [transactions])

  const value = useMemo(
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

export const useFinance = () => {
  const context = useContext(FinanceContext)
  if (!context) {
    throw new Error('useFinance must be used within FinanceProvider')
  }
  return context
}
