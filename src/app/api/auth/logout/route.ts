import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

import { clearSessionCookie } from '@/lib/auth/session';
import { isSameOrigin } from '@/lib/security/origin';

export async function POST(request: NextRequest) {
  if (!isSameOrigin(request)) {
    return NextResponse.json({ error: '허용되지 않은 요청입니다.' }, { status: 403 });
  }
  const response = NextResponse.json({ ok: true });
  clearSessionCookie(response);
  return response;
}
