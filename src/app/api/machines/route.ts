import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

import { getRequestSession } from '@/lib/auth/session';
import { getDepartments, getMachinesView } from '@/lib/mock-db';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  // const session = await getRequestSession(request);
  // if (!session) {
  //   return NextResponse.json({ error: '인증이 필요합니다.' }, { status: 401 });
  // }

  return NextResponse.json(
    {
      rows: getMachinesView(),
      departments: getDepartments().map((department) => ({ id: department.id, name: department.name })),
    },
    {
      headers: { 'Cache-Control': 'no-store' },
    },
  );
}
