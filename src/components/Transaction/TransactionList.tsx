import { useState, useMemo } from 'react'
import type { ChangeEvent } from 'react'
import styled from 'styled-components'
import { useFinance } from '../../context/FinanceContext'
import { getCategory } from '../../utils/categories'
import { formatCurrency, formatDate } from '../../utils/format'
import Button from '../Button/Button'
import Modal from '../Modal/Modal'
import TransactionForm from './TransactionForm'
import type { Transaction, TransactionType } from '../../types'
import {
  FaPlus,
  FaEdit,
  FaTrash,
  FaSearch,
  FaFilter,
} from 'react-icons/fa'

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`

const Toolbar = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
`

const SearchInput = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex: 1;
  min-width: 200px;
  padding: 0 14px;
  height: 42px;
  border-radius: var(--radius-sm);
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.inputBg};
  color: ${({ theme }) => theme.muted};
  transition: border-color 200ms ease;

  &:focus-within {
    border-color: ${({ theme }) => theme.primary};
  }

  input {
    flex: 1;
    border: none;
    background: transparent;
    color: ${({ theme }) => theme.text};
    font-size: 14px;
    outline: none;

    &::placeholder {
      color: ${({ theme }) => theme.muted};
      opacity: 0.6;
    }
  }
`

const FilterSelect = styled.select`
  padding: 0 32px 0 12px;
  height: 42px;
  border-radius: var(--radius-sm);
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.inputBg};
  color: ${({ theme }) => theme.text};
  font-size: 14px;
  cursor: pointer;
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%2394a3b8' d='M6 8L1 3h10z'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 10px center;
`

const StatsBar = styled.div`
  display: flex;
  gap: 24px;
  flex-wrap: wrap;
  padding: 12px 0;
`

const Stat = styled.div`
  font-size: 13px;
  color: ${({ theme }) => theme.muted};

  strong {
    color: ${({ theme }) => theme.text};
    font-weight: 600;
  }
`

const List = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`

const Item = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 16px;
  border-radius: var(--radius-sm);
  background: ${({ theme }) => theme.card};
  border: 1px solid ${({ theme }) => theme.border};
  transition: all 200ms ease;
  gap: 12px;

  &:hover {
    border-color: ${({ theme }) => theme.primary}40;
  }
`

const ItemLeft = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;
  flex: 1;
  min-width: 0;
`

const IconBox = styled.div<{ $color: string }>`
  width: 42px;
  height: 42px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${({ $color }) => `${$color}20`};
  color: ${({ $color }) => $color};
  font-size: 16px;
  flex-shrink: 0;
`

const ItemInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
`

const Description = styled.span`
  font-weight: 600;
  font-size: 14px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`

const ItemMeta = styled.span`
  font-size: 12px;
  color: ${({ theme }) => theme.muted};
`

const ItemRight = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
`

const Amount = styled.span<{ $type: TransactionType }>`
  font-weight: 700;
  font-size: 15px;
  color: ${({ $type, theme }) =>
    $type === 'income' ? theme.success : theme.danger};
  white-space: nowrap;
`

const ActionBtn = styled.button<{ $danger?: boolean }>`
  width: 34px;
  height: 34px;
  border-radius: 8px;
  border: none;
  background: transparent;
  color: ${({ theme }) => theme.muted};
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 200ms ease;

  &:hover {
    background: ${({ theme }) => theme.hover};
    color: ${({ $danger, theme }) => ($danger ? theme.danger : theme.text)};
  }
`

const Empty = styled.div`
  text-align: center;
  padding: 48px 24px;
  color: ${({ theme }) => theme.muted};
  font-size: 14px;

  strong {
    color: ${({ theme }) => theme.text};
  }
`

const PaginationRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 12px;
  font-size: 13px;
  color: ${({ theme }) => theme.muted};
`

const PageBtn = styled.button`
  padding: 6px 12px;
  border-radius: 6px;
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.card};
  color: ${({ theme }) => theme.text};
  font-size: 13px;
  cursor: pointer;
  transition: all 200ms ease;

  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }

  &:hover:not(:disabled) {
    border-color: ${({ theme }) => theme.primary};
    color: ${({ theme }) => theme.primary};
  }
