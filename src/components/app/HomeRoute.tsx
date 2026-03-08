'use client';

import { useRouter } from 'next/navigation';
import Landing from '@/views/Landing';

export function HomeRoute() {
  const router = useRouter();

  return (
    <Landing
      onOpenPrototype={() => router.push('/dashboard')}
      onOpenDemo={() => router.push('/demo/narrative')}
    />
  );
}
