'use client';
import { useAuth } from '@/features/auth/hooks';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import LoadingSpinner from '../LoadingSpinner';

export default function ProtectedRoute({ children }: { children: React.ReactNode }) {
    const { data: auth, isLoading } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (!isLoading && !auth) {
            router.replace('/login');
        }
    }, [auth, isLoading, router]);

    if (isLoading) return <LoadingSpinner />; 

    return auth ? <>{children}</> : null;
}