`

const ITEMS_PER_PAGE = 10

export default function TransactionList() {
  const { transactions, deleteTransaction, categories } = useFinance()
  const [search, setSearch] = useState('')
  const [typeFilter, setTypeFilter] = useState<'all' | TransactionType>('all')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState<Transaction | null>(null)
  const [page, setPage] = useState(1)

  const filtered = useMemo(() => {
    let result = [...transactions]

    if (search.trim()) {
      const q = search.toLowerCase()
      result = result.filter(
        (t) =>
          t.description.toLowerCase().includes(q) ||
          t.category.toLowerCase().includes(q)
      )
    }

    if (typeFilter !== 'all') {
      result = result.filter((t) => t.type === typeFilter)
    }

    if (categoryFilter !== 'all') {
      result = result.filter((t) => t.category === categoryFilter)
    }

    return result.sort(
      (a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id)
    )
  }, [transactions, search, typeFilter, categoryFilter])

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE)
  const paginated = filtered.slice(
    (page - 1) * ITEMS_PER_PAGE,
    page * ITEMS_PER_PAGE
  )

  const filteredTotals = useMemo(() => {
    return filtered.reduce(
      (acc, t) => {
        if (t.type === 'income') acc.income += Number(t.amount)
        else acc.expense += Number(t.amount)
        return acc
      },
      { income: 0, expense: 0 }
    )
  }, [filtered])

  const openNew = () => {
    setEditing(null)
    setModalOpen(true)
  }

  const openEdit = (tx: Transaction) => {
    setEditing(tx)
    setModalOpen(true)
  }

  const handleDelete = (id: string) => {
    if (window.confirm('Tem certeza que deseja excluir esta transação?')) {
      deleteTransaction(id)
    }
  }

  const handleFormSubmit = () => {
    setModalOpen(false)
    setEditing(null)
  }

  return (
    <Wrapper>
      <Toolbar>
        <SearchInput>
          <FaSearch />
          <input
            placeholder="Pesquisar transações..."
            value={search}
            onChange={(e: ChangeEvent<HTMLInputElement>) => {
              setSearch(e.target.value)
              setPage(1)
            }}
          />
        </SearchInput>
        <FilterSelect
          value={typeFilter}
          onChange={(e: ChangeEvent<HTMLSelectElement>) => {
            setTypeFilter(e.target.value as 'all' | TransactionType)
            setPage(1)
          }}
        >
          <option value="all">Todos os tipos</option>
          <option value="income">Entradas</option>
          <option value="expense">Saídas</option>
        </FilterSelect>
        <FilterSelect
          value={categoryFilter}
          onChange={(e: ChangeEvent<HTMLSelectElement>) => {
            setCategoryFilter(e.target.value)
            setPage(1)
          }}
        >
          <option value="all">Todas categorias</option>
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </FilterSelect>
        <Button $variant="primary" onClick={openNew}>
          <FaPlus /> Nova
        </Button>
      </Toolbar>

      <StatsBar>
        <Stat>
          <strong>{filtered.length}</strong> transações encontradas
        </Stat>
        <Stat>
          Entradas: <strong>{formatCurrency(filteredTotals.income)}</strong>
        </Stat>
        <Stat>
          Saídas: <strong>{formatCurrency(filteredTotals.expense)}</strong>
        </Stat>
      </StatsBar>

      {paginated.length > 0 ? (
        <List>
          {paginated.map((tx) => {
            const cat = getCategory(tx.category)
            const Icon = cat.icon
            return (
              <Item key={tx.id}>
                <ItemLeft>
                  <IconBox $color={cat.color}>
                    <Icon />
                  </IconBox>
                  <ItemInfo>
                    <Description>{tx.description}</Description>
                    <ItemMeta>
                      {tx.category} &bull; {formatDate(tx.date)}
                    </ItemMeta>
                  </ItemInfo>
                </ItemLeft>
                <ItemRight>
                  <Amount $type={tx.type}>
                    {tx.type === 'income' ? '+ ' : '- '}
                    {formatCurrency(tx.amount)}
                  </Amount>
                  <ActionBtn onClick={() => openEdit(tx)}>
                    <FaEdit />
                  </ActionBtn>
                  <ActionBtn $danger onClick={() => handleDelete(tx.id)}>
                    <FaTrash />
                  </ActionBtn>
                </ItemRight>
              </Item>
            )
          })}
        </List>
      ) : (
        <Empty>
          <div style={{ fontSize: 40, marginBottom: 12, opacity: 0.5 }}>
            <FaFilter />
          </div>
          {transactions.length === 0 ? (
            <>
              <strong>Nenhuma transação cadastrada</strong>
              <br />
              Clique em "Nova" para adicionar seu primeiro lançamento
            </>
          ) : (
            <>
              <strong>Nenhum resultado encontrado</strong>
              <br />
              Tente ajustar os filtros ou buscar por outro termo
            </>
          )}
        </Empty>
      )}

      {totalPages > 1 && (
        <PaginationRow>
          <span>
            Página {page} de {totalPages}
          </span>
          <div style={{ display: 'flex', gap: 8 }}>
            <PageBtn
              disabled={page <= 1}
              onClick={() => setPage((p) => p - 1)}
            >
              Anterior
            </PageBtn>
            <PageBtn
              disabled={page >= totalPages}
              onClick={() => setPage((p) => p + 1)}
            >
              Próxima
            </PageBtn>
          </div>
        </PaginationRow>
      )}

      {modalOpen && (
        <Modal
          title={editing ? 'Editar Transação' : 'Nova Transação'}
          onClose={() => {
            setModalOpen(false)
            setEditing(null)
          }}
        >
          <TransactionForm edit={editing} onSubmit={handleFormSubmit} />
        </Modal>
      )}
    </Wrapper>
  )
}
