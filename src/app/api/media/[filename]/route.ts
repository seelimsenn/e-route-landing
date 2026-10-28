import { promises as fs } from 'node:fs';
import path from 'node:path';
import { NextResponse } from 'next/server';
export const runtime = 'nodejs';
const extensions: Record<string, string> = { jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', webp: 'image/webp', gif: 'image/gif' };
const uploadPath = () => process.env.MEDIA_STORE_PATH || path.join(process.cwd(), 'data', 'uploads');
export async function GET(_: Request, props: { params: Promise<{ filename: string }> }) {
  const params = await props.params;
  const extension = params.filename.split('.').pop()?.toLowerCase() || ''; if (!/^[a-f0-9-]+\.(jpg|jpeg|png|webp|gif)$/.test(params.filename) || !extensions[extension]) return new NextResponse(null, { status: 404 });
  try { const body = await fs.readFile(path.join(uploadPath(), params.filename)); return new NextResponse(body, { headers: { 'Content-Type': extensions[extension], 'Cache-Control': 'public, max-age=31536000, immutable' } }); } catch { return new NextResponse(null, { status: 404 }); }
}
