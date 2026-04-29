'use client';

import dynamic from 'next/dynamic';

import { ClientPageFallback } from '@/components/common/ClientPageFallback';

const PageComponent = dynamic(
  () => import('@/components/pages/DashboardPageClient').then((module) => module.DashboardPageClient),
  {
    ssr: false,
    loading: () => (
      <ClientPageFallback
        title="대시보드 화면을 초기화하는 중입니다."
        description="로그인 이후 대시보드는 CSR로 렌더링됩니다."
      />
    ),
  },
);

export default function Page() {
  return <PageComponent />;
}
