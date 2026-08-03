export const formatCurrency = (value: number): string => {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value)
}

export const formatDate = (dateString: string): string => {
  return new Date(dateString + 'T12:00:00').toLocaleDateString('pt-BR')
}

export const formatMonth = (dateString: string): string => {
  const date = new Date(dateString + 'T12:00:00')
  return date.toLocaleDateString('pt-BR', { month: 'short', year: '2-digit' })
}

export const getMonthKey = (dateString: string): string => {
  return dateString.slice(0, 7)
}
