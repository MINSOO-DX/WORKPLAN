'use client';

import dynamic from 'next/dynamic';
import { DndContext, PointerSensor, closestCenter, useSensor, useSensors, type DragEndEvent } from '@dnd-kit/core';
import { SortableContext, arrayMove, rectSortingStrategy, useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { GripVertical } from 'lucide-react';
import { Fragment, useEffect, useMemo, useState, type ReactNode } from 'react';
import styled from 'styled-components';

import { Badge } from '@/components/common/Badge';
import { Card } from '@/components/common/Card';
import { ChartPlaceholder } from '@/components/common/ChartPlaceholder';
import { SectionDescription, SectionHeader, SectionTitle } from '@/components/common/Section';
import { StyledTable, TableWrap } from '@/components/common/Table';
import type {
  AchievementCardMetric,
  CompletionDonutDatum,
  OperationLinePoint,
  PerformanceBarPoint,
  SuccessFailurePoint,
  TaskListSummaryRow,
} from '@/types/domain';

const AchievementCard = dynamic(() => import('@/components/charts/DonutAchievementCard'), {
  ssr: false,
  loading: () => <ChartPlaceholder minHeight={180} />,
});
const RecentOperationLineChart = dynamic(() => import('@/components/charts/RecentOperationLineChart'), {
  ssr: false,
  loading: () => <ChartPlaceholder minHeight={320} />,
});
const CompletionDonutChart = dynamic(() => import('@/components/charts/CompletionDonutChart'), {
  ssr: false,
  loading: () => <ChartPlaceholder minHeight={320} />,
});
const SuccessFailureLineChart = dynamic(() => import('@/components/charts/SuccessFailureLineChart'), {
  ssr: false,
  loading: () => <ChartPlaceholder minHeight={320} />,
});
const DepartmentPerformanceBarChart = dynamic(() => import('@/components/charts/DepartmentPerformanceBarChart'), {
  ssr: false,
  loading: () => <ChartPlaceholder minHeight={320} />,
});

const STORAGE_KEY = 'dx-workplan-section-order';

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  gap: 20px;

  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    grid-template-columns: repeat(6, minmax(0, 1fr));
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    grid-template-columns: 1fr;
  }
`;

const SectionCard = styled(Card)<{ $span?: number }>`
  padding: 22px;
  grid-column: span ${({ $span = 12 }) => $span};

  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    grid-column: span 6;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    grid-column: span 1;
  }
`;

const DragHandle = styled.button`
  width: 40px;
  height: 40px;
  border-radius: 14px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  background: rgba(255,255,255,0.04);
  color: ${({ theme }) => theme.colors.textMuted};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: grab;
`;

const AchievementGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 14px;
`;

const Summary = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: 0.9rem;
`;

const EmptyCell = styled.div`
  color: ${({ theme }) => theme.colors.textMuted};
