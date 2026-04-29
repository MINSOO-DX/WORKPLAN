'use client';

import styled from 'styled-components';
import { Bar, CartesianGrid, ComposedChart, Legend, Line, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

import type { RecentSubjectPoint } from '@/types/domain';

const Shell = styled.div`
  width: 100%;
  height: 340px;
`;

const tooltipStyle = {
  background: 'rgba(8,15,29,0.96)',
  border: '1px solid rgba(148,163,184,0.18)',
  borderRadius: '12px',
  color: '#e2e8f0',
};

export default function RecentSubjectComposedChart({ data }: { data: RecentSubjectPoint[] }) {
  return (
    <Shell>
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart data={data}>
          <CartesianGrid stroke="rgba(148,163,184,0.12)" strokeDasharray="3 3" />
          <XAxis dataKey="label" stroke="#94a3b8" tickLine={false} axisLine={false} />
          <YAxis yAxisId="left" stroke="#94a3b8" tickLine={false} axisLine={false} />
          <YAxis yAxisId="right" orientation="right" stroke="#94a3b8" tickLine={false} axisLine={false} />
          <Tooltip contentStyle={tooltipStyle} />
          <Legend />
          <Bar yAxisId="right" dataKey="duration" fill="#f59e0b" radius={[8, 8, 0, 0]} name="실행시간(분)" />
          <Line yAxisId="left" type="monotone" dataKey="success" stroke="#22c55e" strokeWidth={3} dot={{ r: 3 }} name="성공" />
          <Line yAxisId="left" type="monotone" dataKey="failure" stroke="#ef4444" strokeWidth={3} dot={{ r: 3 }} name="실패" />
        </ComposedChart>
      </ResponsiveContainer>
    </Shell>
  );
}
