import styled, { keyframes } from 'styled-components';

const shimmer = keyframes`
  0% { background-position: -200% 0; }
  100% { background-position: 200% 0; }
`;

const Shell = styled.div`
  height: 100%;
  min-height: 220px;
  border-radius: ${({ theme }) => theme.radius.md};
  background: linear-gradient(90deg, rgba(148, 163, 184, 0.08) 25%, rgba(148, 163, 184, 0.18) 50%, rgba(148, 163, 184, 0.08) 75%);
  background-size: 200% 100%;
  animation: ${shimmer} 1.8s linear infinite;
`;

export function ChartPlaceholder({ minHeight = 220 }: { minHeight?: number }) {
  return <Shell style={{ minHeight }} aria-hidden="true" />;
}
