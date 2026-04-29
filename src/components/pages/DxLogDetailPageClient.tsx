'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useMemo } from 'react';
import styled from 'styled-components';

import { Badge } from '@/components/common/Badge';
import { Card } from '@/components/common/Card';
import { ClientPageError, ClientPageFallback } from '@/components/common/ClientPageFallback';
import { SectionDescription, SectionHeader, SectionTitle } from '@/components/common/Section';
import { StyledTable, TableWrap } from '@/components/common/Table';
import { useApiData } from '@/hooks/useApiData';
import { formatDurationSeconds } from '@/lib/utils/format';
import type { DxLogDetail } from '@/types/domain';

const DetailGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 14px;

  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`;

const Panel = styled(Card)`
  padding: 24px;
`;

const StatCard = styled(Card)`
  padding: 18px;
`;

const Label = styled.div`
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: 0.88rem;
  margin-bottom: 8px;
`;

const Value = styled.div`
  font-size: 1.2rem;
  font-weight: 900;
`;

const BackLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 42px;
  padding: 0 14px;
  border-radius: 14px;
  border: 1px solid rgba(148, 163, 184, 0.18);
  background: rgba(255,255,255,0.04);
  color: #f8fafc;
  font-weight: 700;
`;

export function DxLogDetailPageClient() {
  const params = useParams<{ taskId: string }>();
  const taskId = Array.isArray(params.taskId) ? params.taskId[0] : params.taskId;
  const url = useMemo(() => (taskId ? `/api/dx-view/logs/${taskId}` : null), [taskId]);
  const { data, loading, error } = useApiData<DxLogDetail>(url);

  if (!taskId) {
    return <ClientPageError description="실행 로그 ID가 올바르지 않습니다." />;
  }

  if (loading && !data) {
    return <ClientPageFallback title="실행 로그 상세를 불러오는 중입니다." description="선택한 과제의 로그 라인과 실행 메타데이터를 준비하고 있습니다." />;
  }

  if (error) {
    return <ClientPageError description={error} />;
  }

  if (!data) {
    return <ClientPageError description="실행 로그 상세 데이터를 찾을 수 없습니다." />;
  }

  return (
    <>
      <SectionHeader>
        <div>
          <SectionTitle>실행 로그 상세</SectionTitle>
          <SectionDescription>{data.taskCode} · {data.taskName}</SectionDescription>
        </div>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          <Badge tone={data.status === '성공' ? 'success' : 'danger'}>{data.status}</Badge>
          <BackLink href="/dx-view">목록으로</BackLink>
        </div>
      </SectionHeader>

      <DetailGrid>
        <StatCard>
          <Label>부서</Label>
          <Value>{data.departmentName}</Value>
        </StatCard>
        <StatCard>
          <Label>담당자</Label>
          <Value>{data.userName}</Value>
        </StatCard>
        <StatCard>
          <Label>머신</Label>
          <Value>{data.machineName}</Value>
        </StatCard>
        <StatCard>
          <Label>실행시간</Label>
          <Value>{formatDurationSeconds(data.durationSeconds)}</Value>
        </StatCard>
      </DetailGrid>

      <Panel>
        <SectionHeader>
          <div>
            <SectionTitle>로그 메타</SectionTitle>
            <SectionDescription>실행 시작/종료 및 집계 정보를 확인합니다.</SectionDescription>
          </div>
        </SectionHeader>
        <TableWrap>
          <StyledTable>
            <tbody>
              <tr>
                <th scope="col" style={{ width: 180 }}>시작 시각</th>
                <td>{data.startedAt}</td>
              </tr>
              <tr>
                <th scope="col">종료 시각</th>
                <td>{data.endedAt}</td>
              </tr>
              <tr>
                <th scope="col">성공 건수</th>
                <td>{data.successCount}</td>
              </tr>
              <tr>
                <th scope="col">실패 건수</th>
                <td>{data.failureCount}</td>
              </tr>
            </tbody>
          </StyledTable>
        </TableWrap>
      </Panel>

      <Panel>
        <SectionHeader>
          <div>
            <SectionTitle>상세 로그</SectionTitle>
            <SectionDescription>실제 실행 단계별 로그 라인을 확인합니다.</SectionDescription>
          </div>
        </SectionHeader>
        <TableWrap>
          <StyledTable>
            <thead>
              <tr>
                <th scope="col" style={{ width: 180 }}>시각</th>
                <th scope="col" style={{ width: 120 }}>레벨</th>
                <th scope="col">메시지</th>
              </tr>
            </thead>
            <tbody>
              {data.lines.map((line, index) => (
                <tr key={`${line.at}-${index}`}>
                  <td>{line.at}</td>
                  <td>
                    <Badge tone={line.level === 'ERROR' ? 'danger' : line.level === 'WARN' ? 'warning' : 'primary'}>{line.level}</Badge>
                  </td>
                  <td>{line.message}</td>
                </tr>
              ))}
            </tbody>
          </StyledTable>
        </TableWrap>
      </Panel>
    </>
  );
}
