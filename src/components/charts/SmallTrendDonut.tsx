'use client';

import styled from 'styled-components';
import { Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';

import { Badge } from '@/components/common/Badge';
import { formatPercent } from '@/lib/utils/format';
import type { TrendMetric } from '@/types/domain';

const Wrap = styled.div`
  display: grid;
  grid-template-columns: 1fr 110px;
  align-items: center;
  gap: 12px;
  padding: 18px;
  border-radius: ${({ theme }) => theme.radius.md};
  border: 1px solid ${({ theme }) => theme.colors.border};
  background: rgba(255, 255, 255, 0.03);
  min-height: 160px;
`;

const TextArea = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const Title = styled.div`
  font-size: 0.95rem;
  font-weight: 800;
`;

const Meta = styled.div`
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: 0.88rem;
  line-height: 1.6;
`;

const ChartShell = styled.div`
  position: relative;
  width: 110px;
  height: 110px;
`;

const CenterText = styled.div`
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  font-size: 0.96rem;
  font-weight: 900;
`;

const tooltipStyle = {
  background: 'rgba(8,15,29,0.96)',
  border: '1px solid rgba(148,163,184,0.18)',
  borderRadius: '12px',
  color: '#e2e8f0',
};

export default function SmallTrendDonut({ metric }: { metric: TrendMetric }) {
  const data = [
    { name: '성공', value: metric.success, fill: '#22c55e' },
    { name: '실패', value: metric.failure, fill: '#ef4444' },
  ];

  const badgeTone = metric.rate >= 80 ? 'success' : metric.rate >= 60 ? 'warning' : 'danger';

  return (
    <Wrap>
      <TextArea>
        <Badge tone={badgeTone}>{formatPercent(metric.rate)}</Badge>
        <Title>{metric.title}</Title>
        <Meta>
          성공 {metric.success} · 실패 {metric.failure}
          <br />
          기간 기준 실행 성공률
        </Meta>
      </TextArea>
      <ChartShell>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={data} dataKey="value" innerRadius={28} outerRadius={45} paddingAngle={4} stroke="none" isAnimationActive={false} />
            <Tooltip contentStyle={tooltipStyle} />
          </PieChart>
        </ResponsiveContainer>
        <CenterText>{formatPercent(metric.rate)}</CenterText>
      </ChartShell>
    </Wrap>
  );
}
