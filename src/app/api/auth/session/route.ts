import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

import { getRequestSession } from '@/lib/auth/session';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  // const session = await getRequestSession(request);
  // if (!session) {
  //   return NextResponse.json({ error: '인증이 필요합니다.' }, { status: 401 });
  // }
  // return NextResponse.json({ user: session.user }, { headers: { 'Cache-Control': 'no-store' } });

  const mockUser = { id: 'u1', username: 'dxadmin', name: '관리자', role: '관리자', departmentId: 'dep-admin' };
  return NextResponse.json({ user: mockUser }, { headers: { 'Cache-Control': 'no-store' } });
}
