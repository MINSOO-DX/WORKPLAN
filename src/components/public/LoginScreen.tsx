'use client';

import { useSearchParams } from 'next/navigation';
import styled from 'styled-components';

import { LoginForm } from '@/components/auth/LoginForm';
import { Card } from '@/components/common/Card';

const Shell = styled.main`
  min-height: 100vh;
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(420px, 520px);
  align-items: stretch;
  gap: 24px;
  padding: 24px;

  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    grid-template-columns: 1fr;
  }
`;

const Hero = styled(Card)`
  padding: 40px;
  background:
    radial-gradient(circle at 20% 20%, rgba(59,130,246,0.28) 0%, transparent 28%),
    radial-gradient(circle at 80% 10%, rgba(236,72,153,0.18) 0%, transparent 22%),
    linear-gradient(180deg, rgba(9,17,32,0.96) 0%, rgba(7,17,31,0.96) 100%);
  position: relative;
  overflow: hidden;
`;

const Title = styled.h1`
  margin: 0;
  font-size: clamp(2.4rem, 4vw, 4rem);
  line-height: 1.06;
  letter-spacing: -0.06em;
`;

const Description = styled.p`
  max-width: 680px;
  color: ${({ theme }) => theme.colors.textMuted};
  line-height: 1.75;
  margin-top: 16px;
`;

const MonitorPanel = styled.div`
  position: absolute;
  left: 40px;
  right: 40px;
  bottom: 40px;
  display: grid;
  grid-template-columns: 1.2fr 0.8fr;
  gap: 16px;

  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    position: relative;
    left: auto;
    right: auto;
    bottom: auto;
    margin-top: 32px;
    grid-template-columns: 1fr;
  }
`;

const MiniPanel = styled(Card)`
  padding: 18px;
  background: rgba(10,22,40,0.76);
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
`;

const Stat = styled.div`
  padding: 14px;
  border-radius: ${({ theme }) => theme.radius.md};
  border: 1px solid ${({ theme }) => theme.colors.border};
  background: rgba(255,255,255,0.04);
`;

export function LoginScreen() {
  const searchParams = useSearchParams();
  const redirectTo = searchParams.get('redirect') || '/main';

  return (
    <Shell>
      <Hero>
        <div style={{ color: '#38bdf8', fontWeight: 800, marginBottom: 16 }}>DX BOARD · CSR Login</div>
        <Title>Log In</Title>
        <Description>
          로그인 이후 화면은 모두 브라우저에서 렌더링됩니다. 사이드바, 모니터 영역, 차트, 업무 그룹 관리,
          부문별 모니터링, DX VIEW까지 운영자 관점에서 바로 쓸 수 있는 고가시성 인터페이스로 구성했습니다.
        </Description>

        <MonitorPanel>
          <MiniPanel>
            <div style={{ fontWeight: 800, marginBottom: 14 }}>업무 모니터링 Preview</div>
            <Grid>
              <Stat><div style={{ color: '#94a3b8' }}>Daily</div><strong>84.6%</strong></Stat>
              <Stat><div style={{ color: '#94a3b8' }}>Weekly</div><strong>87.5%</strong></Stat>
              <Stat><div style={{ color: '#94a3b8' }}>Monthly</div><strong>63.6%</strong></Stat>
              <Stat><div style={{ color: '#94a3b8' }}>Yearly</div><strong>63.6%</strong></Stat>
            </Grid>
          </MiniPanel>
          <MiniPanel>
            <div style={{ fontWeight: 800, marginBottom: 14 }}>실시간 운영 요약</div>
            <div style={{ display: 'grid', gap: 12 }}>
              <Stat><div style={{ color: '#94a3b8' }}>성공한 과제</div><strong>12건</strong></Stat>
              <Stat><div style={{ color: '#94a3b8' }}>실행 중</div><strong>3건</strong></Stat>
            </div>
          </MiniPanel>
        </MonitorPanel>
      </Hero>

      <div style={{ display: 'grid', placeItems: 'center' }}>
        <LoginForm redirectTo={redirectTo} />
      </div>
    </Shell>
  );
}
