import { NextResponse } from 'next/server';
import { authenticate, isAllowedAdmin, isAdminConfigured, signSession } from '@/lib/admin-auth';

export const runtime = 'nodejs';
export async function POST(request: Request) {
  const body = await request.json().catch(() => null) as { email?: string; password?: string } | null;
  const email = body?.email?.trim().toLowerCase() || '';
  if (!isAdminConfigured()) return NextResponse.json({ error: 'Yönetici ortam değişkenleri yapılandırılmamış.' }, { status: 503 });
  if (!isAllowedAdmin(email) || !body?.password || !await authenticate(email, body.password)) return NextResponse.json({ error: 'E-posta veya parola geçersiz.' }, { status: 401 });
  const response = NextResponse.json({ email });
  response.cookies.set('eroute_admin', signSession(email), { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'strict', path: '/', maxAge: 60 * 60 * 12 });
  return response;
}
