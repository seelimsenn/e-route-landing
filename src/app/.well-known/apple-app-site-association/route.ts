import { NextResponse } from 'next/server';
import { APPLE_TEAM_ID, IOS_BUNDLE_ID } from '@/lib/stores';

// iOS Universal Links: uygulama `associatedDomains: ['applinks:eroute.tr']` eklediğinde
// https://eroute.tr/istasyon/<id> bağlantıları doğrudan uygulamada açılır. Uzantısız dosya
// application/json dönmeli; public/ altındaki uzantısız dosya octet-stream döneceği için rota.
// Android karşılığı: public/.well-known/assetlinks.json.
export const dynamic = 'force-static';

export function GET() {
  return NextResponse.json({
    applinks: {
      details: [
        {
          appIDs: [`${APPLE_TEAM_ID}.${IOS_BUNDLE_ID}`],
          components: [{ '/': '/istasyon/*', comment: 'İstasyon paylaşım bağlantıları uygulamada açılır' }],
        },
      ],
    },
  });
}
