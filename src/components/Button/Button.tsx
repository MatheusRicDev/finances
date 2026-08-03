import styled, { css } from 'styled-components'
import type { ButtonHTMLAttributes } from 'react'

type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'ghost'
type ButtonSize = 'sm' | 'md' | 'lg'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  $variant?: ButtonVariant
  $size?: ButtonSize
}

const variants: Record<ButtonVariant, ReturnType<typeof css>> = {
  primary: css`
    background: ${({ theme }) => theme.gradient};
    color: #fff;
    border: none;
    box-shadow: 0 4px 14px rgba(37, 99, 235, 0.2);
  `,
  secondary: css`
    background: transparent;
    color: ${({ theme }) => theme.text};
    border: 1px solid ${({ theme }) => theme.border};
  `,
  danger: css`
    background: ${({ theme }) => theme.danger}20;
    color: ${({ theme }) => theme.danger};
    border: 1px solid ${({ theme }) => theme.danger}30;
  `,
  ghost: css`
    background: transparent;
    color: ${({ theme }) => theme.muted};
    border: none;
  `,
}

const sizes: Record<ButtonSize, ReturnType<typeof css>> = {
  sm: css`
    padding: 6px 12px;
    font-size: 13px;
  `,
  md: css`
    padding: 10px 18px;
    font-size: 14px;
  `,
  lg: css`
    padding: 12px 24px;
    font-size: 15px;
  `,
}

const Button = styled.button<ButtonProps>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border-radius: var(--radius-sm);
  font-weight: 600;
  transition: all 200ms ease;
  white-space: nowrap;

  ${({ $variant = 'primary' }) => variants[$variant] || variants.primary}
  ${({ $size = 'md' }) => sizes[$size] || sizes.md}

  &:hover {
    transform: translateY(-1px);
    opacity: 0.92;
  }

  &:active {
    transform: translateY(0);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    transform: none;
  }
`

export default Button
