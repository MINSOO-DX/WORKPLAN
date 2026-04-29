"use client";

import {
  ClientPageError,
  ClientPageFallback,
} from "@/components/common/ClientPageFallback";
import { DashboardOverview } from "@/components/dashboard/DashboardOverview";
import { useApiData } from "@/hooks/useApiData";
import type {
  JobStatusSummary,
  RecentSubjectPoint,
  RpaUsageRow,
  TrendMetric,
} from "@/types/domain";

type DashboardPayload = {
  trendMetrics: TrendMetric[];
  jobStatus: JobStatusSummary;
  recentSubjects: RecentSubjectPoint[];
  usageRows: RpaUsageRow[];
};

export function DashboardPageClient() {
  const { data, loading, error } =
    useApiData<DashboardPayload>("/api/dashboard");

  if (loading && !data) {
    return (
      <ClientPageFallback
        title="대시보드를 불러오는 중입니다."
        description="Trend, JOB STATUS, Recent Subject Graph, PC Monitoring 데이터를 가져오고 있습니다."
      />
    );
  }

  if (error) {
    return <ClientPageError description={error} />;
  }

  if (!data) {
    return (
      <ClientPageError description="대시보드 데이터를 찾을 수 없습니다." />
    );
  }

  return (
    <DashboardOverview
      trendMetrics={data.trendMetrics}
      jobStatus={data.jobStatus}
      recentSubjects={data.recentSubjects}
      usageRows={data.usageRows}
    />
  );
}
