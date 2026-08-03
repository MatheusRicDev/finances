import styled from 'styled-components'

export const Input = styled.input`
  padding: 10px 14px;
  border-radius: var(--radius-sm);
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.inputBg};
  color: ${({ theme }) => theme.text};
  width: 100%;
  font-size: 14px;
  transition: border-color 200ms ease;

  &:focus {
    border-color: ${({ theme }) => theme.primary};
  }

  &::placeholder {
    color: ${({ theme }) => theme.muted};
    opacity: 0.6;
  }
`

export const Select = styled.select`
  padding: 10px 14px;
  border-radius: var(--radius-sm);
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.inputBg};
  color: ${({ theme }) => theme.text};
  width: 100%;
  font-size: 14px;
  cursor: pointer;
  transition: border-color 200ms ease;
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%2394a3b8' d='M6 8L1 3h10z'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 12px center;
  padding-right: 32px;

  &:focus {
    border-color: ${({ theme }) => theme.primary};
  }
`

export const Label = styled.label`
  display: block;
  font-size: 13px;
  font-weight: 600;
  color: ${({ theme }) => theme.muted};
  margin-bottom: 6px;
`

export const Field = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`
