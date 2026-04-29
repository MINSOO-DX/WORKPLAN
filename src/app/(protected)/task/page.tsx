'use client';

import dynamic from 'next/dynamic';

import { ClientPageFallback } from '@/components/common/ClientPageFallback';

const PageComponent = dynamic(
  () => import('@/components/pages/TaskGroupsPageClient').then((module) => module.TaskGroupsPageClient),
  {
    ssr: false,
    loading: () => (
      <ClientPageFallback
        title="업무 그룹 관리 화면을 초기화하는 중입니다."
        description="그룹/하위업무 CRUD UI를 브라우저에서 렌더링합니다."
      />
    ),
  },
);

export default function Page() {
  return <PageComponent />;
}
