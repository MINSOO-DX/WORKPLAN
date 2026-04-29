import type { ReactNode } from 'react';
import styled, { css } from 'styled-components';

type Tone = 'default' | 'primary' | 'success' | 'warning' | 'danger';

const StyledBadge = styled.span<{ $tone: Tone }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 28px;
  padding: 0 10px;
  border-radius: ${({ theme }) => theme.radius.full};
  font-size: 0.8rem;
  font-weight: 700;
  border: 1px solid transparent;
  width:fit-content;
  

  ${({ theme, $tone }) => {
    switch ($tone) {
      case 'primary':
        return css`
          background: ${theme.colors.primarySoft};
          color: ${theme.colors.info};
          border-color: rgba(56, 189, 248, 0.25);
        `;
      case 'success':
        return css`
          background: ${theme.colors.successSoft};
          color: ${theme.colors.success};
          border-color: rgba(34, 197, 94, 0.25);
        `;
      case 'warning':
        return css`
          background: ${theme.colors.warningSoft};
          color: ${theme.colors.warning};
          border-color: rgba(245, 158, 11, 0.25);
        `;
      case 'danger':
        return css`
          background: ${theme.colors.dangerSoft};
          color: ${theme.colors.danger};
          border-color: rgba(239, 68, 68, 0.25);
        `;
      default:
        return css`
          background: rgba(148, 163, 184, 0.12);
          color: ${theme.colors.textSoft};
          border-color: ${theme.colors.border};
        `;
    }
  }}
`;

export function Badge({ tone = 'default', children }: { tone?: Tone; children: ReactNode }) {
  return <StyledBadge $tone={tone}>{children}</StyledBadge>;
}
