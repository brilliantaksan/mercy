import { NextResponse } from 'next/server';
import { hasBlaxelConfig } from '@/lib/server/blaxel';
import { hasCrustDataConfig } from '@/lib/server/crustdata';
import { readLiveCaseBundle } from '@/lib/server/liveCaseStore';

export const dynamic = 'force-dynamic';

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ caseId: string }> },
) {
  const { caseId } = await params;
  const bundle = readLiveCaseBundle(caseId);

  if (!bundle) {
    return NextResponse.json({ error: 'Case not found.' }, { status: 404 });
  }

  const providerBadges = new Set(bundle.liveMeta.providerBadges);
  if (hasBlaxelConfig()) {
    providerBadges.add('blaxel');
  }
  if (hasCrustDataConfig()) {
    providerBadges.add('crustdata');
  }

  return NextResponse.json({
    bundle: {
      ...bundle,
      liveMeta: {
        ...bundle.liveMeta,
        providerBadges: Array.from(providerBadges),
      },
    },
  });
}
