import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

import { getRequestSession } from '@/lib/auth/session';
import { getDxLogDetail } from '@/lib/mock-db';

export const dynamic = 'force-dynamic';

type Context = {
  params: Promise<{ taskId: string }>;
};

export async function GET(request: NextRequest, { params }: Context) {
  // const session = await getRequestSession(request);
  // if (!session) {
  //   return NextResponse.json({ error: '인증이 필요합니다.' }, { status: 401 });
  // }

  const { taskId } = await params;
  const detail = getDxLogDetail(taskId);
  if (!detail) {
    return NextResponse.json({ error: '실행 로그를 찾을 수 없습니다.' }, { status: 404 });
  }

  return NextResponse.json(detail, {
    headers: { 'Cache-Control': 'no-store' },
  });
}
