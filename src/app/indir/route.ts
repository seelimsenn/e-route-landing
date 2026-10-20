import { NextRequest, NextResponse } from 'next/server';
import { getSiteContent } from '@/lib/content';
import { resolveDownloadTarget } from '@/lib/stores';

// QR kodları, sosyal medya profilleri ve basılı materyaller için tek kalıcı adres:
// https://eroute.tr/indir → telefona göre doğru mağaza. Mağaza bağlantıları admin panelinden
// değişir; bu yüzden istek anında okunur (statik üretilmez).
export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

export async function GET(request: NextRequest) {
  const { stores } = await getSiteContent();
  const target = resolveDownloadTarget(request.headers.get('user-agent'), stores);
  // Site içi hedefler göreli Location ile döner: sunucu Docker'da bir proxy arkasında,
  // isteğin Host'undan kurulan mutlak adres iç adrese (0.0.0.0:3000) işaret edebilir.
  return new NextResponse(null, { status: 302, headers: { Location: target, 'Cache-Control': 'no-store' } });
}
