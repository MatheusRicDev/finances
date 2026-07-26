export const formatCurrency = (value) => {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value)
}

export const formatDate = (dateString) => {
  return new Date(dateString + 'T12:00:00').toLocaleDateString('pt-BR')
}

export const formatMonth = (dateString) => {
  const date = new Date(dateString + 'T12:00:00')
  return date.toLocaleDateString('pt-BR', { month: 'short', year: '2-digit' })
}

export const getMonthKey = (dateString) => {
  return dateString.slice(0, 7)
}
