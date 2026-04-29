import { Suspense, type ReactNode } from 'react';

import { ProtectedShellNoSsr } from '@/components/app-shell/ProtectedShellNoSsr';

export default function ProtectedLayout({ children }: { children: ReactNode }) {
  return (
    <Suspense>
      <ProtectedShellNoSsr>{children}</ProtectedShellNoSsr>
    </Suspense>
  );
}
