import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

import { getRequestSession } from '@/lib/auth/session';
import { getDepartments, getTaskDetailData, getUsers } from '@/lib/mock-db';
import { getDateInputForTimeZone } from '@/lib/utils/timezone';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  // const session = await getRequestSession(request);
  // if (!session) {
  //   return NextResponse.json({ error: '인증이 필요합니다.' }, { status: 401 });
  // }

  const { searchParams } = new URL(request.url);
  const today = getDateInputForTimeZone();
  const filters = {
    startDate: searchParams.get('startDate') || today,
    endDate: searchParams.get('endDate') || today,
    departmentId: searchParams.get('departmentId') || undefined,
    ownerId: searchParams.get('ownerId') || undefined,
    period: searchParams.get('period') || undefined,
  };

  const data = getTaskDetailData(filters);

  return NextResponse.json(
    {
      rows: data.rows,
      totalCount: data.totalCount,
      filters,
      departments: getDepartments().map((department) => ({ id: department.id, name: department.name })),
      users: getUsers().map((user) => ({ id: user.id, name: user.name })),
    },
    {
      headers: { 'Cache-Control': 'no-store' },
    },
  );
}
