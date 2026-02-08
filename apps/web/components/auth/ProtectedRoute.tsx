'use client';
import { useAuth } from '@/features/auth/hooks';
import { useRouter, usePathname } from 'next/navigation';
import { useEffect } from 'react';
import LoadingSpinner from '../LoadingSpinner';

export default function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { data: auth, isLoading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!isLoading && !auth) {
      router.replace(`/login?redirect=${encodeURIComponent(pathname)}`);
    }
  }, [auth, isLoading, pathname, router]);

  if (isLoading) return <LoadingSpinner />;

  return auth ? <>{children}</> : null;
}
