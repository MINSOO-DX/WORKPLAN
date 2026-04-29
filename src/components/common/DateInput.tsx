'use client';

import ReactDatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { forwardRef } from 'react';
import { Calendar } from 'lucide-react';
import styled, { createGlobalStyle } from 'styled-components';
import { format, parse, isValid } from 'date-fns';
import { ko } from 'date-fns/locale';

export const DatePickerGlobalStyle = createGlobalStyle`
  /* Popper wrapper */
  .flowbite-dp-popper {
    z-index: 9999 !important;
  }

  /* Calendar root — calendarClassName="flowbite-dp" 는 .react-datepicker 자체에 붙음 */
  .flowbite-dp {
    font-family: inherit !important;
    background: #111827 !important;
    border: 1px solid #374151 !important;
    border-radius: 10px !important;
    box-shadow: 0 8px 32px rgba(0,0,0,0.55) !important;
    overflow: hidden !important;
    padding: 0 !important;
  }

  .flowbite-dp .react-datepicker__triangle {
    display: none !important;
  }

  /* Header */
  .flowbite-dp .react-datepicker__header {
    background: #1f2937 !important;
    border-bottom: 1px solid #374151 !important;
    border-radius: 0 !important;
    padding: 14px 12px 10px !important;
  }

  .flowbite-dp .react-datepicker__current-month {
    color: #f9fafb !important;
    font-size: 0.88rem !important;
    font-weight: 700 !important;
    margin-bottom: 10px !important;
  }

  .flowbite-dp .react-datepicker__day-names {
    margin: 0 !important;
    display: flex !important;
    justify-content: space-around !important;
  }

  .flowbite-dp .react-datepicker__day-name {
    color: #9ca3af !important;
    font-size: 0.75rem !important;
    font-weight: 600 !important;
    width: 32px !important;
    line-height: 28px !important;
    text-align: center !important;
    margin: 0 !important;
  }

  /* Navigation buttons */
  .flowbite-dp .react-datepicker__navigation {
    top: 14px !important;
    width: 26px !important;
    height: 26px !important;
    border-radius: 6px !important;
    border: 1px solid #374151 !important;
    background: #111827 !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    transition: background 140ms !important;
    overflow: visible !important;
    line-height: normal !important;
  }

  .flowbite-dp .react-datepicker__navigation:hover {
    background: #374151 !important;
  }

  .flowbite-dp .react-datepicker__navigation--previous {
    left: 12px !important;
  }

  .flowbite-dp .react-datepicker__navigation--next {
    right: 12px !important;
  }

  .flowbite-dp .react-datepicker__navigation-icon {
    position: relative !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    width: 100% !important;
    height: 100% !important;
    top: 0 !important;
  }

  .flowbite-dp .react-datepicker__navigation-icon::before {
    position: relative !important;
    top: 0 !important;
    left: 0 !important;
    border-color: #9ca3af !important;
    border-width: 2px 2px 0 0 !important;
    width: 7px !important;
    height: 7px !important;
  }

  /* Month / Days */
  .flowbite-dp .react-datepicker__month {
    margin: 10px !important;
  }

  .flowbite-dp .react-datepicker__week {
    display: flex !important;
    justify-content: space-around !important;
  }

  .flowbite-dp .react-datepicker__day {
    color: #f3f4f6 !important;
    width: 32px !important;
    height: 32px !important;
    line-height: 32px !important;
    border-radius: 8px !important;
    font-size: 0.84rem !important;
    text-align: center !important;
    margin: 2px !important;
    transition: background 120ms, color 120ms !important;
  }

  .flowbite-dp .react-datepicker__day:hover {
    background: #374151 !important;
    color: #ffffff !important;
    border-radius: 8px !important;
  }

  .flowbite-dp .react-datepicker__day--selected,
  .flowbite-dp .react-datepicker__day--keyboard-selected {
    background: #3b82f6 !important;
    color: #ffffff !important;
    font-weight: 700 !important;
  }

  .flowbite-dp .react-datepicker__day--selected:hover,
  .flowbite-dp .react-datepicker__day--keyboard-selected:hover {
    background: #2563eb !important;
  }

  .flowbite-dp .react-datepicker__day--today {
    color: #60a5fa !important;
    font-weight: 700 !important;
    background: transparent !important;
  }

  .flowbite-dp .react-datepicker__day--today.react-datepicker__day--selected {
    color: #ffffff !important;
    background: #3b82f6 !important;
  }

  .flowbite-dp .react-datepicker__day--outside-month {
    color: #4b5563 !important;
  }

  .flowbite-dp .react-datepicker__day--disabled {
    color: #374151 !important;
    cursor: not-allowed !important;
  }

  .flowbite-dp .react-datepicker__day--disabled:hover {
    background: transparent !important;
  }
`;

const Wrapper = styled.div`
  position: relative;
  width: 100%;
`;

const StyledInput = styled.button`
  width: 100%;
  min-height: 42px;
  padding: 0 38px 0 12px;
  border-radius: 8px;
  border: 1px solid #374151;
  background: #111827;
  color: #f9fafb;
  font-size: 0.9rem;
  text-align: left;
  cursor: pointer;
  outline: none;
  box-sizing: border-box;
  transition: border-color 140ms ease, box-shadow 140ms ease;
  display: flex;
  align-items: center;

  &[data-empty='true'] {
    color: #6b7280;
  }

  &:hover {
    border-color: #4b5563;
  }

  &:focus-visible {
    border-color: #3b82f6;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.2);
  }
`;

const IconWrap = styled.span`
  position: absolute;
  right: 11px;
  top: 50%;
  transform: translateY(-50%);
  color: #6b7280;
  pointer-events: none;
  display: flex;
  align-items: center;
`;

const CustomInput = forwardRef<HTMLButtonElement, { value?: string; onClick?: () => void; placeholder?: string }>(
  ({ value, onClick, placeholder = 'yyyy-mm-dd' }, ref) => (
    <Wrapper>
      <StyledInput type="button" ref={ref} onClick={onClick} data-empty={!value ? 'true' : undefined}>
        {value || placeholder}
      </StyledInput>
      <IconWrap>
        <Calendar size={15} />
      </IconWrap>
    </Wrapper>
  ),
);
CustomInput.displayName = 'DateCustomInput';

interface DateInputProps {
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  minDate?: Date;
  maxDate?: Date;
}

export function DateInput({ value, onChange, placeholder, minDate, maxDate }: DateInputProps) {
  const DATE_FMT = 'yyyy-MM-dd';

  const selected = (() => {
    if (!value) return null;
    const d = parse(value, DATE_FMT, new Date());
    return isValid(d) ? d : null;
  })();

  const handleChange = (date: Date | null) => {
    onChange?.(date ? format(date, DATE_FMT) : '');
  };

  return (
    <ReactDatePicker
      selected={selected}
      onChange={handleChange}
      dateFormat="yyyy-MM-dd"
      locale={ko}
      minDate={minDate}
      maxDate={maxDate}
      placeholderText={placeholder}
      customInput={<CustomInput placeholder={placeholder} />}
      calendarClassName="flowbite-dp"
      popperClassName="flowbite-dp-popper"
      popperPlacement="bottom-start"
      portalId="datepicker-portal"
      popperProps={{ strategy: 'fixed' }}
    />
  );
}
