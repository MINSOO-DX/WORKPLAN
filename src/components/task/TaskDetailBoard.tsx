'use client';

import { ChevronDown, ChevronUp, FileText, Link2, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import styled from 'styled-components';

import { Badge } from '@/components/common/Badge';
import { Button } from '@/components/common/Button';
import { Card } from '@/components/common/Card';
import { DateInput } from '@/components/common/DateInput';
import { Field, FieldLabel, FormGrid, Select } from '@/components/common/Form';
import { SectionDescription, SectionHeader, SectionTitle } from '@/components/common/Section';
import { StyledTable, TableWrap } from '@/components/common/Table';
import type { TaskDetailSummaryRow } from '@/types/domain';

const FilterPanel = styled(Card)`
  padding: 24px;
`;

const Panel = styled(Card)`
  padding: 24px;
`;

const DetailToggle = styled.button`
  width: 32px;
  height: 32px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 10px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  background: rgba(255,255,255,0.04);
  color: ${({ theme }) => theme.colors.text};
`;

const Expanded = styled.div`
  margin-top: 14px;
  padding: 16px;
  border-radius: ${({ theme }) => theme.radius.md};
  border: 1px solid ${({ theme }) => theme.colors.border};
  background: rgba(255,255,255,0.03);
`;

const RelatedWrap = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

const IconAnchor = styled.a`
  width: 32px;
  height: 32px;
  border-radius: 10px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: rgba(255,255,255,0.04);
  color: ${({ theme }) => theme.colors.text};
`;

export function TaskDetailBoard({
  rows,
  totalCount,
  defaultFilters,
  departments,
  users,
}: {
  rows: TaskDetailSummaryRow[];
  totalCount: number;
  defaultFilters: { startDate: string; endDate: string; departmentId?: string; ownerId?: string; period?: string };
  departments: Array<{ id: string; name: string }>;
  users: Array<{ id: string; name: string }>;
}) {
  const router = useRouter();
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const [filters, setFilters] = useState(defaultFilters);

  const completionAverage = useMemo(() => {
    if (rows.length === 0) return 0;
    return rows.reduce((sum, row) => sum + row.completionRate, 0) / rows.length;
  }, [rows]);

  const submit = () => {
    const params = new URLSearchParams();
    params.set('startDate', filters.startDate);
    params.set('endDate', filters.endDate);
    if (filters.departmentId) params.set('departmentId', filters.departmentId);
    if (filters.ownerId) params.set('ownerId', filters.ownerId);
    if (filters.period) params.set('period', filters.period);
    router.push(`/task-detail?${params.toString()}`);
  };

  return (
    <>
      <FilterPanel>
        <SectionHeader>
          <div>
            <SectionTitle>기준일</SectionTitle>
            <SectionDescription>기간, 부서, 담당자 기준으로 부문별 과제 현황을 조회합니다.</SectionDescription>
          </div>
          <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
            {filters.period ? <Badge tone="primary">{filters.period}</Badge> : null}
            <Button onClick={submit} iconLeft={<Search size={16} />}>조회</Button>
          </div>
        </SectionHeader>
        <FormGrid $columnNum={4}>
          <Field >
            <FieldLabel>시작일</FieldLabel>
            <DateInput value={filters.startDate} onChange={(v) => setFilters({ ...filters, startDate: v })} />
          </Field>
          <Field>
            <FieldLabel>종료일</FieldLabel>
            <DateInput value={filters.endDate} onChange={(v) => setFilters({ ...filters, endDate: v })} />
          </Field>
          <Field>
            <FieldLabel>부서</FieldLabel>
            <Select value={filters.departmentId || ''} onChange={(e) => setFilters({ ...filters, departmentId: e.target.value || undefined })}>
              <option value="">전체 부서</option>
              {departments.map((department) => <option key={department.id} value={department.id}>{department.name}</option>)}
            </Select>
          </Field>
          <Field>
            <FieldLabel>담당자</FieldLabel>
            <Select value={filters.ownerId || ''} onChange={(e) => setFilters({ ...filters, ownerId: e.target.value || undefined })}>
              <option value="">전체 담당자</option>
              {users.map((user) => <option key={user.id} value={user.id}>{user.name}</option>)}
            </Select>
          </Field>
        </FormGrid>
      </FilterPanel>

      <Panel>
        <SectionHeader>
          <div>
            <SectionTitle>부서별 과제 현황</SectionTitle>
            <SectionDescription>조회조건에 해당하는 업무를 부서별로 그룹화하여 표시합니다.</SectionDescription>
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <Badge tone="success">총 {totalCount}건</Badge>
            <Badge tone="primary">평균 완료율 {completionAverage.toFixed(1)}%</Badge>
          </div>
        </SectionHeader>

        <TableWrap>
          <StyledTable style={{ minWidth: 920 }}>
            <thead>
              <tr>
                <th scope="col">부서</th>
                <th scope="col" style={{textAlign:'right'}}>업무 횟수</th>
                <th scope="col" style={{textAlign:'right'}}>완료된 업무 수</th>
                <th scope="col" style={{textAlign:'right'}}>완료율</th>
                <th scope="col" style={{textAlign:'center'}}>상세보기</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.departmentId}>
                  <td>{row.departmentName}</td>
                  <td style={{textAlign:'right'}}>{row.totalCount}</td>
                  <td style={{textAlign:'right'}}>{row.completedCount}</td>
                  <td style={{textAlign:'right'}}>{row.completionRate.toFixed(1)}%</td>
                  <td style={{textAlign:'center'}}>
                    <DetailToggle onClick={() => setExpanded((current) => ({ ...current, [row.departmentId]: !current[row.departmentId] }))} aria-label="상세보기">
                      {expanded[row.departmentId] ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                    </DetailToggle>
                  </td>
                </tr>
              ))}
            </tbody>
          </StyledTable>
        </TableWrap>

        {rows.map((row) => {
          if (!expanded[row.departmentId]) return null;
          return (
            <Expanded key={`expanded-${row.departmentId}`}>
              <SectionHeader>
                <div>
                  <SectionTitle>{row.departmentName} 업무리스트</SectionTitle>
                  <SectionDescription>일자별 해당 부서 업무 리스트</SectionDescription>
                </div>
                <Badge tone="default">{row.items.length}건</Badge>
              </SectionHeader>
              <TableWrap>
                <StyledTable style={{ minWidth: 1200 }}>
                  <thead>
                    <tr>
                      <th scope="col">업무그룹</th>
                      <th scope="col">하위업무명</th>
                      <th scope="col">생성자</th>
                      <th scope="col">담당자</th>
                      <th scope="col" style={{textAlign:'center'}}>주기</th>
                      <th scope="col">지정일</th>
                      <th scope="col">시작일</th>
                      <th scope="col">종료일</th>
                      <th scope="col" style={{textAlign:'center'}}>상태</th>
                      <th scope="col" style={{textAlign:'center'}}>관련 근거</th>
                    </tr>
                  </thead>
                  <tbody>
                    {row.items.map((item) => (
                      <tr key={item.id}>
                        <td>{item.groupName}</td>
                        <td>{item.subtaskName}</td>
                        <td>{item.creatorName}</td>
                        <td>{item.ownerName}</td>
                        <td style={{textAlign:'center'}}>{item.period}</td>
                        <td>{item.assignedDate}</td>
                        <td>{item.startTime || '-'}</td>
                        <td>{item.endTime || '-'}</td>
                        <td style={{textAlign:'center'}}>
                          <Badge tone={item.status === '완료' ? 'success' : item.status === '진행중' ? 'warning' : item.status === '실패' ? 'danger' : 'default'}>{item.status}</Badge>
                        </td>
                        <td style={{textAlign:'center'}}>
                          <RelatedWrap style={{justifyContent:'center'}}>
                            {item.relatedDocument ? (
                              <>
                                <IconAnchor href={item.relatedDocument.url} target="_blank" rel="noreferrer" aria-label="관련 링크 열기">
                                  <Link2 size={16} />
                                </IconAnchor>
                                <IconAnchor href={item.relatedDocument.url} target="_blank" rel="noreferrer" aria-label="문서 보기">
                                  <FileText size={16} />
                                </IconAnchor>
                              </>
                            ) : (
                              '-'
                            )}
                          </RelatedWrap>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </StyledTable>
              </TableWrap>
            </Expanded>
          );
        })}
      </Panel>
    </>
  );
}
