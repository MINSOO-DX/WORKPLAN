import type { Metadata } from 'next';
import type { ReactNode } from 'react';

import { Providers } from '@/components/providers';

export const metadata: Metadata = {
  title: 'DX Monitoring Suite',
  description: 'DX Dashboard + Workplan 통합 운영 콘솔',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <body
        style={{
          margin: 0,
          minHeight: '100%',
          background: '#07111f',
          color: '#f8fafc',
          fontFamily: "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Noto Sans KR', 'Apple SD Gothic Neo', sans-serif",
        }}
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
