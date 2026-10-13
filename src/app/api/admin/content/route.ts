import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { getSiteContent, saveSiteContent } from '@/lib/content';
import { readSession } from '@/lib/admin-auth';
export const runtime = 'nodejs';
function authorized() { return readSession(cookies().get('eroute_admin')?.value); }
export async function GET() { if (!authorized()) return NextResponse.json({ error: 'Oturum gerekli.' }, { status: 401 }); return NextResponse.json(await getSiteContent()); }
export async function PUT(request: Request) { if (!authorized()) return NextResponse.json({ error: 'Oturum gerekli.' }, { status: 401 }); try { return NextResponse.json(await saveSiteContent(await request.json())); } catch { return NextResponse.json({ error: 'İçerik doğrulanamadı. Zorunlu alanları kontrol edin.' }, { status: 400 }); } }
