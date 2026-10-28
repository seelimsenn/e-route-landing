import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { changePassword, readSession } from '@/lib/admin-auth';
export const runtime = 'nodejs';
export async function PUT(request: Request) { const session = readSession((await cookies()).get('eroute_admin')?.value); const body = await request.json().catch(() => null) as { currentPassword?: string; newPassword?: string } | null; if (!session) return NextResponse.json({ error: 'Oturum gerekli.' }, { status: 401 }); if (!body?.currentPassword || !body.newPassword || body.newPassword.length < 12) return NextResponse.json({ error: 'Yeni parola en az 12 karakter olmalı.' }, { status: 400 }); if (!await changePassword(session.email, body.currentPassword, body.newPassword)) return NextResponse.json({ error: 'Mevcut parola doğrulanamadı.' }, { status: 401 }); return NextResponse.json({ ok: true }); }
