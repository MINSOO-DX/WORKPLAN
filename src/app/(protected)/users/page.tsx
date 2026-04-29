'use client';

import dynamic from 'next/dynamic';

import { ClientPageFallback } from '@/components/common/ClientPageFallback';

const PageComponent = dynamic(
  () => import('@/components/pages/DxUsersPageClient').then((module) => module.DxUsersPageClient),
  {
    ssr: false,
    loading: () => (
      <ClientPageFallback
        title="머신 관리 화면을 초기화하는 중입니다."
        description="머신별 사용자명 편집 UI를 브라우저에서 렌더링합니다."
      />
    ),
  },
);

export default function Page() {
  return <PageComponent />;
}
