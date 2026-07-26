import styled from 'styled-components'
import Card from '../../components/Card/Card'
import StatCard from '../../components/Card/StatCard'
import Charts from '../../components/Charts/Charts'
import { useFinance } from '../../context/FinanceContext'
import { formatCurrency } from '../../utils/format'
import {
  FaWallet,
  FaArrowUp,
  FaArrowDown,
  FaMoneyBillWave,
  FaPiggyBank,
} from 'react-icons/fa'

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 16px;
  margin-bottom: 24px;
`

const SummaryRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  margin-bottom: 24px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`

const SummaryCard = styled(Card)`
  display: flex;
  flex-direction: column;
  gap: 12px;
`

const SummaryHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`

const SummaryTitle = styled.h4`
  font-size: 14px;
  font-weight: 600;
  color: ${({ theme }) => theme.muted};
`

const SummaryList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`

const SummaryItem = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 14px;
`

const SummaryLabel = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  color: ${({ theme }) => theme.muted};
`

const SummaryValue = styled.span`
  font-weight: 600;
  color: ${({ theme }) => theme.text};
`

const EmptyState = styled.div`
  text-align: center;
  padding: 32px;
  color: ${({ theme }) => theme.muted};
  font-size: 14px;
`

export default function Dashboard() {
  const { totals, balance, transactions, categoryTotals, monthlyData } =
    useFinance()

  const currentMonth = new Date().toISOString().slice(0, 7)
  const monthTransactions = transactions.filter(
    (t) => t.date.slice(0, 7) === currentMonth
  )
  const monthIncome = monthTransactions
    .filter((t) => t.type === 'income')
    .reduce((s, t) => s + Number(t.amount), 0)
  const monthExpense = monthTransactions
    .filter((t) => t.type === 'expense')
    .reduce((s, t) => s + Number(t.amount), 0)

  const topCategories = Object.entries(categoryTotals)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)

  const lastTransactions = [...transactions]
    .sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id))
    .slice(0, 5)

  return (
    <div>
      <Grid>
        <StatCard
          icon={<FaWallet />}
          label="Saldo Total"
          value={formatCurrency(balance)}
          bg="linear-gradient(135deg, #7c3aed, #06b6d4)"
        />
        <StatCard
          icon={<FaArrowUp />}
          label="Total Entradas"
          value={formatCurrency(totals.income)}
          bg="linear-gradient(135deg, #06b6d4, #34d399)"
        />
        <StatCard
          icon={<FaArrowDown />}
          label="Total Saídas"
          value={formatCurrency(totals.expense)}
          bg="linear-gradient(135deg, #fb7185, #f97316)"
        />
        <StatCard
          icon={<FaPiggyBank />}
          label={`Saldo do Mês`}
          value={formatCurrency(monthIncome - monthExpense)}
          bg="linear-gradient(135deg, #f59e0b, #f97316)"
        />
      </Grid>

      <SummaryRow>
        <SummaryCard>
          <SummaryHeader>
            <SummaryTitle>Resumo do Mês</SummaryTitle>
            <FaMoneyBillWave
              style={{ fontSize: 20, opacity: 0.4 }}
            />
          </SummaryHeader>
          <SummaryList>
            <SummaryItem>
              <SummaryLabel>Receitas</SummaryLabel>
              <SummaryValue>
                {formatCurrency(monthIncome)}
              </SummaryValue>
            </SummaryItem>
            <SummaryItem>
              <SummaryLabel>Despesas</SummaryLabel>
              <SummaryValue>
                {formatCurrency(monthExpense)}
              </SummaryValue>
            </SummaryItem>
            <SummaryItem>
              <SummaryLabel>Saldo</SummaryLabel>
              <SummaryValue>
                {formatCurrency(monthIncome - monthExpense)}
              </SummaryValue>
            </SummaryItem>
          </SummaryList>
        </SummaryCard>

        <SummaryCard>
          <SummaryHeader>
            <SummaryTitle>Top Categorias (Gastos)</SummaryTitle>
          </SummaryHeader>
          {topCategories.length > 0 ? (
            <SummaryList>
              {topCategories.map(([cat, value]) => (
                <SummaryItem key={cat}>
                  <SummaryLabel>
                    <span
                      style={{
                        width: 8,
                        height: 8,
                        borderRadius: '50%',
                        background: '#fb7185',
                        display: 'inline-block',
                      }}
                    />
                    {cat}
                  </SummaryLabel>
                  <SummaryValue>
                    {formatCurrency(value)}
                  </SummaryValue>
                </SummaryItem>
              ))}
            </SummaryList>
          ) : (
            <EmptyState>Nenhum gasto registrado</EmptyState>
          )}
        </SummaryCard>
      </SummaryRow>

      {transactions.length > 0 && <Charts />}

      {transactions.length === 0 && (
        <Card>
          <EmptyState>
            <div style={{ fontSize: 48, marginBottom: 12, opacity: 0.3 }}>
              <FaWallet />
            </div>
            <strong>Bem-vindo ao FinanControl!</strong>
            <br />
            Adicione sua primeira transação na aba "Transações" para começar a
            acompanhar suas finanças.
          </EmptyState>
        </Card>
      )}
    </div>
  )
}
