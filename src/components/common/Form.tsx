import styled from 'styled-components';

export const FormGrid = styled.div<{ $columns?: string; $columnNum?: number }>`
  display: grid;
  grid-template-columns: ${({ $columns, $columnNum }) =>
    $columns || ($columnNum ? `repeat(auto-fill, minmax(160px, 1fr))` : 'repeat(12, minmax(0, 1fr))')};
  gap: ${({ $columnNum }) => {
    if (!$columnNum || $columnNum >= 8) return '20px';
    if ($columnNum >= 5) return '22px';
    return '24px';
  }};

  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
  }
`;

export const Field = styled.label`
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 40px;
`;

export const FieldLabel = styled.span`
  font-size: 0.82rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.textMuted};
  letter-spacing: 0.01em;
`;

const inputBase = `
  width: 100%;
  min-height: 42px;
  padding: 0 12px;
  border-radius: 8px;
  border: 1px solid #374151;
  background: #111827;
  color: #f9fafb;
  font-size: 0.9rem;
  outline: none;
  box-sizing: border-box;
  transition: border-color 140ms ease, box-shadow 140ms ease;

  &::placeholder {
    color: #6b7280;
  }

  &:hover {
    border-color: #4b5563;
  }

  &:focus {
    border-color: #3b82f6;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.2);
  }

  &:focus:not(:focus-visible) {
    border-color: #374151;
    box-shadow: none;
  }

  &:disabled {
    background: #1f2937;
    color: #6b7280;
    cursor: not-allowed;
    border-color: #374151;
  }
`;

export const Input = styled.input`
  ${inputBase}

  /* Date / datetime-local */
  &[type='date'],
  &[type='datetime-local'],
  &[type='time'] {
    min-width: 132px;
    color-scheme: dark;
  }

  &[type='date']::-webkit-calendar-picker-indicator,
  &[type='datetime-local']::-webkit-calendar-picker-indicator,
  &[type='time']::-webkit-calendar-picker-indicator {
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%236b7280' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect width='18' height='18' x='3' y='4' rx='2' ry='2'/%3E%3Cline x1='16' x2='16' y1='2' y2='6'/%3E%3Cline x1='8' x2='8' y1='2' y2='6'/%3E%3Cline x1='3' x2='21' y1='10' y2='10'/%3E%3C/svg%3E");
    background-color: transparent;
    cursor: pointer;
    opacity: 0.7;
    transition: opacity 140ms;
    width: 18px;
    height: 18px;
    padding: 0;
    margin-left: 4px;
  }

  &[type='date']::-webkit-calendar-picker-indicator:hover,
  &[type='datetime-local']::-webkit-calendar-picker-indicator:hover,
  &[type='time']::-webkit-calendar-picker-indicator:hover {
    opacity: 1;
  }

  /* Number — hide default spin buttons */
  &[type='number'] {
    appearance: textfield;
  }

  &[type='number']::-webkit-inner-spin-button,
  &[type='number']::-webkit-outer-spin-button {
    display: none;
  }
`;

export const Select = styled.select`
  ${inputBase}
  appearance: none;
  padding-right: 38px;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%236b7280' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 11px center;
  cursor: pointer;

  option {
    background: #1f2937;
    color: #f9fafb;
  }
`;

export const Textarea = styled.textarea`
  ${inputBase}
  min-height: 110px;
  padding: 10px 12px;
  resize: vertical;
  line-height: 1.6;
`;
