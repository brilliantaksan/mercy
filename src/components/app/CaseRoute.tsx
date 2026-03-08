'use client';

import { Layout } from '@/components/Layout';
import { ClientDetail } from '@/views/ClientDetail';

export function CaseRoute({ clientId }: { clientId: string }) {
  return (
    <Layout>
      <ClientDetail clientId={clientId} />
    </Layout>
  );
}
