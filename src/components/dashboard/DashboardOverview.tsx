'use client';

import dynamic from 'next/dynamic';
import styled from 'styled-components';

import { Badge } from '@/components/common/Badge';
import { Card } from '@/components/common/Card';
import { ChartPlaceholder } from '@/components/common/ChartPlaceholder';
import { SectionDescription, SectionHeader, SectionTitle } from '@/components/common/Section';
import { StyledTable, TableWrap } from '@/components/common/Table';
import type { JobStatusSummary, RecentSubjectPoint, RpaUsageRow, TrendMetric } from '@/types/domain';

const SmallTrendDonut = dynamic(() => import('@/components/charts/SmallTrendDonut'), {
  ssr: false,
  loading: () => <ChartPlaceholder minHeight={160} />,
});

const RecentSubjectComposedChart = dynamic(() => import('@/components/charts/RecentSubjectComposedChart'), {
  ssr: false,
  loading: () => <ChartPlaceholder minHeight={340} />,
});

const Grid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1.3fr) minmax(360px, 0.7fr);
  gap: 20px;

  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    grid-template-columns: 1fr;
  }
`;

const Panel = styled(Card)`
  padding: 24px;
`;

const TrendGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 14px;

  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    grid-template-columns: 1fr;
  }
`;

const JobStatusGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
`;

const StatusCard = styled.div`
  padding: 18px;
  border-radius: ${({ theme }) => theme.radius.md};
  border: 1px solid ${({ theme }) => theme.colors.border};
  background: rgba(255, 255, 255, 0.03);
`;

const StatusLabel = styled.div`
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: 0.88rem;
  margin-bottom: 10px;
`;

const StatusValue = styled.div`
  font-size: 1.6rem;
  font-weight: 900;
  letter-spacing: -0.04em;
`;

const UsageTablePanel = styled(Panel)`
  padding-bottom: 12px;
`;

const SuccessRateCell = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

const ProgressBar = styled.div<{ $value: number }>`
  width: 92px;
  height: 8px;
  border-radius: 999px;
  background: rgba(148, 163, 184, 0.18);
  overflow: hidden;
  position: relative;

  &::after {
    content: '';
    position: absolute;
    inset: 0 auto 0 0;
    width: ${({ $value }) => `${$value}%`};
    background: ${({ theme }) => theme.gradients.brand};
    border-radius: inherit;
  }
`;

export function DashboardOverview({
  trendMetrics,
  jobStatus,
  recentSubjects,
  usageRows,
}: {
  trendMetrics: TrendMetric[];
  jobStatus: JobStatusSummary;
  recentSubjects: RecentSubjectPoint[];
  usageRows: RpaUsageRow[];
}) {
  return (
    <>
      <Grid>
        <Panel>
          <SectionHeader>
            <div>
              <SectionTitle>Trend</SectionTitle>
              <SectionDescription>일/주/월/년 성공/실패율을 한눈에 보는 운영 대시보드</SectionDescription>
            </div>
            <Badge tone="primary">Live</Badge>
          </SectionHeader>
          <TrendGrid>
            {trendMetrics.map((metric) => (
              <SmallTrendDonut key={metric.key} metric={metric} />
            ))}
          </TrendGrid>
        </Panel>

        <Panel>
          <SectionHeader>
            <div>
              <SectionTitle>JOB STATUS</SectionTitle>
              <SectionDescription>당일 과제 진행상황 요약</SectionDescription>
            </div>
            <Badge tone={jobStatus.failure > 0 ? 'warning' : 'success'}>
              {jobStatus.failure > 0 ? '주의' : '안정'}
            </Badge>
          </SectionHeader>
          <JobStatusGrid>
            <StatusCard>
              <StatusLabel>전체 과제수</StatusLabel>
              <StatusValue>{jobStatus.total}</StatusValue>
            </StatusCard>
            <StatusCard>
              <StatusLabel>실행 중 과제수</StatusLabel>
              <StatusValue>{jobStatus.running}</StatusValue>
            </StatusCard>
            <StatusCard>
              <StatusLabel>성공한 과제수</StatusLabel>
              <StatusValue>{jobStatus.success}</StatusValue>
            </StatusCard>
            <StatusCard>
              <StatusLabel>작업 대기 / 실패</StatusLabel>
              <StatusValue>{jobStatus.pending + jobStatus.failure}</StatusValue>
            </StatusCard>
          </JobStatusGrid>
        </Panel>
      </Grid>

      <Grid>
        <Panel>
          <SectionHeader>
            <div>
              <SectionTitle>Recent Subject Graph</SectionTitle>
              <SectionDescription>최근 10개 과제의 성공/실패 및 실행시간 비교</SectionDescription>
            </div>
          </SectionHeader>
          <RecentSubjectComposedChart data={recentSubjects} />
        </Panel>

        <UsageTablePanel>
          <SectionHeader>
            <div>
              <SectionTitle>PC Monitoring</SectionTitle>
              <SectionDescription>사용자별 RPA 사용량 요약</SectionDescription>
            </div>
          </SectionHeader>
          <TableWrap>
            <StyledTable>
              <thead>
                <tr>
                  <th scope="col">사용자</th>
                  <th scope="col">부서</th>
                  <th scope="col" style={{textAlign:'right'}}>실행수</th>
                  <th scope="col" style={{textAlign:'right'}}>총 사용시간</th>
                  <th  style={{textAlign:'center'}}>성공률</th>
                  <th scope="col" style={{textAlign:'right'}}>평균 수행시간</th>
                </tr>
              </thead>
              <tbody>
                {usageRows.map((row) => (
                  <tr key={row.userId}>
                    <td>{row.userName}</td>
                    <td>{row.departmentName}</td>
                    <td style={{textAlign:'right'}}>{row.runCount}</td>
                    <td style={{textAlign:'right'}}>{row.totalHours}h</td>
                    <td >
                      <SuccessRateCell style={{justifyContent:'center'}} >
                        <ProgressBar $value={row.successRate} />
                        <span>{row.successRate.toFixed(1)}%</span>
                      </SuccessRateCell>
                    </td>
                    <td style={{textAlign:'right'}}>{row.avgDurationMinutes}분</td>
                  </tr>
                ))}
              </tbody>
            </StyledTable>
          </TableWrap>
        </UsageTablePanel>
      </Grid>
    </>
  );
}
