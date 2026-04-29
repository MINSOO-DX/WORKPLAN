import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

import { getRequestSession } from '@/lib/auth/session';
import { getDepartments, getTaskGroupsView, getUsers } from '@/lib/mock-db';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  // const session = await getRequestSession(request);
  // if (!session) {
  //   return NextResponse.json({ error: '인증이 필요합니다.' }, { status: 401 });
  // }

  return NextResponse.json(
    {
      groups: getTaskGroupsView(),
      users: getUsers().map((user) => ({ id: user.id, name: user.name })),
      departments: getDepartments().map((department) => ({ id: department.id, name: department.name })),
      // currentUser: session.user,
      currentUser: { id: 'u1', username: 'dxadmin', name: '관리자', role: '관리자', departmentId: 'dep-admin' },
    },
    {
      headers: { 'Cache-Control': 'no-store' },
    },
  );
}
