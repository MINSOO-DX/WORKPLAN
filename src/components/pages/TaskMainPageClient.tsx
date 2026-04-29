'use client';

import { ClientPageError, ClientPageFallback } from '@/components/common/ClientPageFallback';
import { TaskMainBoard } from '@/components/task/TaskMainBoard';
import { useApiData } from '@/hooks/useApiData';
import type { DocumentRef, TaskMainRow } from '@/types/domain';

type TaskMainPayload = {
  rows: TaskMainRow[];
  documents: DocumentRef[];
};

export function TaskMainPageClient() {
  const { data, loading, error } = useApiData<TaskMainPayload>('/api/task-main');

  if (loading && !data) {
    return <ClientPageFallback title="내 업무 화면을 불러오는 중입니다." description="당일 업무 목록과 문서 연동 정보를 가져오고 있습니다." />;
  }

  if (error) {
    return <ClientPageError description={error} />;
  }

  if (!data) {
    return <ClientPageError description="내 업무 데이터를 찾을 수 없습니다." />;
  }

  return <TaskMainBoard initialRows={data.rows} documents={data.documents} />;
}
