import { randomUUID } from 'node:crypto';
import { promises as fs } from 'node:fs';
import path from 'node:path';
import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { readSession } from '@/lib/admin-auth';

export const runtime = 'nodejs';
const types: Record<string, string> = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp', 'image/gif': 'gif' };
const uploadPath = () => process.env.MEDIA_STORE_PATH || path.join(process.cwd(), 'data', 'uploads');
export async function POST(request: Request) {
  if (!readSession((await cookies()).get('eroute_admin')?.value)) return NextResponse.json({ error: 'Oturum gerekli.' }, { status: 401 });
  const form = await request.formData(); const file = form.get('file');
  if (!(file instanceof File) || !types[file.type]) return NextResponse.json({ error: 'PNG, JPG, WebP veya GIF seçin.' }, { status: 400 });
  if (file.size > 8 * 1024 * 1024) return NextResponse.json({ error: 'Görsel 8 MB’den küçük olmalı.' }, { status: 400 });
  const filename = `${randomUUID()}.${types[file.type]}`; const directory = uploadPath();
  await fs.mkdir(directory, { recursive: true }); await fs.writeFile(path.join(directory, filename), Buffer.from(await file.arrayBuffer()), { mode: 0o600 });
  return NextResponse.json({ url: `/api/media/${filename}` });
}
