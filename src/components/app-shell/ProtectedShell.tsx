'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { LayoutDashboard, MonitorDot, ClipboardList, Blocks, ChartColumnIncreasing, Users, Settings, Menu, LogOut, ChevronRight, ChevronLeft, ArrowLeftRight, PanelLeftClose, PanelLeftOpen } from 'lucide-react';
import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';
import styled, { css } from 'styled-components';

import type { SessionUser } from '@/types/domain';

const Frame = styled.div<{ $sidebarCollapsed?: boolean }>`
  min-height: 100vh;
  display: grid;
  grid-template-columns: ${({ $sidebarCollapsed }) => $sidebarCollapsed ? '68px' : '280px'} minmax(0, 1fr);
  gap: 24px;
  padding: 24px;
  transition: grid-template-columns 220ms ease;

  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    grid-template-columns: 1fr;
    padding: 16px;
  }
`;

const Sidebar = styled.aside<{ $collapsed?: boolean; $desktopCollapsed?: boolean }>`
  position: sticky;
  top: 24px;
  align-self: start;
  height: calc(100vh - 48px);
  border-radius: ${({ theme }) => theme.radius.xl};
  border: 1px solid ${({ theme }) => theme.colors.border};
  background: linear-gradient(180deg, rgba(10, 22, 40, 0.96) 0%, rgba(7, 17, 31, 0.92) 100%);
  box-shadow: ${({ theme }) => theme.colors.shadow};
  padding: ${({ $desktopCollapsed }) => $desktopCollapsed ? '22px 12px' : '22px'};
  overflow: hidden;
  display: flex;
  flex-direction: column;
  transition: padding 220ms ease;

  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    position: fixed;
    z-index: 40;
    left: 16px;
    top: 16px;
    bottom: 16px;
    width: min(320px, calc(100vw - 32px));
    padding: 22px;
    overflow: auto;
    transform: translateX(${({ $collapsed }) => ($collapsed ? '-120%' : '0')});
    transition: transform 180ms ease;
  }
`;

const Backdrop = styled.button<{ $visible: boolean }>`
  display: none;

  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    ${({ $visible }) =>
      $visible
        ? css`
            display: block;
            position: fixed;
            inset: 0;
            border: 0;
            background: rgba(2, 6, 23, 0.42);
            backdrop-filter: blur(4px);
            z-index: 30;
          `
        : css`
            display: none;
          `}
  }
`;

const Main = styled.main`
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const TopBar = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 18px 22px;
  border-radius: ${({ theme }) => theme.radius.lg};
  border: 1px solid ${({ theme }) => theme.colors.border};
  background: rgba(10, 22, 40, 0.72);
  backdrop-filter: blur(16px);
`;

const TopLeft = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;
`;

const MobileMenuButton = styled.button`
  display: none;
  width: 42px;
  height: 42px;
  align-items: center;
  justify-content: center;
  border-radius: 14px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  background: rgba(255, 255, 255, 0.04);
  color: ${({ theme }) => theme.colors.text};

  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    display: inline-flex;
  }
`;

const TopTitleWrap = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

const Breadcrumbs = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: 0.88rem;
`;

const PageTitle = styled.h1`
  margin: 0;
  font-size: 1.35rem;
  letter-spacing: -0.03em;
`;

const TopActions = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
  justify-content: flex-end;
`;

const IconGhost = styled.button`
  width: 42px;
  height: 42px;
  border-radius: 14px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  background: rgba(255, 255, 255, 0.04);
  color: ${({ theme }) => theme.colors.text};
  display: inline-flex;
  align-items: center;
  justify-content: center;
`;

const SwitchLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  min-height: 42px;
  padding: 0 14px;
  border-radius: 14px;
  border: 1px solid rgba(59, 130, 246, 0.24);
  background: rgba(59, 130, 246, 0.14);
  color: ${({ theme }) => theme.colors.info};
  font-weight: 700;
`;

const UserCard = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px;
  border-radius: ${({ theme }) => theme.radius.md};
  border: 1px solid ${({ theme }) => theme.colors.border};
  background: rgba(255, 255, 255, 0.04);
  margin-bottom: 20px;
`;

const UserAvatar = styled.div`
  width: 44px;
  height: 44px;
  border-radius: 16px;
  background: ${({ theme }) => theme.gradients.brand};
  display: grid;
  place-items: center;
  font-weight: 800;
