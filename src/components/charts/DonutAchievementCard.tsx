'use client';

import Link from 'next/link';
import styled from 'styled-components';
import { Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import { ChevronRight } from 'lucide-react';

import { Badge } from '@/components/common/Badge';
import { formatPercent } from '@/lib/utils/format';
import type { AchievementCardMetric } from '@/types/domain';

const CardLink = styled(Link)`
  display: grid;
  grid-template-columns: 1fr 120px;
  gap: 12px;
  padding: 18px 20px;
  border-radius: ${({ theme }) => theme.radius.md};
  border: 1px solid ${({ theme }) => theme.colors.border};
  background: linear-gradient(180deg, rgba(23,43,82,0.85) 0%, rgba(18,34,66,0.96) 100%);
  min-height: 180px;
  transition: 160ms ease;

  &:hover {
    transform: translateY(-2px);
    border-color: rgba(59, 130, 246, 0.3);
  }
`;

const TextBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const Title = styled.div`
  font-size: 1rem;
  font-weight: 900;
`;

const Description = styled.div`
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: 0.9rem;
  line-height: 1.65;
`;

const Footer = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  color: ${({ theme }) => theme.colors.info};
  font-weight: 700;
  margin-top: auto;
`;

const ChartShell = styled.div`
  position: relative;
  width: 120px;
  height: 120px;
  align-self: center;
`;

const Center = styled.div`
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  font-size: 1rem;
  font-weight: 900;
`;

const tooltipStyle = {
  background: 'rgba(8,15,29,0.96)',
  border: '1px solid rgba(148,163,184,0.18)',
  borderRadius: '12px',
  color: '#e2e8f0',
};

export default function DonutAchievementCard({ metric }: { metric: AchievementCardMetric }) {
  const data = [
    { name: '완료', value: metric.success, fill: '#22c55e' },
    { name: '미완료/실패', value: metric.failure, fill: '#f59e0b' },
  ];
  const tone = metric.rate >= 80 ? 'success' : metric.rate >= 60 ? 'warning' : 'danger';

  return (
    <CardLink href={`/task-detail?startDate=${metric.startDate}&endDate=${metric.endDate}&period=${encodeURIComponent(metric.period)}`}>
      <TextBlock>
        <Badge tone={tone}>{metric.statusLabel}</Badge>
        <Title>{metric.title}</Title>
        <Description>
          업무 이상 진단 가동중
          <br />
          완료 {metric.success} / 이슈 {metric.failure}
        </Description>
        <Footer>
          상세 모니터링 보기
          <ChevronRight size={16} />
        </Footer>
      </TextBlock>
      <ChartShell>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={data} dataKey="value" innerRadius={34} outerRadius={52} paddingAngle={3} stroke="none" />
            <Tooltip contentStyle={tooltipStyle} />
          </PieChart>
        </ResponsiveContainer>
        <Center>{formatPercent(metric.rate)}</Center>
      </ChartShell>
    </CardLink>
  );
}
