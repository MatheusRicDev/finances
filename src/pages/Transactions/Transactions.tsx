import styled from 'styled-components'
import TransactionList from '../../components/Transaction/TransactionList'

const PageTitle = styled.h2`
  font-size: 20px;
  font-weight: 700;
  margin-bottom: 20px;
`

export default function Transactions() {
  return (
    <div>
      <PageTitle>Transações</PageTitle>
      <TransactionList />
    </div>
  )
}
