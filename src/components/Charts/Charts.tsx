import { useMemo } from 'react'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  ResponsiveContainer,
  Legend,
  CartesianGrid,
} from 'recharts'
import styled from 'styled-components'
import { useFinance } from '../../context/FinanceContext'
import { formatCurrency, formatMonth } from '../../utils/format'
import Card from '../Card/Card'

const Grid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;

  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
  }
`

const FullWidth = styled.div`
  grid-column: 1 / -1;
`

const ChartTitle = styled.h4`
  font-size: 15px;
  font-weight: 600;
  margin-bottom: 16px;
  color: ${({ theme }) => theme.text};
`

const ChartWrapper = styled.div`
  height: 280px;
`

const CATEGORY_COLORS = [
  '#7c3aed',
  '#06b6d4',
  '#f59e0b',
  '#10b981',
  '#fb7185',
  '#a78bfa',
  '#f472b6',
  '#34d399',
  '#94a3b8',
]

const CustomTooltip = styled.div`
  background: ${({ theme }) => theme.card};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 8px;
  padding: 12px 16px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
`

interface TooltipEntry {
  name?: string | number
  value?: number | string
  color?: string
}

interface ChartTooltipProps {
  active?: boolean
  payload?: TooltipEntry[]
  label?: string | number
  formatter?: (value: number) => string
}

function ChartTooltip({ active, payload, label, formatter }: ChartTooltipProps) {
  if (!active || !payload?.length) return null
  return (
    <CustomTooltip>
      <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 4 }}>
        {label}
      </div>
      {payload.map((entry, idx) => (
        <div
          key={idx}
          style={{
            fontSize: 13,
            color: entry.color,
            display: 'flex',
            gap: 8,
          }}
        >
          <span>{entry.name}:</span>
          <strong>
            {formatter ? formatter(Number(entry.value)) : entry.value}
          </strong>
        </div>
      ))}
    </CustomTooltip>
  )
}

interface CompareEntry {
  name: string
  value: number
  color: string
}

interface PieEntry {
  name: string
  value: number
}

interface LineEntry {
  month: string
  Entradas: number
  Saídas: number
  Saldo: number
}

export default function Charts() {
  const { totals, monthlyData, categoryTotals } = useFinance()

  const compareData = useMemo<CompareEntry[]>(
    () => [
      { name: 'Entradas', value: totals.income, color: '#10b981' },
      { name: 'Saídas', value: totals.expense, color: '#ef4444' },
    ],
    [totals]
  )

  const pieData = useMemo<PieEntry[]>(() => {
    return Object.entries(categoryTotals)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value)
  }, [categoryTotals])

  const lineData = useMemo<LineEntry[]>(() => {
    return monthlyData.map((m) => ({
      month: formatMonth(m.month + '-01'),
      Entradas: m.income,
      Saídas: m.expense,
      Saldo: m.income - m.expense,
    }))
  }, [monthlyData])

  const currentMonth = new Date().toISOString().slice(0, 7)
  const currentMonthData = monthlyData.find((m) => m.month === currentMonth)
  const monthlyBalance = currentMonthData
    ? currentMonthData.income - currentMonthData.expense
    : 0

  return (
    <Grid>
      <Card>
        <ChartTitle>Entradas vs Saídas</ChartTitle>
        <ChartWrapper>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={compareData} barSize={60}>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="rgba(255,255,255,0.04)"
              />
              <XAxis
                dataKey="name"
                stroke="var(--muted)"
                tick={{ fontSize: 13 }}
              />
              <YAxis
                stroke="var(--muted)"
                tick={{ fontSize: 12 }}
                tickFormatter={(v) => formatCurrency(Number(v))}
              />
              <Tooltip content={<ChartTooltip formatter={formatCurrency} />} />
              <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                {compareData.map((entry, idx) => (
                  <Cell key={idx} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartWrapper>
      </Card>

      <Card>
        <ChartTitle>Gastos por Categoria</ChartTitle>
        <ChartWrapper>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={pieData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={3}
              >
                {pieData.map((_, idx) => (
                  <Cell
                    key={idx}
                    fill={CATEGORY_COLORS[idx % CATEGORY_COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip content={<ChartTooltip formatter={formatCurrency} />} />
              <Legend
                verticalAlign="bottom"
                height={36}
                iconType="circle"
                iconSize={8}
                formatter={(value) => (
                  <span style={{ fontSize: 12, color: 'var(--muted)' }}>
                    {value}
                  </span>
                )}
              />
            </PieChart>
          </ResponsiveContainer>
        </ChartWrapper>
      </Card>

      {lineData.length > 0 && (
        <FullWidth>
          <Card>
            <ChartTitle>Evolução Financeira</ChartTitle>
            <div
              style={{
                display: 'flex',
                gap: 16,
                marginBottom: 16,
                flexWrap: 'wrap',
              }}
            >
              <Metric>
                <MetricLabel>Saldo do Mês</MetricLabel>
                <MetricValue $positive={monthlyBalance >= 0}>
                  {formatCurrency(monthlyBalance)}
                </MetricValue>
              </Metric>
              {currentMonthData && (
                <>
                  <Metric>
                    <MetricLabel>Receitas</MetricLabel>
                    <MetricValue $positive>
                      {formatCurrency(currentMonthData.income)}
                    </MetricValue>
                  </Metric>
                  <Metric>
                    <MetricLabel>Despesas</MetricLabel>
                    <MetricValue $positive={false}>
                      {formatCurrency(currentMonthData.expense)}
                    </MetricValue>
                  </Metric>
                </>
              )}
            </div>
            <ChartWrapper>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={lineData}>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="rgba(255,255,255,0.04)"
                  />
                  <XAxis
                    dataKey="month"
                    stroke="var(--muted)"
                    tick={{ fontSize: 12 }}
                  />
                  <YAxis
                    stroke="var(--muted)"
                    tick={{ fontSize: 12 }}
                    tickFormatter={(v) => formatCurrency(Number(v))}
                  />
                  <Tooltip
                    content={<ChartTooltip formatter={formatCurrency} />}
                  />
                  <Legend
                    verticalAlign="top"
                    height={36}
                    iconType="circle"
                    iconSize={8}
                  />
                  <Line
                    type="monotone"
                    dataKey="Entradas"
                    stroke="#10b981"
                    strokeWidth={2}
                    dot={{ r: 3 }}
                    activeDot={{ r: 5 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="Saídas"
                    stroke="#ef4444"
                    strokeWidth={2}
                    dot={{ r: 3 }}
                    activeDot={{ r: 5 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="Saldo"
                    stroke="#7c3aed"
                    strokeWidth={2}
                    dot={{ r: 3 }}
                    activeDot={{ r: 5 }}
                    strokeDasharray="5 5"
                  />
                </LineChart>
              </ResponsiveContainer>
            </ChartWrapper>
          </Card>
        </FullWidth>
      )}
    </Grid>
  )
}

const Metric = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
`

const MetricLabel = styled.span`
  font-size: 12px;
  color: ${({ theme }) => theme.muted};
`

const MetricValue = styled.span<{ $positive: boolean }>`
  font-size: 18px;
  font-weight: 700;
  color: ${({ $positive, theme }) =>
    $positive ? theme.success : theme.danger};
`
