import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

import { getRequestSession } from '@/lib/auth/session';
import { getDepartments, getDxViewData, getUsers } from '@/lib/mock-db';
import type { DxViewFilters } from '@/types/domain';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  // const session = await getRequestSession(request);
  // if (!session) {
  //   return NextResponse.json({ error: '인증이 필요합니다.' }, { status: 401 });
  // }

  const { searchParams } = new URL(request.url);
  const filters: DxViewFilters = {
    departmentId: searchParams.get('departmentId') || undefined,
    taskCode: searchParams.get('taskCode') || undefined,
    ownerId: searchParams.get('ownerId') || undefined,
    status: (searchParams.get('status') as DxViewFilters['status']) || undefined,
    startDate: searchParams.get('startDate') || undefined,
    endDate: searchParams.get('endDate') || undefined,
  };

  const data = getDxViewData(filters);

  return NextResponse.json(
    {
      rows: data.rows,
      summary: data.summary,
      filters,
      departments: getDepartments().map((department) => ({ id: department.id, name: department.name })),
      users: getUsers().map((user) => ({ id: user.id, name: user.name })),
      taskCodes: data.taskCodes,
    },
    {
      headers: { 'Cache-Control': 'no-store' },
    },
  );
}
