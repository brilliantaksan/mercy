import { NextResponse } from 'next/server';
import { runBlaxelCaseAnalysis } from '@/lib/server/blaxel';
import { patchLiveCaseMeta, readLiveCaseBundle, writeLiveCaseBundle } from '@/lib/server/liveCaseStore';

export const dynamic = 'force-dynamic';

export async function POST(
  _request: Request,
  { params }: { params: Promise<{ caseId: string }> },
) {
  const { caseId } = await params;
  const existing = readLiveCaseBundle(caseId);

  if (!existing) {
    return NextResponse.json({ error: 'Case not found.' }, { status: 404 });
  }

  patchLiveCaseMeta(caseId, {
    status: 'running',
    note: 'Mercy is preparing the latest analysis bundle.',
  });

  try {
    const bundle = await runBlaxelCaseAnalysis(existing);
    writeLiveCaseBundle(bundle);
    return NextResponse.json({ bundle });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unable to process the case.';
    const failed = patchLiveCaseMeta(caseId, {
      status: 'failed',
      note: message,
    });

    return NextResponse.json(
      {
        error: message,
        bundle: failed,
      },
      { status: 500 },
    );
  }
}
