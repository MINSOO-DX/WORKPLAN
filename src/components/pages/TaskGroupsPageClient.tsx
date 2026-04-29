'use client';

import { ClientPageError, ClientPageFallback } from '@/components/common/ClientPageFallback';
import { TaskGroupsManager } from '@/components/task/TaskGroupsManager';
import { useApiData } from '@/hooks/useApiData';
import type { SessionUser, TaskGroupViewRow } from '@/types/domain';

type TaskGroupsPayload = {
  groups: TaskGroupViewRow[];
  users: Array<{ id: string; name: string }>;
  departments: Array<{ id: string; name: string }>;
  currentUser: SessionUser;
};

export function TaskGroupsPageClient() {
  const { data, loading, error } = useApiData<TaskGroupsPayload>('/api/task-groups/board');

  if (loading && !data) {
    return <ClientPageFallback title="업무 그룹 관리 화면을 불러오는 중입니다." description="업무 그룹, 하위 업무, 사용자/부서 옵션을 준비하고 있습니다." />;
  }

  if (error) {
    return <ClientPageError description={error} />;
  }

  if (!data) {
    return <ClientPageError description="업무 그룹 데이터를 찾을 수 없습니다." />;
  }

  return (
    <TaskGroupsManager
      initialGroups={data.groups}
      users={data.users}
      departments={data.departments}
      currentUser={data.currentUser}
    />
  );
}