`;

const SmallText = styled.div`
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: 0.84rem;
`;

const SectionTitle = styled.div`
  margin: 22px 0 10px;
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: 0.78rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.08em;
`;

const Nav = styled.nav``;

const NavList = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 8px;
  list-style: none;
  margin: 0;
  padding: 0;
`;

const NavLink = styled(Link)<{ $active: boolean; $iconOnly?: boolean }>`
  display: flex;
  align-items: center;
  gap: 12px;
  min-height: 44px;
  padding: 0 14px;
  border-radius: 16px;
  border: 1px solid transparent;
  color: ${({ theme }) => theme.colors.textSoft};
  transition: 160ms ease;
  white-space: nowrap;
  overflow: hidden;

  ${({ $iconOnly }) =>
    $iconOnly &&
    css`
      justify-content: center;
      padding: 0;
      min-width: 44px;
    `}

  ${({ theme, $active }) =>
    $active
      ? css`
          background: rgba(74, 127, 193, 0.16);
          border-color: rgba(74, 127, 193, 0.28);
          color: ${theme.colors.text};
          box-shadow: inset 0 0 0 1px rgba(255,255,255,0.04);
        `
      : css`
          &:hover {
            background: rgba(255, 255, 255, 0.04);
            border-color: ${theme.colors.border};
          }
        `}
`;

const CollapseButton = styled.button`
  width: 32px;
  height: 32px;
  border-radius: 10px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  background: rgba(255, 255, 255, 0.04);
  color: ${({ theme }) => theme.colors.textMuted};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;

  &:hover {
    background: rgba(255, 255, 255, 0.08);
    color: ${({ theme }) => theme.colors.text};
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    display: none;
  }
`;

const Logo = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 26px;
`;

const LogoMark = styled.div`
  width: 44px;
  height: 44px;
  border-radius: 16px;
  background: ${({ theme }) => theme.gradients.brand};
  box-shadow: ${({ theme }) => theme.shadows.soft};
`;

const LogoTitle = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

const Brand = styled.strong`
  font-size: 1rem;
