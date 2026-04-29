import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

import { getRequestSession } from '@/lib/auth/session';
import { createTaskGroup } from '@/lib/mock-db';
import { isSameOrigin } from '@/lib/security/origin';
import { groupSchema } from '@/lib/validators/task';

export async function POST(request: NextRequest) {
  if (!isSameOrigin(request)) {
    return NextResponse.json({ error: '허용되지 않은 요청입니다.' }, { status: 403 });
  }

  // const session = await getRequestSession(request);
  // if (!session) {
  //   return NextResponse.json({ error: '인증이 필요합니다.' }, { status: 401 });
  // }

  const body = await request.json();
  const parsed = groupSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message || '입력값이 올바르지 않습니다.' }, { status: 400 });
  }

  const row = createTaskGroup(parsed.data);
  return NextResponse.json({ row });
}
