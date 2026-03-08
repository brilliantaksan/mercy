'use client';

import { Layout } from '@/components/Layout';
import { Dashboard } from '@/views/Dashboard';

export function DashboardRoute() {
  return (
    <Layout>
      <Dashboard />
    </Layout>
  );
}
