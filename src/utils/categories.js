import {
  FaUtensils, FaBus, FaHome, FaGamepad, FaHeartbeat,
  FaBook, FaMoneyBillWave, FaChartLine, FaEllipsisH
} from 'react-icons/fa'

const categories = {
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

export const getCategory = (key) => categories[key] || categories['Outros']

export const categoriesList = Object.keys(categories)

export const expenseCategories = categoriesList.filter(
  (c) => !['Salário', 'Investimentos'].includes(c)
)

export const incomeCategories = ['Salário', 'Investimentos', 'Outros']
