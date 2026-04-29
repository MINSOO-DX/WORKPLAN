'use client';

import Link from 'next/link';
import { Search } from 'lucide-react';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import styled from 'styled-components';

import { Badge } from '@/components/common/Badge';
import { Button } from '@/components/common/Button';
import { Card } from '@/components/common/Card';
import { DateInput } from '@/components/common/DateInput';
import { Field, FieldLabel, FormGrid, Select } from '@/components/common/Form';
import { SectionDescription, SectionHeader, SectionTitle } from '@/components/common/Section';
import { StyledTable, TableWrap } from '@/components/common/Table';
import { formatDurationSeconds } from '@/lib/utils/format';
import type { DxLogRow, DxViewFilters } from '@/types/domain';

const SummaryGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 14px;

  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`;

const SummaryCard = styled(Card)`
  padding: 18px;
`;

const Label = styled.div`
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: 0.88rem;
  margin-bottom: 8px;
`;

const Value = styled.div`
  font-size: 1.4rem;
  font-weight: 900;
`;

const FilterPanel = styled(Card)`
  padding: 24px;
`;

const TablePanel = styled(Card)`
  padding: 24px;
`;

const DetailLink = styled(Link)`
  color: ${({ theme }) => theme.colors.info};
  font-weight: 700;
`;

function statusTone(status: DxLogRow['status']) {
  return status === '성공' ? 'success' : 'danger';
}

export function DxViewBoard({
  rows,
  summary,
  filters,
  departments,
  users,
  taskCodes,
}: {
  rows: DxLogRow[];
  summary: { total: number; success: number; failure: number; onlineMachines: number; successRate: number };
  filters: DxViewFilters;
  departments: Array<{ id: string; name: string }>;
  users: Array<{ id: string; name: string }>;
  taskCodes: string[];
}) {
  const router = useRouter();
  const [form, setForm] = useState<DxViewFilters>(filters);

  const submit = () => {
    const params = new URLSearchParams();
    if (form.departmentId) params.set('departmentId', form.departmentId);
    if (form.ownerId) params.set('ownerId', form.ownerId);
    if (form.status) params.set('status', form.status);
    if (form.taskCode) params.set('taskCode', form.taskCode);
    if (form.startDate) params.set('startDate', form.startDate);
    if (form.endDate) params.set('endDate', form.endDate);
    router.push(`/dx-view?${params.toString()}`);
  };

  return (
    <>
      <SummaryGrid>
        <SummaryCard>
          <Label>조회 로그수</Label>
          <Value>{summary.total}</Value>
        </SummaryCard>
        <SummaryCard>
          <Label>성공 건수</Label>
          <Value>{summary.success}</Value>
        </SummaryCard>
        <SummaryCard>
          <Label>실패 건수</Label>
          <Value>{summary.failure}</Value>
        </SummaryCard>
        <SummaryCard>
          <Label>온라인 머신</Label>
          <Value>{summary.onlineMachines}</Value>
        </SummaryCard>
      </SummaryGrid>

      <FilterPanel>
        <SectionHeader>
          <div>
            <SectionTitle>DX_VIEW</SectionTitle>
            <SectionDescription>부서코드, 과제코드, 담당자, 날짜 기준으로 실행 로그를 조회합니다.</SectionDescription>
          </div>
        
              <Button onClick={submit} iconLeft={<Search size={16} />}>조회</Button>
        </SectionHeader>
        <FormGrid $columnNum={6}>
          <Field>
            <FieldLabel>부서</FieldLabel>
            <Select value={form.departmentId || ''} onChange={(e) => setForm({ ...form, departmentId: e.target.value || undefined })}>
              <option value="">전체</option>
              {departments.map((department) => <option key={department.id} value={department.id}>{department.name}</option>)}
            </Select>
          </Field>
          <Field>
            <FieldLabel>과제코드</FieldLabel>
            <Select value={form.taskCode || ''} onChange={(e) => setForm({ ...form, taskCode: e.target.value || undefined })}>
              <option value="">전체</option>
              {taskCodes.map((taskCode) => <option key={taskCode} value={taskCode}>{taskCode}</option>)}
            </Select>
          </Field>
          <Field>
            <FieldLabel>담당자</FieldLabel>
            <Select value={form.ownerId || ''} onChange={(e) => setForm({ ...form, ownerId: e.target.value || undefined })}>
              <option value="">전체</option>
              {users.map((user) => <option key={user.id} value={user.id}>{user.name}</option>)}
            </Select>
          </Field>
          <Field>
            <FieldLabel>상태</FieldLabel>
            <Select value={form.status || '전체'} onChange={(e) => setForm({ ...form, status: e.target.value as DxViewFilters['status'] })}>
              <option value="전체">전체</option>
              <option value="성공">성공</option>
              <option value="실패">실패</option>
            </Select>
          </Field>
          <Field >
            <FieldLabel>시작일</FieldLabel>
            <DateInput value={form.startDate || ''} onChange={(v) => setForm({ ...form, startDate: v || undefined })} />
          </Field>
          <Field>
            <FieldLabel>종료일</FieldLabel>
            <DateInput value={form.endDate || ''} onChange={(v) => setForm({ ...form, endDate: v || undefined })} />
          </Field>
        </FormGrid>
    
      </FilterPanel>

      <TablePanel>
        <SectionHeader>
          <div>
            <SectionTitle>과제 실행 세부내역</SectionTitle>
            <SectionDescription>로그 상세 페이지로 이동해 실행 라인과 실패 원인을 확인합니다.</SectionDescription>
          </div>
        </SectionHeader>
        <TableWrap>
          <StyledTable style={{ minWidth: 1280 }}>
            <thead>
              <tr>
                <th scope="col">과제코드</th>
                <th scope="col">과제명</th>
                <th scope="col">부서</th>
                <th scope="col">사용자</th>
                <th scope="col">머신</th>
                <th scope="col">시작</th>
                <th scope="col">종료</th>
                <th scope="col" style={{textAlign:'right'}}>수행시간</th>
                <th scope="col" style={{textAlign:'center'}}>상태</th>
                <th scope="col" style={{textAlign:'center'}}>성공/실패</th>
                <th scope="col" style={{textAlign:'center'}}>상세</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.id}>
                  <td>{row.taskCode}</td>
                  <td>{row.taskName}</td>
                  <td>{row.departmentName}</td>
                  <td>{row.userName}</td>
                  <td>{row.machineName}</td>
                  <td>{row.startedAt}</td>
                  <td>{row.endedAt}</td>
                  <td style={{textAlign:'right'}}>{formatDurationSeconds(row.durationSeconds)}</td>
                  <td style={{textAlign:'center'}}><Badge tone={statusTone(row.status)}>{row.status}</Badge></td>
                  <td style={{textAlign:'center'}}>{row.successCount} / {row.failureCount}</td>
                  <td style={{textAlign:'center'}}><DetailLink href={`/dx-view/${row.id}`}>로그 보기</DetailLink></td>
                </tr>
              ))}
            </tbody>
          </StyledTable>
        </TableWrap>
      </TablePanel>
    </>
  );
}
