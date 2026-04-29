'use client';

import type { ButtonHTMLAttributes, ReactNode } from 'react';
import styled, { css } from 'styled-components';

type Variant = 'primary' | 'secondary' | 'ghost' | 'success' | 'danger';
type Size = 'sm' | 'md';

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  iconLeft?: ReactNode;
}

const StyledButton = styled.button<{ $variant: Variant; $size: Size }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border: 1px solid transparent;
  border-radius: ${({ theme }) => theme.radius.sm};
  font-weight: 700;
  transition: 160ms ease;

  ${({ $size }) =>
    $size === 'sm'
      ? css`
          min-height: 38px;
          padding: 0 12px;
          font-size: 0.88rem;
        `
      : css`
          min-height: 46px;
          padding: 0 16px;
          font-size: 0.96rem;
        `}

  ${({ theme, $variant }) => {
    switch ($variant) {
      case 'secondary':
        return css`
          background: ${theme.colors.surfaceAlt};
          color: ${theme.colors.text};
          border-color: ${theme.colors.border};
        `;
      case 'ghost':
        return css`
          background: transparent;
          color: ${theme.colors.textSoft};
          border-color: ${theme.colors.border};
        `;
      case 'success':
        return css`
          background: ${theme.colors.success};
          color: white;
        `;
      case 'danger':
        return css`
          background: ${theme.colors.danger};
          color: white;
        `;
      case 'primary':
      default:
        return css`
          background: ${theme.gradients.brand};
          color: white;
          box-shadow: ${theme.shadows.soft};
        `;
    }
  }}

  &:hover:not(:disabled) {
    transform: translateY(-1px);
    filter: brightness(1.04);
  }

  &:focus-visible {
    outline: none;
    box-shadow: ${({ theme }) => theme.shadows.focus};
  }

  &:disabled {
    opacity: 0.55;
    cursor: not-allowed;
    transform: none;
  }
`;

export function Button({ variant = 'primary', size = 'md', iconLeft, children, ...props }: Props) {
  return (
    <StyledButton $variant={variant} $size={size} {...props}>
      {iconLeft}
      {children}
    </StyledButton>
  );
}
