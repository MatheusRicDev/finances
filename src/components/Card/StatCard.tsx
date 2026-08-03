import styled from 'styled-components'
import type { ReactNode } from 'react'
import Card from './Card'

interface StatCardProps {
  icon: ReactNode
  label: string
  value: string
  bg?: string
}

const Row = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
`

const IconWrap = styled.div<{ $bg?: string }>`
  width: 52px;
  height: 52px;
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${({ $bg }) => $bg || 'rgba(0,0,0,0.06)'};
  color: #fff;
  font-size: 20px;
  flex-shrink: 0;
`

const Info = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
`

const Value = styled.div`
  font-size: 22px;
  font-weight: 700;
  line-height: 1.2;
`

const Label = styled.div`
  font-size: 12px;
  font-weight: 500;
  color: ${({ theme }) => theme.muted};
  text-transform: uppercase;
  letter-spacing: 0.5px;
`

export default function StatCard({ icon, label, value, bg }: StatCardProps) {
  return (
    <Card>
      <Row>
        <IconWrap $bg={bg}>{icon}</IconWrap>
        <Info>
          <Label>{label}</Label>
          <Value>{value}</Value>
        </Info>
      </Row>
    </Card>
  )
}
