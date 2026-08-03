import styled from 'styled-components'
import { useTheme } from '../../context/ThemeContext'
import { useFinance } from '../../context/FinanceContext'
import { FaMoon, FaSun, FaWallet } from 'react-icons/fa'
import { formatCurrency } from '../../utils/format'

const Wrapper = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 0;
  gap: 16px;
  flex-wrap: wrap;
`

const Left = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
`

const Greeting = styled.h1`
  font-size: 22px;
  font-weight: 700;
  letter-spacing: -0.3px;
`

const Subtitle = styled.span`
  font-size: 13px;
  color: ${({ theme }) => theme.muted};
`

const Right = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`

const BalanceBadge = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  border-radius: 20px;
  background: ${({ theme }) => theme.gradient};
  color: #fff;
  font-weight: 700;
  font-size: 14px;
  box-shadow: 0 4px 12px rgba(37, 99, 235, 0.2);
`

const ThemeToggle = styled.button`
  width: 40px;
  height: 40px;
  border-radius: 10px;
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.card};
  color: ${({ theme }) => theme.muted};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  transition: all 200ms ease;

  &:hover {
    color: ${({ theme }) => theme.text};
    border-color: ${({ theme }) => theme.text}40;
  }
`

export default function Header() {
  const { toggleTheme, themeName } = useTheme()
  const { balance } = useFinance()

  return (
    <Wrapper>
      <Left>
        <Greeting>Visão Geral</Greeting>
        <Subtitle>Acompanhe suas finanças de forma simples</Subtitle>
      </Left>
      <Right>
        <BalanceBadge>
          <FaWallet />
          {formatCurrency(balance)}
        </BalanceBadge>
        <ThemeToggle onClick={toggleTheme} title="Alternar tema">
          {themeName === 'light' ? <FaMoon /> : <FaSun />}
        </ThemeToggle>
      </Right>
    </Wrapper>
  )
}
