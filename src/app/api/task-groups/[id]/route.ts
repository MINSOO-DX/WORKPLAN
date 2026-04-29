import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

import { getRequestSession } from '@/lib/auth/session';
import { deleteTaskGroup, updateTaskGroup } from '@/lib/mock-db';
import { isSameOrigin } from '@/lib/security/origin';
import { groupSchema } from '@/lib/validators/task';

type Context = {
  params: Promise<{ id: string }>;
};

export async function PATCH(request: NextRequest, { params }: Context) {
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
  const { id } = await params;
  const row = updateTaskGroup(id, parsed.data);
  if (!row) {
    return NextResponse.json({ error: '업무 그룹을 찾을 수 없습니다.' }, { status: 404 });
  }
  return NextResponse.json({ row });
}

export async function DELETE(request: NextRequest, { params }: Context) {
  if (!isSameOrigin(request)) {
    return NextResponse.json({ error: '허용되지 않은 요청입니다.' }, { status: 403 });
  }
  // const session = await getRequestSession(request);
  // if (!session) {
  //   return NextResponse.json({ error: '인증이 필요합니다.' }, { status: 401 });
  // }
  const { id } = await params;
  deleteTaskGroup(id);
  return NextResponse.json({ ok: true });
}
