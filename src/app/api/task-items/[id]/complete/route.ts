import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

import { getRequestSession } from '@/lib/auth/session';
import { completeTaskItem } from '@/lib/mock-db';
import { isSameOrigin } from '@/lib/security/origin';

type Context = {
  params: Promise<{ id: string }>;
};

export async function POST(request: NextRequest, { params }: Context) {
  if (!isSameOrigin(request)) {
    return NextResponse.json({ error: '허용되지 않은 요청입니다.' }, { status: 403 });
  }

  // const session = await getRequestSession(request);
  // if (!session) {
  //   return NextResponse.json({ error: '인증이 필요합니다.' }, { status: 401 });
  // }

  const { id } = await params;
  const row = completeTaskItem(id);
  if (!row) {
    return NextResponse.json({ error: '업무를 찾을 수 없습니다.' }, { status: 404 });
  }
  return NextResponse.json({ row });
}
