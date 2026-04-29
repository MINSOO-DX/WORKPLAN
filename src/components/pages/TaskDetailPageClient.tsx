'use client';

import { useMemo } from 'react';
import { useSearchParams } from 'next/navigation';

import { ClientPageError, ClientPageFallback } from '@/components/common/ClientPageFallback';
import { TaskDetailBoard } from '@/components/task/TaskDetailBoard';
import { useApiData } from '@/hooks/useApiData';
import { getDateInputForTimeZone } from '@/lib/utils/timezone';
import type { TaskDetailSummaryRow } from '@/types/domain';

type TaskDetailPayload = {
  rows: TaskDetailSummaryRow[];
  totalCount: number;
  filters: { startDate: string; endDate: string; departmentId?: string; ownerId?: string; period?: string };
  departments: Array<{ id: string; name: string }>;
  users: Array<{ id: string; name: string }>;
};

export function TaskDetailPageClient() {
  const searchParams = useSearchParams();
  const searchKey = searchParams.toString();

  const url = useMemo(() => {
    const params = new URLSearchParams(searchKey);
    const today = getDateInputForTimeZone();
    if (!params.get('startDate')) params.set('startDate', today);
    if (!params.get('endDate')) params.set('endDate', today);
    return `/api/task-detail?${params.toString()}`;
  }, [searchKey]);

  const { data, loading, error } = useApiData<TaskDetailPayload>(url);

  if (loading && !data) {
    return <ClientPageFallback title="부문별 모니터링을 불러오는 중입니다." description="조회 조건에 맞는 부서별 과제 현황과 상세 리스트를 가져오고 있습니다." />;
  }

  if (error) {
    return <ClientPageError description={error} />;
  }

  if (!data) {
    return <ClientPageError description="부문별 모니터링 데이터를 찾을 수 없습니다." />;
  }

  return (
    <TaskDetailBoard
      key={url}
      rows={data.rows}
      totalCount={data.totalCount}
      defaultFilters={data.filters}
      departments={data.departments}
      users={data.users}
    />
  );
}
