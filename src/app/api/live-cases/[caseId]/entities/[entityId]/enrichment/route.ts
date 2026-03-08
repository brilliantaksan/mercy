import { NextResponse } from 'next/server';
import { fetchCrustDataEnrichment } from '@/lib/server/crustdata';
import { readEntityEnrichment, readLiveCaseBundle, writeEntityEnrichment } from '@/lib/server/liveCaseStore';

export const dynamic = 'force-dynamic';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ caseId: string; entityId: string }> },
) {
  const { caseId, entityId } = await params;
  const bundle = readLiveCaseBundle(caseId);

  if (!bundle) {
    return NextResponse.json({ error: 'Case not found.' }, { status: 404 });
  }

  const cached = readEntityEnrichment(caseId, entityId);
  if (cached) {
    return NextResponse.json({ enrichment: cached, cached: true });
  }

  const url = new URL(request.url);
  const query = url.searchParams.get('query');
  const companyDomain = url.searchParams.get('companyDomain') ?? undefined;

  if (!query) {
    return NextResponse.json({ error: 'Missing query parameter.' }, { status: 400 });
  }

  try {
    const enrichment = await fetchCrustDataEnrichment({
      entityId,
      query,
      companyDomain,
    });
    writeEntityEnrichment(caseId, enrichment);
    return NextResponse.json({ enrichment, cached: false });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : 'Unable to load enrichment right now.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
