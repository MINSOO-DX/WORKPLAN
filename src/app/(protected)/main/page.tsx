'use client';

import dynamic from 'next/dynamic';

import { ClientPageFallback } from '@/components/common/ClientPageFallback';

const PageComponent = dynamic(
  () => import('@/components/pages/MainPageClient').then((module) => module.MainPageClient),
  {
    ssr: false,
    loading: () => (
      <ClientPageFallback
        title="업무 모니터링 메인을 초기화하는 중입니다."
        description="드래그 가능한 섹션과 차트를 브라우저에서 렌더링합니다."
      />
    ),
  },
);

export default function Page() {
  return <PageComponent />;
}
