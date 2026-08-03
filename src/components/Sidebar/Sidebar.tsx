import { useLocation, useNavigate } from 'react-router-dom'
import styled from 'styled-components'
import type { IconType } from 'react-icons'
import { FaTachometerAlt, FaExchangeAlt, FaCog, FaWallet } from 'react-icons/fa'

interface Route {
  path: string
  label: string
  icon: IconType
}

const Aside = styled.aside`
  width: 240px;
  min-height: 100vh;
  background: ${({ theme }) => theme.sidebar};
  border-right: 1px solid ${({ theme }) => theme.border};
  display: flex;
  flex-direction: column;
  padding: 0;
  flex-shrink: 0;
  position: sticky;
  top: 0;
  height: 100vh;

  @media (max-width: 768px) {
    position: fixed;
    bottom: 0;
    top: auto;
    width: 100%;
    min-height: auto;
    height: 64px;
    flex-direction: row;
    border-right: none;
    border-top: 1px solid ${({ theme }) => theme.border};
    z-index: 100;
    padding: 0;
  }
`

const Logo = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 24px 20px;
  font-size: 18px;
  font-weight: 800;
  letter-spacing: -0.5px;

  @media (max-width: 768px) {
    display: none;
  }
`

const LogoIcon = styled.div`
  width: 36px;
  height: 36px;
  border-radius: 10px;
  background: ${({ theme }) => theme.gradient};
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-size: 18px;
`

const Nav = styled.nav`
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 8px 12px;
  flex: 1;

  @media (max-width: 768px) {
    flex-direction: row;
    padding: 0 8px;
    flex: 1;
    align-items: center;
    justify-content: space-around;
  }
`

const NavItem = styled.button<{ $active: boolean }>`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  border-radius: var(--radius-sm);
  border: none;
  background: ${({ $active, theme }) =>
    $active ? theme.gradient : 'transparent'};
  color: ${({ $active }) => ($active ? '#fff' : 'inherit')};
  font-size: 14px;
  font-weight: ${({ $active }) => ($active ? 600 : 500)};
  transition: all 200ms ease;
  width: 100%;
  text-align: left;

  &:hover {
    background: ${({ $active, theme }) =>
      $active ? theme.gradient : theme.hover};
  }

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 2px;
    padding: 8px 12px;
    font-size: 10px;
    width: auto;
    border-radius: 0;
    background: none;
    color: ${({ $active, theme }) =>
      $active ? theme.primary : theme.muted};

    &:hover {
      background: none;
    }
  }
`

const Footer = styled.div`
  padding: 16px 20px;
  font-size: 12px;
  color: ${({ theme }) => theme.muted};
  border-top: 1px solid ${({ theme }) => theme.border};

  @media (max-width: 768px) {
    display: none;
  }
`

const routes: Route[] = [
  { path: '/', label: 'Dashboard', icon: FaTachometerAlt },
  { path: '/transactions', label: 'Transações', icon: FaExchangeAlt },
  { path: '/settings', label: 'Configurações', icon: FaCog },
]

export default function Sidebar() {
  const location = useLocation()
  const navigate = useNavigate()

  return (
    <Aside>
      <Logo>
        <LogoIcon>
          <FaWallet />
        </LogoIcon>
        FinanControl
      </Logo>
      <Nav>
        {routes.map((route) => {
          const Icon = route.icon
          const isActive = location.pathname === route.path
          return (
            <NavItem
              key={route.path}
              $active={isActive}
              onClick={() => navigate(route.path)}
            >
              <Icon />
              <span>{route.label}</span>
            </NavItem>
          )
        })}
      </Nav>
      <Footer>v1.0 &mdash; FinanControl</Footer>
    </Aside>
  )
}
