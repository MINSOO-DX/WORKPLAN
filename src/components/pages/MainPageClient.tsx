'use client';

import { ClientPageError, ClientPageFallback } from '@/components/common/ClientPageFallback';
import { SortableMainBoard } from '@/components/workplan/SortableMainBoard';
import { useApiData } from '@/hooks/useApiData';
import type {
  AchievementCardMetric,
  CompletionDonutDatum,
  OperationLinePoint,
  PerformanceBarPoint,
  SuccessFailurePoint,
  TaskListSummaryRow,
} from '@/types/domain';

type MainPayload = {
  achievementCards: AchievementCardMetric[];
  recentOperation: OperationLinePoint[];
  completionDonut: CompletionDonutDatum[];
  successFailure: SuccessFailurePoint[];
  performanceBar: PerformanceBarPoint[];
  taskList: TaskListSummaryRow[];
};

export function MainPageClient() {
  const { data, loading, error } = useApiData<MainPayload>('/api/workplan/main');

  if (loading && !data) {
    return <ClientPageFallback title="업무 모니터링 메인을 불러오는 중입니다." description="섹션 배치, 달성률, 완료율, 최근 가동률 데이터를 준비하고 있습니다." />;
  }

  if (error) {
    return <ClientPageError description={error} />;
  }

  if (!data) {
    return <ClientPageError description="업무 모니터링 데이터를 찾을 수 없습니다." />;
  }

  return (
    <SortableMainBoard
      achievementCards={data.achievementCards}
      recentOperation={data.recentOperation}
      completionDonut={data.completionDonut}
      successFailure={data.successFailure}
      performanceBar={data.performanceBar}
      taskList={data.taskList}
    />
  );
}
