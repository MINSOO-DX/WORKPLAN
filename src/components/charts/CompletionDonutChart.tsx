'use client';

import styled from 'styled-components';
import { Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';

import type { CompletionDonutDatum } from '@/types/domain';

const Shell = styled.div`
  width: 100%;
  height: 320px;
`;

const COLORS = ['#22c55e', '#f59e0b', '#64748b', '#60a5fa', '#a78bfa'];

type TooltipPayload = { name: string; value: number; payload: { fill: string } };

function CustomTooltip({ active, payload }: { active?: boolean; payload?: TooltipPayload[] }) {
  if (!active || !payload?.length) return null;
  const { name, value, payload: { fill } } = payload[0];
  return (
    <div style={{
      background: 'rgba(8,15,29,0.96)',
      border: '1px solid rgba(148,163,184,0.18)',
      borderRadius: 12,
      padding: '8px 14px',
    }}>
      <p style={{ margin: 0, color: '#e2e8f0', fontWeight: 600 }}>{name}</p>
      <p style={{ margin: '4px 0 0', color: fill }}>완료 {value}건</p>
    </div>
  );
}

export default function CompletionDonutChart({ data }: { data: CompletionDonutDatum[] }) {
  return (
    <Shell>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie data={data} dataKey="value" nameKey="department" innerRadius={70} outerRadius={110} paddingAngle={3} isAnimationActive={false}>
            {data.map((entry, index) => (
              <Cell key={entry.department} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Legend />
          <Tooltip content={<CustomTooltip />} />
        </PieChart>
      </ResponsiveContainer>
    </Shell>
  );
}
