import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

import { attachSessionCookie, createSessionToken } from '@/lib/auth/session';
import { authenticate } from '@/lib/mock-db';
import { applyRateLimit } from '@/lib/security/rate-limit';
import { isSameOrigin } from '@/lib/security/origin';
import { loginSchema } from '@/lib/validators/auth';

export async function POST(request: NextRequest) {
  if (!isSameOrigin(request)) {
    return NextResponse.json({ error: '허용되지 않은 요청입니다.' }, { status: 403 });
  }

  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'local';
  const limiter = applyRateLimit(`login:${ip}`, 10, 5 * 60 * 1000);
  if (!limiter.ok) {
    return NextResponse.json({ error: '로그인 시도가 너무 많습니다. 잠시 후 다시 시도해주세요.' }, { status: 429 });
  }

  const body = await request.json();
  const parsed = loginSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message || '입력값을 확인해주세요.' }, { status: 400 });
  }

  const user = authenticate(parsed.data.username, parsed.data.password);
  if (!user) {
    return NextResponse.json({ error: '아이디 또는 비밀번호가 올바르지 않습니다.' }, { status: 401 });
  }

  const token = await createSessionToken(user);
  const response = NextResponse.json({ ok: true, user });
  attachSessionCookie(response, token);
  return response;
}
