'use client';

import { ClientPageError, ClientPageFallback } from '@/components/common/ClientPageFallback';
import { MachineManagementTable } from '@/components/dx-view/MachineManagementTable';
import { useApiData } from '@/hooks/useApiData';
import type { MachineViewRow } from '@/types/domain';

type DxUsersPayload = {
  rows: MachineViewRow[];
  departments: Array<{ id: string; name: string }>;
};

export function DxUsersPageClient() {
  const { data, loading, error } = useApiData<DxUsersPayload>('/api/machines');

  if (loading && !data) {
    return <ClientPageFallback title="머신 관리 화면을 불러오는 중입니다." description="로그 수집 전체 머신 관리표와 편집 옵션을 준비하고 있습니다." />;
  }

  if (error) {
    return <ClientPageError description={error} />;
  }

  if (!data) {
    return <ClientPageError description="머신 관리 데이터를 찾을 수 없습니다." />;
  }

  return <MachineManagementTable initialRows={data.rows} departments={data.departments} />;
}
