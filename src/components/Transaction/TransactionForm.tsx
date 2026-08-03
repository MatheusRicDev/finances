import { useState, useEffect } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import styled from 'styled-components'
import { Input, Select, Label } from '../Input/Input'
import Button from '../Button/Button'
import { useFinance } from '../../context/FinanceContext'
import { categoriesList } from '../../utils/categories'
import type { Transaction, TransactionInput, TransactionType } from '../../types'

interface TransactionFormProps {
  edit: Transaction | null
  onSubmit?: () => void
}

interface FormState {
  type: TransactionType
  description: string
  amount: string
  date: string
  category: string
}

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 16px;
`

const Row = styled.div`
  display: flex;
  gap: 12px;

  @media (max-width: 480px) {
    flex-direction: column;
    gap: 16px;
  }
`

const ToggleGroup = styled.div`
  display: flex;
  background: ${({ theme }) => theme.body};
  border-radius: var(--radius-sm);
  padding: 4px;
  border: 1px solid ${({ theme }) => theme.border};
`

const Toggle = styled.button<{ $active: boolean }>`
  flex: 1;
  padding: 10px 20px;
  border-radius: 6px;
  border: none;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 200ms ease;
  background: ${({ $active, theme }) =>
    $active ? theme.gradient : 'transparent'};
  color: ${({ $active }) => ($active ? '#fff' : 'inherit')};
`

const ButtonRow = styled.div`
  display: flex;
  gap: 12px;
  margin-top: 4px;

  @media (max-width: 480px) {
    flex-direction: column;
  }
`

const initialForm = (): FormState => ({
  type: 'expense',
  description: '',
  amount: '',
  date: new Date().toISOString().slice(0, 10),
  category: categoriesList[0],
})

export default function TransactionForm({
  edit,
  onSubmit,
}: TransactionFormProps) {
  const { addTransaction, updateTransaction } = useFinance()
  const [form, setForm] = useState<FormState>(initialForm)
  const [errors, setErrors] = useState<Record<string, string>>({})

  useEffect(() => {
    if (edit) {
      setForm({
        type: edit.type,
        description: edit.description,
        amount: String(edit.amount),
        date: edit.date,
        category: edit.category,
      })
    }
  }, [edit])

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {}
    if (!form.description.trim()) {
      newErrors.description = 'Descrição é obrigatória'
    }
    if (!form.amount || Number(form.amount) <= 0) {
      newErrors.amount = 'Valor deve ser maior que zero'
    }
    if (!form.date) {
      newErrors.date = 'Data é obrigatória'
    }
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!validate()) return

    const data: TransactionInput = {
      type: form.type,
      description: form.description.trim(),
      amount: Number(form.amount),
      date: form.date,
      category: form.category,
    }

    if (edit) {
      updateTransaction(edit.id, data)
    } else {
      addTransaction(data)
    }

    setForm(initialForm())
    setErrors({})
    onSubmit?.()
  }

  return (
    <Form onSubmit={handleSubmit}>
      <div>
        <Label>Tipo</Label>
        <ToggleGroup>
          <Toggle
            type="button"
            $active={form.type === 'income'}
            onClick={() => setForm((f) => ({ ...f, type: 'income' }))}
          >
            Entrada
          </Toggle>
          <Toggle
            type="button"
            $active={form.type === 'expense'}
            onClick={() => setForm((f) => ({ ...f, type: 'expense' }))}
          >
            Saída
          </Toggle>
        </ToggleGroup>
      </div>

      <div>
        <Label>Descrição</Label>
        <Input
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Ex: Salário, Mercado, Aluguel..."
        />
        {errors.description && <ErrorText>{errors.description}</ErrorText>}
      </div>

      <Row>
        <div style={{ flex: 1 }}>
          <Label>Valor (R$)</Label>
          <Input
            name="amount"
            value={form.amount}
            onChange={handleChange}
            type="number"
            step="0.01"
            min="0"
            placeholder="0,00"
          />
          {errors.amount && <ErrorText>{errors.amount}</ErrorText>}
        </div>
        <div style={{ flex: 1 }}>
          <Label>Categoria</Label>
          <Select name="category" value={form.category} onChange={handleChange}>
            {categoriesList.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </Select>
        </div>
      </Row>

      <div>
        <Label>Data</Label>
        <Input
          name="date"
          value={form.date}
          onChange={handleChange}
          type="date"
        />
        {errors.date && <ErrorText>{errors.date}</ErrorText>}
      </div>

      <ButtonRow>
        <Button type="submit" $variant="primary" $size="lg" style={{ flex: 1 }}>
          {edit ? 'Atualizar' : 'Adicionar'} Lançamento
        </Button>
        <Button
          type="button"
          $variant="secondary"
          onClick={() => {
            setForm(initialForm())
            setErrors({})
          }}
        >
          Limpar
        </Button>
      </ButtonRow>
    </Form>
  )
}

const ErrorText = styled.span`
  font-size: 12px;
  color: ${({ theme }) => theme.danger};
  margin-top: 4px;
`
