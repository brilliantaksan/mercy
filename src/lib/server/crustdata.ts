import { type EntityEnrichment } from '@/lib/liveCases';

const CRUSTDATA_ENDPOINT = 'https://api.crustdata.com/screener/company';

function hasCrustDataApiKey(): boolean {
  return Boolean(process.env.CRUSTDATA_API_KEY);
}

export function hasCrustDataConfig(): boolean {
  return hasCrustDataApiKey();
}

function buildPreviewEnrichment(entityId: string, query: string, note: string): EntityEnrichment {
  return {
    provider: 'crustdata',
    entityId,
    query,
    mode: 'mock',
    companyName: query,
    note,
    updatedAt: new Date().toISOString(),
  };
}

async function fetchCompanyByDomain(companyDomain: string): Promise<unknown> {
  const url = new URL(CRUSTDATA_ENDPOINT);
  url.searchParams.set('company_domain', companyDomain);
  url.searchParams.set(
    'fields',
    'company_name,company_website,company_website_domain,linkedin_company_url,description,headcount.headcount,city,country,news_articles',
  );

  const response = await fetch(url, {
    headers: {
      Authorization: `Token ${process.env.CRUSTDATA_API_KEY}`,
      Accept: 'application/json',
    },
    cache: 'no-store',
  });

  if (response.ok) {
    return response.json();
  }

  const fallbackUrl = new URL(CRUSTDATA_ENDPOINT);
  fallbackUrl.searchParams.set('company_domain', companyDomain);

  const fallbackResponse = await fetch(fallbackUrl, {
    headers: {
      Authorization: `Token ${process.env.CRUSTDATA_API_KEY}`,
      Accept: 'application/json',
    },
    cache: 'no-store',
  });

  if (!fallbackResponse.ok) {
    throw new Error(`CrustData request failed with ${fallbackResponse.status}`);
  }

  return fallbackResponse.json();
}

function extractRecord(payload: unknown): Record<string, unknown> | null {
  if (Array.isArray(payload)) {
    const first = payload[0];
    return typeof first === 'object' && first !== null ? (first as Record<string, unknown>) : null;
  }

  if (typeof payload === 'object' && payload !== null) {
    const record = payload as Record<string, unknown>;
    if (Array.isArray(record.data)) {
      const first = record.data[0];
      return typeof first === 'object' && first !== null ? (first as Record<string, unknown>) : null;
    }
    return record;
  }

  return null;
}

function stringifyHeadcount(value: unknown): string | undefined {
  if (typeof value === 'number') {
    return value.toLocaleString('en-US');
  }

  if (typeof value === 'string' && value.length > 0) {
    return value;
  }

  return undefined;
}

function toLocation(record: Record<string, unknown>): string | undefined {
  const city = typeof record.city === 'string' ? record.city : undefined;
  const country = typeof record.country === 'string' ? record.country : undefined;
  const location = [city, country].filter(Boolean).join(', ');
  return location || (typeof record.location === 'string' ? record.location : undefined);
}

export async function fetchCrustDataEnrichment(args: {
  entityId: string;
  query: string;
  companyDomain?: string;
}): Promise<EntityEnrichment> {
  if (!hasCrustDataApiKey()) {
    return buildPreviewEnrichment(
      args.entityId,
      args.query,
      'Preview mode only. Add CRUSTDATA_API_KEY and a public company domain to fetch live company data.',
    );
  }

  if (!args.companyDomain) {
    return {
      provider: 'crustdata',
      entityId: args.entityId,
      query: args.query,
      mode: 'unavailable',
      companyName: args.query,
      note: 'Live CrustData lookup requires a public company domain for this case entity.',
      updatedAt: new Date().toISOString(),
    };
  }

  const payload = await fetchCompanyByDomain(args.companyDomain);
  const record = extractRecord(payload);

  if (!record) {
    return {
      provider: 'crustdata',
      entityId: args.entityId,
      query: args.query,
      mode: 'unavailable',
      companyName: args.query,
      companyDomain: args.companyDomain,
      note: 'CrustData returned no company match for this domain.',
      updatedAt: new Date().toISOString(),
    };
  }

  const rawHeadcount =
    typeof record.headcount === 'object' && record.headcount !== null
      ? (record.headcount as Record<string, unknown>).headcount
      : record.headcount;

  return {
    provider: 'crustdata',
    entityId: args.entityId,
    query: args.query,
    mode: 'live',
    companyName:
      (typeof record.company_name === 'string' && record.company_name) ||
      args.query,
    companyDomain:
      (typeof record.company_website_domain === 'string' && record.company_website_domain) ||
      args.companyDomain,
    website:
      (typeof record.company_website === 'string' && record.company_website) ||
      undefined,
    description:
      (typeof record.description === 'string' && record.description) ||
      undefined,
    headcount: stringifyHeadcount(rawHeadcount),
    location: toLocation(record),
    sourceUrl:
      (typeof record.linkedin_company_url === 'string' && record.linkedin_company_url) ||
      undefined,
    note: 'Live company enrichment fetched from CrustData.',
    updatedAt: new Date().toISOString(),
  };
}