`;

const Content = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

type NavItem = {
  href: string;
  label: string;
  icon: typeof LayoutDashboard;
};

const dashboardNav: NavItem[] = [
  { href: '/dashboard', label: 'Home', icon: LayoutDashboard },
  { href: '/dx-view', label: 'DX VIEW', icon: MonitorDot },
  { href: '/users', label: '사용자명 관리', icon: Users },
];

const workplanNav: NavItem[] = [
  { href: '/main', label: '업무 모니터링', icon: LayoutDashboard },
  { href: '/task-main', label: '내 업무', icon: ClipboardList },
  { href: '/task', label: '업무 그룹 관리', icon: Blocks },
  { href: '/task-detail', label: '부문별 모니터링', icon: ChartColumnIncreasing },
];

const pageMeta: Record<string, { title: string; crumbs: string[] }> = {
  '/dashboard': { title: 'DX Dashboard', crumbs: ['Dashboard', 'Home'] },
  '/dx-view': { title: 'DX VIEW', crumbs: ['Dashboard', 'DX VIEW'] },
  '/users': { title: '사용자명 관리', crumbs: ['Dashboard', 'USERS', '사용자명 관리'] },
  '/main': { title: '업무 모니터링', crumbs: ['Workplan', 'Main'] },
  '/task-main': { title: '내 업무', crumbs: ['Workplan', 'TaskMain'] },
  '/task': { title: '업무 그룹 관리', crumbs: ['Workplan', 'Task'] },
  '/task-detail': { title: '부문별 모니터링', crumbs: ['Workplan', 'TaskDetail'] },
};

const ProtectedUserContext = createContext<SessionUser | null>(null);

export function useProtectedUser() {
  const user = useContext(ProtectedUserContext);
  if (!user) {
    throw new Error('Protected user context is not available.');
  }
  return user;
}

function isActive(pathname: string, href: string) {
  if (href === '/dashboard' || href === '/main') {
    return pathname === href;
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function ProtectedShell({ user, children }: { user: SessionUser; children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const meta = useMemo(() => {
    if (pathname.startsWith('/users'))  return { title: '사용자명 관리', crumbs: ['Dashboard', 'USERS', '상세'] };
    if (pathname.startsWith('/dx-view/')) return { title: '실행 로그 상세', crumbs: ['Dashboard', 'DX VIEW', '상세'] };
    return pageMeta[pathname] || { title: 'DX Monitoring', crumbs: ['Home'] };
  }, [pathname]);

  const switchTarget = pathname.startsWith('/dashboard') || pathname.startsWith('/dx-view') || pathname.startsWith('/users')  ? '/main' : '/dashboard';
  const switchLabel = switchTarget === '/main' ? '워크플랜으로 전환' : '대시보드로 전환';

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/login');
    router.refresh();
  };

  return (
    <ProtectedUserContext.Provider value={user}>
      <Backdrop $visible={menuOpen} onClick={() => setMenuOpen(false)} aria-label="메뉴 닫기" />
      <Frame $sidebarCollapsed={sidebarCollapsed}>
        <Sidebar $collapsed={!menuOpen} $desktopCollapsed={sidebarCollapsed}>
          <Logo href="/main" style={{ justifyContent: sidebarCollapsed ? 'center' : undefined }}>
            <LogoMark />
            {!sidebarCollapsed && (
              <LogoTitle>
                <Brand>DX BOARD</Brand>
                <SmallText>Monitoring & Workplan</SmallText>
              </LogoTitle>
            )}
          </Logo>

          {!sidebarCollapsed && (
            <UserCard>
              <UserAvatar>{user.name.slice(0, 1)}</UserAvatar>
              <div>
                <div style={{ fontWeight: 800 }}>{user.name}</div>
                <SmallText>{user.username} · {user.role}</SmallText>
              </div>
            </UserCard>
          )}

          {!sidebarCollapsed && <SectionTitle>Dashboard</SectionTitle>}
          <Nav aria-label="대시보드 메뉴">
            <NavList>
              {dashboardNav.map(({ href, label, icon: Icon }) => (
                <li key={href}>
                  <NavLink href={href} $active={isActive(pathname, href)} $iconOnly={sidebarCollapsed} onClick={() => setMenuOpen(false)} title={sidebarCollapsed ? label : undefined}>
                    <Icon size={18} />
                    {!sidebarCollapsed && <span>{label}</span>}
                  </NavLink>
                </li>
              ))}
            </NavList>
          </Nav>

          {!sidebarCollapsed && <SectionTitle>Workplan</SectionTitle>}
          {sidebarCollapsed && <div style={{ height: 12 }} />}
          <Nav aria-label="워크플랜 메뉴">
            <NavList>
              {workplanNav.map(({ href, label, icon: Icon }) => (
                <li key={href}>
                  <NavLink href={href} $active={isActive(pathname, href)} $iconOnly={sidebarCollapsed} onClick={() => setMenuOpen(false)} title={sidebarCollapsed ? label : undefined}>
                    <Icon size={18} />
                    {!sidebarCollapsed && <span>{label}</span>}
                  </NavLink>
                </li>
              ))}
            </NavList>
          </Nav>

          <div style={{ marginTop: 'auto', paddingTop: 16, display: 'flex', justifyContent: sidebarCollapsed ? 'center' : 'flex-end' }}>
            <CollapseButton
              onClick={() => setSidebarCollapsed((v) => !v)}
              aria-label={sidebarCollapsed ? '사이드바 펼치기' : '사이드바 접기'}
            >
              {sidebarCollapsed ? <PanelLeftOpen size={15} /> : <PanelLeftClose size={15} />}
            </CollapseButton>
          </div>
        </Sidebar>

        <Main>
          <TopBar>
            <TopLeft>
              <MobileMenuButton onClick={() => setMenuOpen((prev) => !prev)} aria-label="메뉴 열기">
                <Menu size={20} />
              </MobileMenuButton>
              <TopTitleWrap>
                <Breadcrumbs>
                  {meta.crumbs.map((crumb, index) => (
                    <span key={`${crumb}-${index}`} style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                      {index > 0 ? <ChevronRight size={14} /> : null}
                      {crumb}
                    </span>
                  ))}
                </Breadcrumbs>
                <PageTitle>{meta.title}</PageTitle>
              </TopTitleWrap>
            </TopLeft>

            <TopActions>
              <SwitchLink href={switchTarget}>
                <ArrowLeftRight size={16} />
                {switchLabel}
              </SwitchLink>
              <IconGhost aria-label="설정">
                <Settings size={18} />
              </IconGhost>
              <IconGhost aria-label="로그아웃" onClick={handleLogout}>
                <LogOut size={18} />
              </IconGhost>
            </TopActions>
          </TopBar>

          <Content>{children}</Content>
        </Main>
      </Frame>
    </ProtectedUserContext.Provider>
  );
}
