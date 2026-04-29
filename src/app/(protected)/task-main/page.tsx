'use client';

import dynamic from 'next/dynamic';

import { ClientPageFallback } from '@/components/common/ClientPageFallback';

const PageComponent = dynamic(
  () => import('@/components/pages/TaskMainPageClient').then((module) => module.TaskMainPageClient),
  {
    ssr: false,
    loading: () => (
      <ClientPageFallback
        title="내 업무 화면을 초기화하는 중입니다."
        description="시작/완료/문서 매핑 UI를 브라우저에서 렌더링합니다."
      />
    ),
  },
);

export default function Page() {
  return <PageComponent />;
}
