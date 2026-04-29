'use client';

import { useMemo } from 'react';
import { useSearchParams } from 'next/navigation';

import { ClientPageError, ClientPageFallback } from '@/components/common/ClientPageFallback';
import { DxViewBoard } from '@/components/dx-view/DxViewBoard';
import { useApiData } from '@/hooks/useApiData';
import type { DxLogRow, DxViewFilters } from '@/types/domain';

type DxViewPayload = {
  rows: DxLogRow[];
  summary: { total: number; success: number; failure: number; onlineMachines: number; successRate: number };
  filters: DxViewFilters;
  departments: Array<{ id: string; name: string }>;
  users: Array<{ id: string; name: string }>;
  taskCodes: string[];
};

export function DxViewPageClient() {
  const searchParams = useSearchParams();
  const searchKey = searchParams.toString();
  const url = useMemo(() => (searchKey ? `/api/dx-view?${searchKey}` : '/api/dx-view'), [searchKey]);
  const { data, loading, error } = useApiData<DxViewPayload>(url);

  if (loading && !data) {
    return <ClientPageFallback title="DX_VIEW를 불러오는 중입니다." description="로그 검색 필터, 실행 내역, 상태 요약 데이터를 준비하고 있습니다." />;
  }

  if (error) {
    return <ClientPageError description={error} />;
  }

  if (!data) {
    return <ClientPageError description="DX VIEW 데이터를 찾을 수 없습니다." />;
  }

  return (
    <DxViewBoard
      key={url}
      rows={data.rows}
      summary={data.summary}
      filters={data.filters}
      departments={data.departments}
      users={data.users}
      taskCodes={data.taskCodes}
    />
  );
}
