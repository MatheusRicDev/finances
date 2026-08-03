import type { IconType } from 'react-icons'
import {
  FaUtensils,
  FaBus,
  FaHome,
  FaGamepad,
  FaHeartbeat,
  FaBook,
  FaMoneyBillWave,
  FaChartLine,
  FaEllipsisH,
} from 'react-icons/fa'

export interface CategoryInfo {
  icon: IconType
  color: string
}

const categories: Record<string, CategoryInfo> = {
  'Alimentação': { icon: FaUtensils, color: '#fb7185' },
  'Transporte': { icon: FaBus, color: '#60a5fa' },
  'Moradia': { icon: FaHome, color: '#f59e0b' },
  'Lazer': { icon: FaGamepad, color: '#a78bfa' },
  'Saúde': { icon: FaHeartbeat, color: '#34d399' },
  'Educação': { icon: FaBook, color: '#f472b6' },
  'Salário': { icon: FaMoneyBillWave, color: '#10b981' },
  'Investimentos': { icon: FaChartLine, color: '#06b6d4' },
  'Outros': { icon: FaEllipsisH, color: '#94a3b8' },
}

export const getCategory = (key: string): CategoryInfo =>
  categories[key] || categories['Outros']

export const categoriesList: string[] = Object.keys(categories)

export const expenseCategories: string[] = categoriesList.filter(
  (c) => !['Salário', 'Investimentos'].includes(c)
)

export const incomeCategories: string[] = ['Salário', 'Investimentos', 'Outros']
