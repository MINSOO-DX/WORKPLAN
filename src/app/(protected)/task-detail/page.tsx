'use client';

import dynamic from 'next/dynamic';

import { ClientPageFallback } from '@/components/common/ClientPageFallback';

const PageComponent = dynamic(
  () => import('@/components/pages/TaskDetailPageClient').then((module) => module.TaskDetailPageClient),
  {
    ssr: false,
    loading: () => (
      <ClientPageFallback
        title="부문별 모니터링 화면을 초기화하는 중입니다."
        description="검색 조건과 상세 테이블을 브라우저에서 렌더링합니다."
      />
    ),
  },
);

export default function Page() {
  return <PageComponent />;
}
