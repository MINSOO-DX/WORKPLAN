'use client';

import type { ReactNode } from 'react';
import styled from 'styled-components';

import { Button } from '@/components/common/Button';
import { Card } from '@/components/common/Card';

const Panel = styled(Card)`
  min-height: 100vh;
  padding: 32px;
  display: grid;
  place-items: center;
`;

const Content = styled.div`
  width: min(560px, 100%);
  display: grid;
  gap: 12px;
  text-align: center;
`;

const Title = styled.h2`
  margin: 0;
  font-size: 1.3rem;
  letter-spacing: -0.03em;
`;

const Description = styled.p`
  margin: 0;
  color: ${({ theme }) => theme.colors.textMuted};
  line-height: 1.7;
`;

const Actions = styled.div`
  display: flex;
  gap: 12px;
  justify-content: center;
  margin-top: 8px;
`;

export function PageLoadingState({
  title = '데이터를 불러오는 중입니다.',
  description = '차트와 테이블을 준비하고 있습니다.',
}: {
  title?: string;
  description?: string;
}) {
  return (
    <Panel>
      <Content>
        <Title>{title}</Title>
        <Description>{description}</Description>
      </Content>
    </Panel>
  );
}

export function PageErrorState({
  title = '화면 데이터를 불러오지 못했습니다.',
  message,
  onRetry,
  actions,
}: {
  title?: string;
  message: string;
  onRetry?: () => void;
  actions?: ReactNode;
}) {
  return (
    <Panel>
      <Content>
        <Title>{title}</Title>
        <Description>{message}</Description>
        <Actions>
          {onRetry ? <Button onClick={onRetry}>다시 시도</Button> : null}
          {actions}
        </Actions>
      </Content>
    </Panel>
  );
}
