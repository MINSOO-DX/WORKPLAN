'use client';

import styled from 'styled-components';
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

import type { PerformanceBarPoint } from '@/types/domain';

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

export default function DepartmentPerformanceBarChart({ data }: { data: PerformanceBarPoint[] }) {
  return (
    <Shell>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <CartesianGrid stroke="rgba(148,163,184,0.12)" strokeDasharray="3 3" />
          <XAxis dataKey="department" stroke="#94a3b8" tickLine={false} axisLine={false} />
          <YAxis stroke="#94a3b8" tickLine={false} axisLine={false} />
          <Tooltip contentStyle={tooltipStyle} />
          <Legend />
          <Bar dataKey="planned" fill="#3b82f6" radius={[8, 8, 0, 0]} />
          <Bar dataKey="completed" fill="#22c55e" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </Shell>
  );
}
