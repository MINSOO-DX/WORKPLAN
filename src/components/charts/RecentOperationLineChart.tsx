'use client';

import styled from 'styled-components';
import { CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

import type { OperationLinePoint } from '@/types/domain';

const Shell = styled.div`
  width: 100%;
  height: 320px;
`;

const tooltipStyle = {
  background: 'rgba(8,15,29,0.96)',
  border: '1px solid rgba(148,163,184,0.18)',
  borderRadius: '12px',
  color: '#e2e8f0',
};

export default function RecentOperationLineChart({ data }: { data: OperationLinePoint[] }) {
  return (
    <Shell>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid stroke="rgba(148,163,184,0.12)" strokeDasharray="3 3" />
          <XAxis dataKey="label" stroke="#94a3b8" tickLine={false} axisLine={false} />
          <YAxis stroke="#94a3b8" tickLine={false} axisLine={false} />
          <Tooltip contentStyle={tooltipStyle} />
          <Legend />
          <Line type="monotone" dataKey="관리자" stroke="#f59e0b" strokeWidth={2.5} dot={{ r: 3 }} />
          <Line type="monotone" dataKey="기획팀" stroke="#22c55e" strokeWidth={2.5} dot={{ r: 3 }} />
          <Line type="monotone" dataKey="품질팀" stroke="#60a5fa" strokeWidth={2.5} dot={{ r: 3 }} />
          <Line type="monotone" dataKey="자동화팀" stroke="#a78bfa" strokeWidth={2.5} dot={{ r: 3 }} />
        </LineChart>
      </ResponsiveContainer>
    </Shell>
  );
}
