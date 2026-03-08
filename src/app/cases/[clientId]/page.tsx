import { CaseRoute } from '@/components/app/CaseRoute';

export default async function CasePage({ params }: { params: Promise<{ clientId: string }> }) {
  const { clientId } = await params;

  return <CaseRoute clientId={clientId} />;
}
