'use client';

import type { ReactNode } from 'react';
import { ThemeProvider, createGlobalStyle } from 'styled-components';

import { DatePickerGlobalStyle } from '@/components/common/DateInput';
import { theme } from '@/lib/theme';

const GlobalStyle = createGlobalStyle`
  *, *::before, *::after {
    box-sizing: border-box;
  }

  html {
    font-size: 16px;
    scrollbar-gutter: stable;
  }

  body {
    font-size: 1rem;
    line-height: 1.6;
    word-break: keep-all;
  }

  ::-webkit-scrollbar {
    width: 8px;
    height: 6px;
  }

  ::-webkit-scrollbar-track {
    background: transparent;
  }

  ::-webkit-scrollbar-thumb {
    background: rgba(148, 163, 184, 0.2);
    border-radius: 999px;
    &:hover {
      background: rgba(148, 163, 184, 0.38);
    }
  }

  a {
    text-decoration: none;
    color: inherit;
  }

  button {
    cursor: pointer;
  }
`;

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider theme={theme}>
      <GlobalStyle />
      <DatePickerGlobalStyle />
      {children}
    </ThemeProvider>
  );
}
