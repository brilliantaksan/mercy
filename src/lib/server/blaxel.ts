import { localizeText, type LiveCaseBundle } from '@/lib/liveCases';

function getBlaxelProcessorUrl(): string | null {
  const explicitUrl = process.env.BLAXEL_PROCESSOR_URL;
  if (explicitUrl) {
    return explicitUrl;
  }

  const workspace = process.env.BLAXEL_WORKSPACE;
  const agent = process.env.BLAXEL_AGENT;
  const environment = process.env.BLAXEL_ENVIRONMENT;

  if (!workspace || !agent) {
    return null;
  }

  const url = new URL(`https://run.blaxel.ai/${workspace}/agents/${agent}`);
  if (environment) {
    url.searchParams.set('environment', environment);
  }
  return url.toString();
}

function buildBlaxelHeaders(): HeadersInit {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  };

  const apiKey = process.env.BLAXEL_API_KEY;
  const workspace = process.env.BLAXEL_WORKSPACE;

  if (apiKey) {
    headers.Authorization = `Bearer ${apiKey}`;
    headers['X-Blaxel-Authorization'] = `Bearer ${apiKey}`;
  }

  if (workspace) {
    headers['X-Blaxel-Workspace'] = workspace;
  }

  return headers;
}

export function hasBlaxelConfig(): boolean {
  return Boolean(getBlaxelProcessorUrl());
}

function addProcessActivity(bundle: LiveCaseBundle, label: string, detail: string): LiveCaseBundle {
  return {
    ...bundle,
    caseData: {
      ...bundle.caseData,
      activity: [
        {
          id: `act-${Date.now()}`,
          time: new Date().toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit',
            hour12: false,
          }),
          label: localizeText(label, label),
          detail: localizeText(detail, detail),
        },
        ...bundle.caseData.activity,
      ],
    },
  };
}

function buildPreviewBundle(bundle: LiveCaseBundle): LiveCaseBundle {
  const runId = `local-preview-${Date.now()}`;
  const updated = addProcessActivity(
    bundle,
    'Preview analysis prepared',
    'Local preview bundle generated. Configure Blaxel credentials to switch to isolated processing.',
  );

  return {
    ...updated,
    liveMeta: {
      ...updated.liveMeta,
      status: 'ready',
      source: 'mock',
      providerBadges: [],
      lastRunId: runId,
      updatedAt: new Date().toISOString(),
      note: 'Preview mode only. Set BLAXEL_PROCESSOR_URL or BLAXEL_WORKSPACE/BLAXEL_AGENT to enable live processing.',
    },
  };
}

function normalizeLiveBundle(baseBundle: LiveCaseBundle, payload: unknown): LiveCaseBundle {
  const record = typeof payload === 'object' && payload !== null ? (payload as Record<string, unknown>) : null;
  const outputs =
    typeof record?.outputs === 'object' && record.outputs !== null
      ? (record.outputs as Record<string, unknown>)
      : null;
  const candidate =
    (record?.bundle as LiveCaseBundle | undefined) ??
    (outputs?.bundle as LiveCaseBundle | undefined) ??
    (record?.output as LiveCaseBundle | undefined) ??
    (record as LiveCaseBundle | null) ??
    null;

  if (!candidate?.caseData || !candidate.liveMeta) {
    const updated = addProcessActivity(
      baseBundle,
      'Blaxel run completed',
      'Blaxel returned successfully. Mercy stored the latest analysis envelope for this case.',
    );
    return {
      ...updated,
      liveMeta: {
        ...updated.liveMeta,
        status: 'ready',
        source: 'blaxel',
        providerBadges: ['blaxel'],
        lastRunId:
          typeof record?.runId === 'string'
            ? record.runId
            : typeof outputs?.runId === 'string'
              ? outputs.runId
            : `blaxel-${Date.now()}`,
        updatedAt: new Date().toISOString(),
        note:
          typeof record?.message === 'string'
            ? record.message
            : typeof outputs?.message === 'string'
              ? outputs.message
            : 'Processed in an isolated Blaxel runtime.',
      },
    };
  }

  return {
    ...candidate,
    liveMeta: {
      ...candidate.liveMeta,
      status: 'ready',
      source: 'blaxel',
      providerBadges: Array.from(new Set([...(candidate.liveMeta.providerBadges ?? []), 'blaxel'])),
      updatedAt: new Date().toISOString(),
      note: candidate.liveMeta.note ?? 'Processed in an isolated Blaxel runtime.',
    },
  };
}

export async function runBlaxelCaseAnalysis(baseBundle: LiveCaseBundle): Promise<LiveCaseBundle> {
  const processorUrl = getBlaxelProcessorUrl();
  if (!processorUrl) {
    await new Promise((resolve) => setTimeout(resolve, 900));
    return buildPreviewBundle(baseBundle);
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 25_000);

  let response: Response;
  try {
    response = await fetch(processorUrl, {
      method: 'POST',
      headers: buildBlaxelHeaders(),
      body: JSON.stringify({
        inputs: {
          caseId: baseBundle.caseData.id,
          defaultCase: baseBundle.caseData,
        },
      }),
      cache: 'no-store',
      signal: controller.signal,
    });
  } finally {
    clearTimeout(timeout);
  }

  if (!response.ok) {
    throw new Error(`Blaxel request failed with ${response.status}`);
  }

  const payload: unknown = await response.json();
  return normalizeLiveBundle(baseBundle, payload);
}
