'use client';

import dynamic from 'next/dynamic';

import { ClientPageFallback } from '@/components/common/ClientPageFallback';

const PageComponent = dynamic(
  () => import('@/components/pages/DxLogDetailPageClient').then((module) => module.DxLogDetailPageClient),
  {
    ssr: false,
    loading: () => (
      <ClientPageFallback
        title="로그 상세 화면을 초기화하는 중입니다."
        description="상세 로그와 메타데이터를 브라우저에서 렌더링합니다."
      />
    ),
  },
);

export default function Page() {
  return <PageComponent />;
}
