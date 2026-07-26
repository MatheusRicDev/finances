import styled from 'styled-components'

const Card = styled.div`
  background: ${({ theme }) => theme.card};
  border-radius: var(--radius);
  padding: 20px;
  border: 1px solid ${({ theme }) => theme.border};
  transition: transform 200ms ease, box-shadow 200ms ease;

  &:hover {
    box-shadow: var(--shadow-lg);
  }
`

export default Card