`;

type SectionId = 'monitor' | 'recentOperation' | 'completion' | 'successFailure' | 'performance' | 'taskList';

const defaultOrder: SectionId[] = ['monitor', 'recentOperation', 'completion', 'successFailure', 'performance', 'taskList'];

function SortableSection({
  id,
  title,
  description,
  span,
  children,
}: {
  id: SectionId;
  title: string;
  description?: string;
  span?: number;
  children: ReactNode;
}) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id });

  return (
    <SectionCard
      ref={setNodeRef}
      $span={span}
      style={{
        transform: CSS.Transform.toString(transform),
        transition,
      }}
    >
      <SectionHeader>
        <div>
          <SectionTitle>{title}</SectionTitle>
          {description ? <SectionDescription>{description}</SectionDescription> : null}
        </div>
        <DragHandle aria-label="섹션 이동" {...attributes} {...listeners}>
          <GripVertical size={18} />
        </DragHandle>
      </SectionHeader>
      {children}
    </SectionCard>
  );
}

export function SortableMainBoard({
  achievementCards,
  recentOperation,
  completionDonut,
  successFailure,
  performanceBar,
  taskList,
}: {
  achievementCards: AchievementCardMetric[];
  recentOperation: OperationLinePoint[];
  completionDonut: CompletionDonutDatum[];
  successFailure: SuccessFailurePoint[];
  performanceBar: PerformanceBarPoint[];
  taskList: TaskListSummaryRow[];
}) {
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 8 } }));
  const [order, setOrder] = useState<SectionId[]>(defaultOrder);

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (!stored) return;
    try {
      const parsed = JSON.parse(stored) as SectionId[];
      if (Array.isArray(parsed) && parsed.length === defaultOrder.length) {
        setOrder(parsed);
      }
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(order));
  }, [order]);

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    setOrder((items) => arrayMove(items, items.indexOf(active.id as SectionId), items.indexOf(over.id as SectionId)));
  };

  const sections = useMemo<Record<SectionId, ReactNode>>(
    () => ({
      monitor: (
        <SortableSection id="monitor" title="업무 모니터링" description="클릭 시 부문별 모니터링 페이지로 즉시 이동합니다." span={12}>
          <AchievementGrid>
            {achievementCards.map((metric) => (
              <AchievementCard key={metric.id} metric={metric} />
            ))}
          </AchievementGrid>
        </SortableSection>
      ),
      recentOperation: (
        <SortableSection id="recentOperation" title="[최근] 과제별 시간 가동률" description="부문별 최근 수행 시간 변화 추이" span={7}>
          <RecentOperationLineChart data={recentOperation} />
        </SortableSection>
      ),
      completion: (
        <SortableSection id="completion" title="과제별 완료율" description="부문별 퍼센티지 분포" span={5}>
          <CompletionDonutChart data={completionDonut} />
        </SortableSection>
      ),
      successFailure: (
        <SortableSection id="successFailure" title="실패/성공 그래프" description="최근 주차별 완료 흐름" span={5}>
          <SuccessFailureLineChart data={successFailure} />
        </SortableSection>
      ),
      performance: (
        <SortableSection id="performance" title="과제별 실적" description="계획 대비 완료건수 비교" span={7}>
          <DepartmentPerformanceBarChart data={performanceBar} />
        </SortableSection>
      ),
      taskList: (
        <SortableSection id="taskList" title="업무 리스트" description="활성 업무 요약" span={12} >
          <Summary>
            <Badge tone="primary">{taskList.length}건</Badge>
            현재 활성화된 업무그룹 기준
          </Summary>
          <div style={{ marginTop: 16 }}>
            <TableWrap>
              <StyledTable style={{ minWidth: 680 }}>
                <thead>
                  <tr>
                    <th scope="col">과제명</th>
                    <th scope="col">생성자</th>
                    <th scope="col">담당자</th>
                    <th scope="col">주기</th>
                    <th scope="col">활성화</th>
                  </tr>
                </thead>
                <tbody>
                  {taskList.length === 0 ? (
                    <tr>
                      <td colSpan={5}>
                        <EmptyCell>표시할 업무가 없습니다.</EmptyCell>
                      </td>
                    </tr>
                  ) : (
                    taskList.map((item) => (
                      <tr key={item.id}>
                        <td>{item.taskName}</td>
                        <td>{item.creatorName}</td>
                        <td>{item.ownerName}</td>
                        <td>{item.period}</td>
                        <td>{item.active}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </StyledTable>
            </TableWrap>
          </div>
        </SortableSection>
      ),
    }),
    [achievementCards, completionDonut, performanceBar, recentOperation, successFailure, taskList],
  );

  return (
    <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
      <SortableContext items={order} strategy={rectSortingStrategy}>
        <Grid> 
          {order.map((id) => (
              <Fragment key={id}>
               {sections[id]}
              </Fragment>
            ))}
        </Grid>
      </SortableContext>
    </DndContext>
  );
}
