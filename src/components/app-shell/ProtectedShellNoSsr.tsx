'use client';

import dynamic from 'next/dynamic';
import { useEffect, type ReactNode } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';

import { ClientPageError, ClientPageFallback } from '@/components/common/ClientPageFallback';
import { useApiData } from '@/hooks/useApiData';
import type { SessionUser } from '@/types/domain';

const ProtectedShell = dynamic(
  () => import('@/components/app-shell/ProtectedShell').then((module) => module.ProtectedShell),
  {
    ssr: false,
    loading: () => (
      <ClientPageFallback
        title="대시보드 셸을 불러오는 중입니다."
        description="로그인 이후 화면은 CSR로 전환되어 브라우저에서 렌더링됩니다."
      />
    ),
  },
);

type SessionPayload = {
  user: SessionUser;
};

export function ProtectedShellNoSsr({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const query = searchParams.toString();
  const redirectTo = query ? `${pathname}?${query}` : pathname;
  const { data, loading, error } = useApiData<SessionPayload>('/api/auth/session');
  const isAuthError = error.includes('인증');

  useEffect(() => {
    if (!loading && (isAuthError || (!error && !data?.user))) {
      router.replace(`/login?redirect=${encodeURIComponent(redirectTo)}`);
    }
  }, [data?.user, error, isAuthError, loading, redirectTo, router]);

  if (loading && !data) {
    return (
      <ClientPageFallback
        title="사용자 세션을 확인하는 중입니다."
        description="보호된 메뉴와 대시보드 레이아웃을 브라우저에서 초기화하고 있습니다."
      />
    );
  }

  if (isAuthError) {
    return (
      <ClientPageFallback
        title="로그인 화면으로 이동하는 중입니다."
        description="세션이 없거나 만료되어 로그인 페이지로 리다이렉트합니다."
      />
    );
  }

  if (error) {
    return <ClientPageError title="세션을 확인하지 못했습니다." description={error} />;
  }

  if (!data) {
    return <ClientPageFallback title="대시보드 레이아웃을 준비하는 중입니다." description="사용자 정보를 아직 받지 못했습니다." />;
  }

  return <ProtectedShell user={data.user}>{children}</ProtectedShell>;
}
